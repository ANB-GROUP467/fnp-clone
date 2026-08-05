export function createProductSlug(name = "") {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Builds a readable, collision-proof product URL: the slug is derived
// from the name (for readability/SEO), and the catalog id is appended
// (for uniqueness — several catalog products share the same name).
// e.g. "chocolate-and-flowers-gift-bouquet-33"
export function createProductUrl(product) {
  const slug = createProductSlug(product.name);

  // Guard against a missing id (some callers pass incomplete product
  // data) — better to link to the plain slug than bake "undefined"
  // into the URL. If you're seeing "-undefined" in a URL, the product
  // object being passed to createProductUrl/ProductCard is missing its
  // `id` — that's a bug at the call site, not here.
  if (product.id === undefined || product.id === null) {
    return `/gift/${slug}`;
  }

  return `/gift/${slug}-${product.id}`;
}

// Given the [slug] URL segment, pulls the trailing numeric id back out.
// Returns null if the segment doesn't end in "-<id>".
export function getProductIdFromSlug(slugParam = "") {
  const match = String(slugParam).match(/-(\d+)$/);
  return match ? Number(match[1]) : null;
}
