import {
  DELIVERY_FILTER_OPTIONS,
  GRADUATION_SUBCATEGORY_OPTIONS,
  OCCASION_FILTER_OPTIONS,
  PRICE_RANGE_FILTER_OPTIONS,
  SERVING_SIZE_FILTER_OPTIONS,
  catalogProducts,
  getFilterGroups,
  getProductOccasions,
  getProductPriceRange,
  getProductServingSize,
  matchesCatalogCategory,
  matchesGraduationSubcategory,
} from "../data/catalog";

const DELIVERY_FILTERS = new Set(
  DELIVERY_FILTER_OPTIONS.map((item) => item.value),
);

const OCCASION_FILTERS = new Set(
  OCCASION_FILTER_OPTIONS.map((item) => item.value),
);

const PRICE_FILTERS = new Set(
  PRICE_RANGE_FILTER_OPTIONS.map((item) => item.value),
);

const SERVING_SIZE_FILTERS = new Set(
  SERVING_SIZE_FILTER_OPTIONS.map((item) => item.value),
);

const ALL_SUBCATEGORIES = new Set(
  catalogProducts.map((product) => product.subcategory).filter(Boolean),
);

function normalizePriceFilter(value) {
  if (value === "price:250-500-ar") {
    return "price:250-500";
  }

  return value;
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
    matchesCatalogCategory(product, category),
  );

  if (subcategory) {
    products = products.filter(
      (product) => product.subcategory === subcategory,
    );
  }

  if (activeFilters.length > 0) {
    const deliveries = activeFilters.filter((item) =>
      DELIVERY_FILTERS.has(item),
    );

    const occasions = activeFilters.filter((item) =>
      OCCASION_FILTERS.has(item),
    );

    const prices = activeFilters
      .filter((item) => PRICE_FILTERS.has(item))
      .map(normalizePriceFilter);

    const servingSizes = activeFilters.filter((item) =>
      SERVING_SIZE_FILTERS.has(item),
    );

    const subcategories = activeFilters.filter((item) =>
      ALL_SUBCATEGORIES.has(item),
    );

    products = products.filter((product) => {
      const matchesDelivery =
        deliveries.length === 0 || deliveries.includes(product.delivery);

      const productOccasions = getProductOccasions(product);

      const matchesOccasion =
        occasions.length === 0 ||
        occasions.some((value) => productOccasions.includes(value));

      const matchesPrice =
        prices.length === 0 || prices.includes(getProductPriceRange(product));

      const matchesServingSize =
        servingSizes.length === 0 ||
        servingSizes.includes(getProductServingSize(product));

      const matchesSubcategory =
        subcategories.length === 0 ||
        subcategories.includes(product.subcategory);

      return (
        matchesDelivery &&
        matchesOccasion &&
        matchesPrice &&
        matchesServingSize &&
        matchesSubcategory
      );
    });
  }

  return {
    products: sortProducts(products, sort),
    filterGroups: getFilterGroups(category),
  };
}
