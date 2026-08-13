export function prettify(slug, prefix) {
  const withoutPrefix = slug.startsWith(`${prefix}-`)
    ? slug.slice(prefix.length + 1)
    : slug;

  return withoutPrefix
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function buildCatalogTree(products) {
  const tree = {};

  products.forEach((product) => {
    if (!tree[product.category]) {
      tree[product.category] = { subcategories: {} };
    }

    const sub = tree[product.category].subcategories;

    if (!sub[product.subcategory]) {
      sub[product.subcategory] = { image: product.image, count: 0 };
    }

    sub[product.subcategory].count += 1;
  });

  return tree;
}
