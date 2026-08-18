import { createCategorySlug } from "../header/HeaderComponents";

import {
  catalogProducts,
  SEARCH_ASSET,
  searchSuggestions,
  searchPresetSuggestions,
  EXCLUDED_DISCOVERY_LABELS,
  OCCASION_IMAGE_RULES,
  CATEGORY_IMAGE_RULES,
  RELATION_IMAGE_RULES,
  OCCASION_IMAGE_POOL,
  CATEGORY_IMAGE_POOL,
  RELATION_IMAGE_POOL,
  DISCOVERY_IMAGES,
} from "../data/searchData";

export function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getItemLabel(item) {
  if (Array.isArray(item)) {
    return item[1] || "Gift";
  }

  return item?.name || item?.label || item?.title || "Gift";
}

export function isExcludedLabel(label) {
  const value = normalize(label);

  return EXCLUDED_DISCOVERY_LABELS.some(
    (word) => value === word || value.includes(word),
  );
}

export function filterDiscoveryItems(items) {
  if (!Array.isArray(items)) return [];

  return items.filter((item) => !isExcludedLabel(getItemLabel(item)));
}

export function findRuleImage(label, rules) {
  const value = normalize(label);

  const matchedRule = rules.find(({ keywords }) =>
    keywords.some((keyword) => {
      const normalizedKeyword = normalize(keyword);

      return value === normalizedKeyword || value.includes(normalizedKeyword);
    }),
  );

  return matchedRule?.image;
}

export function normalizeImage(image) {
  if (!image) {
    return "/placeholder-product.png";
  }

  if (/^(https?:)?\/\//i.test(image) || image.startsWith("/")) {
    return image;
  }

  return `${SEARCH_ASSET}${image}`;
}

export function formatPrice(price) {
  return String(price ?? "")
    .replace(/sar/i, "")
    .trim();
}

function getProductDiscoveryText(product) {
  return normalize(
    [
      product.name,
      product.title,
      product.category,
      product.subcategory,
      product.occasion,
      product.recipient,
      product.relation,
      product.audience,
      product.for,
      product.brand,
      product.description,

      ...(Array.isArray(product.tags) ? product.tags : []),
    ]
      .flat()
      .filter(Boolean)
      .join(" "),
  );
}

export function getCatalogImageForLabel(label) {
  const normalizedLabel = normalize(label);

  if (!normalizedLabel) return null;

  const matchedProduct = catalogProducts.find((product) =>
    getProductDiscoveryText(product).includes(normalizedLabel),
  );

  if (!matchedProduct) return null;

  const image =
    matchedProduct.image ||
    matchedProduct.images?.[0] ||
    matchedProduct.imageUrl ||
    matchedProduct.thumbnail;

  return image ? normalizeImage(image) : null;
}

export function getUniversalDiscoveryImage(label) {
  return (
    findRuleImage(label, OCCASION_IMAGE_RULES) ||
    findRuleImage(label, CATEGORY_IMAGE_RULES) ||
    findRuleImage(label, RELATION_IMAGE_RULES) ||
    getCatalogImageForLabel(label) ||
    DISCOVERY_IMAGES.occasion.wishes
  );
}

export function getDiscoveryImage(title, item, index) {
  const label = getItemLabel(item);

  const catalogImage = getCatalogImageForLabel(label);

  if (title === "TRENDING OCCASION") {
    return (
      findRuleImage(label, OCCASION_IMAGE_RULES) ||
      catalogImage ||
      OCCASION_IMAGE_POOL[index % OCCASION_IMAGE_POOL.length]
    );
  }

  if (title === "TRENDING CATEGORIES") {
    return (
      findRuleImage(label, CATEGORY_IMAGE_RULES) ||
      catalogImage ||
      CATEGORY_IMAGE_POOL[index % CATEGORY_IMAGE_POOL.length]
    );
  }

  if (title === "GIFT FOR RELATION") {
    return (
      findRuleImage(label, RELATION_IMAGE_RULES) ||
      catalogImage ||
      RELATION_IMAGE_POOL[index % RELATION_IMAGE_POOL.length]
    );
  }

  return getUniversalDiscoveryImage(label);
}

function titleCase(value) {
  return String(value ?? "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function productSearchText(product) {
  return normalize(
    [
      product.name,
      product.title,
      product.category,
      product.subcategory,
      product.occasion,
      product.brand,
      product.description,

      ...(Array.isArray(product.tags) ? product.tags : []),
    ].join(" "),
  );
}

function getSuggestionValues(product) {
  return [
    product.category,
    product.subcategory,
    product.occasion,
    product.brand,
  ]
    .flat()
    .filter(Boolean);
}

function getSuggestionUrl(label, type) {
  const slug = createCategorySlug(label);

  if (type === "occasion") {
    return `/products/all?occasion=${encodeURIComponent(slug)}`;
  }

  return `/products/${slug}`;
}

export function buildSuggestions(products, query) {
  const normalizedQuery = normalize(query);

  const values = new Map();

  searchPresetSuggestions.forEach(([label, href]) => {
    const key = normalize(label);

    if (!key.includes(normalizedQuery)) {
      return;
    }

    values.set(key, {
      label,
      href,
    });
  });

  products.forEach((product) => {
    getSuggestionValues(product).forEach((value) => {
      const label = titleCase(value);

      const key = normalize(label);

      if (!key || !key.includes(normalizedQuery)) {
        return;
      }

      const isOccasion = normalize(product.occasion) === key;

      if (!values.has(key)) {
        values.set(key, {
          label,

          href: getSuggestionUrl(label, isOccasion ? "occasion" : "category"),
        });
      }
    });
  });

  searchSuggestions.forEach((suggestion) => {
    const label =
      typeof suggestion === "string"
        ? suggestion
        : suggestion.label || suggestion.name || "";

    const key = normalize(label);

    if (!key || !key.includes(normalizedQuery) || values.has(key)) {
      return;
    }

    values.set(key, {
      label,

      href:
        typeof suggestion === "object" && suggestion.href
          ? suggestion.href
          : `/products/${createCategorySlug(label)}`,
    });
  });

  if (normalizedQuery && values.size > 0 && !values.has(normalizedQuery)) {
    values.set(normalizedQuery, {
      label: query,

      href: `/products/all?search=${encodeURIComponent(query.trim())}`,

      rawSearch: true,
    });
  }

  return Array.from(values.values()).slice(0, 8);
}

export function getMatchedProducts(query) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) return [];

  const exactMatches = catalogProducts.filter((product) =>
    productSearchText(product).includes(normalizedQuery),
  );

  if (exactMatches.length >= 8) {
    return exactMatches.slice(0, 8);
  }

  const exactIds = new Set(
    exactMatches.map((product) => product.id || product.slug || product.name),
  );

  const fallbackProducts = catalogProducts.filter(
    (product) => !exactIds.has(product.id || product.slug || product.name),
  );

  return [...exactMatches, ...fallbackProducts].slice(0, 8);
}
