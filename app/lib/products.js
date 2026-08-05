import {
  catalogProducts,
  filterGroups,
  getFilterGroups,
} from "../data/catalog";
import { createProductSlug } from "../utils/productUrl";

// NOTE: kept in sync with catalog.js's `filterGroups[0].values` (the
// "Category" group). Every value that appears there must be listed here,
// or that checkbox will silently do nothing when clicked.
const TYPE_FILTERS = [
  "Combos",
  "Flowers",
  "Cakes",
  "Gift Sets",
  "Chocolates",
  "Perfumes",
  "Personalised",
];

const DELIVERY_FILTERS = ["TODAY", "TOMORROW"];
const PRICE_FILTERS = ["under-200", "200-350", "above-350"];
const CUSTOMISATION_FILTERS = ["Customizable", "Multiple Options"];

// Every distinct product.subcategory value in the catalog — used to detect
// whether an incoming filter value is a subcategory pick (e.g. "chocolate-cakes")
// rather than a type/delivery/price/customisation value.
const ALL_SUBCATEGORIES = new Set(
  catalogProducts.map((product) => product.subcategory),
);

function matchesPrice(product, bucket) {
  if (bucket === "under-200") return product.price < 200;
  if (bucket === "200-350") return product.price >= 200 && product.price <= 350;
  return product.price > 350; // above-350
}

export async function getProducts({
  category = "all",
  subcategory,
  sort = "relevance",
  filters = [],
} = {}) {
  let products = catalogProducts.filter(
    (product) =>
      category === "all" ||
      category === "all-gifts" ||
      product.category === category ||
      product.subcategory === category ||
      createProductSlug(product.type) === category,
  );

  if (subcategory)
    products = products.filter(
      (product) => product.subcategory === subcategory,
    );

  if (filters.length) {
    const types = filters.filter((item) => TYPE_FILTERS.includes(item));
    const deliveries = filters.filter((item) =>
      DELIVERY_FILTERS.includes(item),
    );
    const prices = filters.filter((item) => PRICE_FILTERS.includes(item));
    const customisations = filters.filter((item) =>
      CUSTOMISATION_FILTERS.includes(item),
    );
    const subcategories = filters.filter((item) => ALL_SUBCATEGORIES.has(item));

    products = products.filter((product) => {
      const type = !types.length || types.includes(product.type);

      const delivery =
        !deliveries.length || deliveries.includes(product.delivery);

      const price =
        !prices.length || prices.some((item) => matchesPrice(product, item));

      const subcat =
        !subcategories.length || subcategories.includes(product.subcategory);

      // Customisation checkboxes are OR'd with each other, like the others:
      // ticking both "Customizable" and "Multiple Options" shows products
      // matching either one.
      const customisation =
        !customisations.length ||
        customisations.some((item) =>
          item === "Customizable"
            ? product.customize === true
            : (product.options ?? 0) >= 2,
        );

      return type && delivery && price && subcat && customisation;
    });
  }

  if (sort === "price-low")
    products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "price-high")
    products = [...products].sort((a, b) => b.price - a.price);
  if (sort === "name")
    products = [...products].sort((a, b) => a.name.localeCompare(b.name));

  return {
    products,
    filterGroups: getFilterGroups(category) ?? filterGroups,
  };
}
