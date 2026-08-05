import { NextResponse } from "next/server";

import { catalogProducts, filterGroups } from "../../data/catalog";

import { createProductSlug } from "../../utils/productUrl";

const TYPE_FILTERS = ["Combos", "Flowers", "Cakes", "Gift Sets", "Chocolates"];

const DELIVERY_FILTERS = ["TODAY", "TOMORROW"];

const PRICE_FILTERS = ["under-200", "200-350", "above-350"];

function parseFilters(searchParams) {
  return searchParams
    .getAll("filters")
    .flatMap((value) => value.split(","))
    .map((value) => value.trim())
    .filter(Boolean);
}

function productMatchesPrice(product, priceFilter) {
  if (priceFilter === "under-200") {
    return product.price < 200;
  }

  if (priceFilter === "200-350") {
    return product.price >= 200 && product.price <= 350;
  }

  if (priceFilter === "above-350") {
    return product.price > 350;
  }

  return true;
}

function filterByCategory(products, category) {
  if (!category || category === "all" || category === "all-gifts") {
    return products;
  }

  return products.filter((product) => {
    return (
      product.category === category ||
      product.subcategory === category ||
      createProductSlug(product.type) === category
    );
  });
}

function filterBySubcategory(products, subcategory) {
  if (!subcategory) {
    return products;
  }

  return products.filter((product) => product.subcategory === subcategory);
}

function filterBySelectedFilters(products, selectedFilters) {
  if (selectedFilters.length === 0) {
    return products;
  }

  const typeFilters = selectedFilters.filter((filter) =>
    TYPE_FILTERS.includes(filter),
  );

  const deliveryFilters = selectedFilters.filter((filter) =>
    DELIVERY_FILTERS.includes(filter),
  );

  const priceFilters = selectedFilters.filter((filter) =>
    PRICE_FILTERS.includes(filter),
  );

  return products.filter((product) => {
    const matchesType =
      typeFilters.length === 0 || typeFilters.includes(product.type);

    const matchesDelivery =
      deliveryFilters.length === 0 ||
      deliveryFilters.includes(product.delivery);

    const matchesPrice =
      priceFilters.length === 0 ||
      priceFilters.some((priceFilter) =>
        productMatchesPrice(product, priceFilter),
      );

    return matchesType && matchesDelivery && matchesPrice;
  });
}

function sortProducts(products, sort) {
  if (sort === "price-low") {
    return [...products].sort(
      (firstProduct, secondProduct) => firstProduct.price - secondProduct.price,
    );
  }

  if (sort === "price-high") {
    return [...products].sort(
      (firstProduct, secondProduct) => secondProduct.price - firstProduct.price,
    );
  }

  if (sort === "name") {
    return [...products].sort((firstProduct, secondProduct) =>
      firstProduct.name.localeCompare(secondProduct.name),
    );
  }

  return products;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category") || "all";

  const subcategory = searchParams.get("subcategory");

  const sort = searchParams.get("sort") || "relevance";

  const selectedFilters = parseFilters(searchParams);

  let products = [...catalogProducts];

  products = filterByCategory(products, category);

  products = filterBySubcategory(products, subcategory);

  products = filterBySelectedFilters(products, selectedFilters);

  products = sortProducts(products, sort);

  return NextResponse.json({
    products,
    filterGroups,
  });
}
