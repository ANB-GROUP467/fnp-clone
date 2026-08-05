import {
  catalogProducts,
  filterGroups as catalogFilterGroups,
  getFilterGroups,
} from "../data/catalog";
import { createProductSlug } from "../utils/productUrl";

const TYPE_FILTERS = new Set(
  catalogProducts.map((product) => product.type).filter(Boolean),
);

const DELIVERY_FILTERS = new Set(["TODAY", "TOMORROW"]);
const PRICE_FILTERS = new Set(["under-200", "200-350", "above-350"]);
const CUSTOMISATION_FILTERS = new Set(["Customizable", "Multiple Options"]);
const ALL_SUBCATEGORIES = new Set(
  catalogProducts.map((product) => product.subcategory).filter(Boolean),
);

function matchesPrice(product, bucket) {
  if (bucket === "under-200") return product.price < 200;
  if (bucket === "200-350") {
    return product.price >= 200 && product.price <= 350;
  }
  if (bucket === "above-350") return product.price > 350;
  return false;
}

function matchesCategory(product, category) {
  return (
    category === "all" ||
    category === "all-gifts" ||
    product.category === category ||
    product.subcategory === category ||
    createProductSlug(product.type) === category
  );
}

function sortProducts(products, sort) {
  const sortedProducts = [...products];

  if (sort === "price-low" || sort === "price_low") {
    return sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-high" || sort === "price_high") {
    return sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sortedProducts;
}

export async function getProducts({
  category = "all",
  subcategory,
  sort = "relevance",
  filters = [],
} = {}) {
  const activeFilters = Array.isArray(filters) ? [...new Set(filters)] : [];

  let products = catalogProducts.filter((product) =>
    matchesCategory(product, category),
  );

  if (subcategory) {
    products = products.filter(
      (product) => product.subcategory === subcategory,
    );
  }

  if (activeFilters.length > 0) {
    const types = activeFilters.filter((item) => TYPE_FILTERS.has(item));
    const deliveries = activeFilters.filter((item) =>
      DELIVERY_FILTERS.has(item),
    );
    const prices = activeFilters.filter((item) => PRICE_FILTERS.has(item));
    const customisations = activeFilters.filter((item) =>
      CUSTOMISATION_FILTERS.has(item),
    );
    const subcategories = activeFilters.filter((item) =>
      ALL_SUBCATEGORIES.has(item),
    );

    products = products.filter((product) => {
      const matchesType = !types.length || types.includes(product.type);
      const matchesDelivery =
        !deliveries.length || deliveries.includes(product.delivery);
      const matchesSelectedPrice =
        !prices.length || prices.some((item) => matchesPrice(product, item));
      const matchesSubcategory =
        !subcategories.length || subcategories.includes(product.subcategory);
      const matchesCustomisation =
        !customisations.length ||
        customisations.some((item) =>
          item === "Customizable"
            ? product.customize === true
            : (product.options ?? 0) >= 2,
        );

      return (
        matchesType &&
        matchesDelivery &&
        matchesSelectedPrice &&
        matchesSubcategory &&
        matchesCustomisation
      );
    });
  }

  return {
    products: sortProducts(products, sort),
    filterGroups: getFilterGroups(category) ?? catalogFilterGroups,
  };
}
