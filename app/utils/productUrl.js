export function createProductSlug(name = "") {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function createProductUrl(product) {
  const slug = product.slug || createProductSlug(product.name);

  const query = new URLSearchParams({
    name: product.name || "FNP Gift",
    price: String(product.price || 0),
    image: product.image || "",
  });

  return `/gift/${slug}?${query.toString()}`;
}
