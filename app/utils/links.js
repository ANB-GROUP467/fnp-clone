export function slugify(value) {
  return value
    .split("\n")[0]
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function productsUrl(params = {}) {
  const category = params.category || "all-gifts";
  const subcategory =
    params.subcategory || params.type || params.occasion || params.brand;
  const base = `/products/${encodeURIComponent(category)}`;
  return subcategory
    ? `${base}?subcategory=${encodeURIComponent(subcategory)}`
    : base;
}
