import { catalogProducts, ASSET_URL } from "../../data/catalog";
import { getProductIdFromSlug } from "../../utils/productUrl";

export function getImageUrl(image) {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/")
  ) {
    return image;
  }

  return ASSET_URL + image;
}

export function getProductFromSlug(slug) {
  const idFromUrl = getProductIdFromSlug(slug);
  return (
    catalogProducts.find((item) => item.id === idFromUrl) || catalogProducts[0]
  );
}

export function getGalleryImages(product) {
  const sameSubcategory = catalogProducts
    .filter(
      (item) =>
        item.id !== product.id && item.subcategory === product.subcategory,
    )
    .map((item) => item.image);

  const sameCategory = catalogProducts
    .filter(
      (item) =>
        item.id !== product.id &&
        item.category === product.category &&
        item.subcategory !== product.subcategory,
    )
    .map((item) => item.image);

  const images = [product.image, ...sameSubcategory, ...sameCategory];

  return [...new Set(images)].slice(0, 4);
}

export function getSuggestedProducts(product) {
  const sameSubcategory = catalogProducts.filter(
    (item) =>
      item.id !== product.id && item.subcategory === product.subcategory,
  );

  const sameCategory = catalogProducts.filter(
    (item) =>
      item.id !== product.id &&
      item.category === product.category &&
      item.subcategory !== product.subcategory,
  );

  return [...sameSubcategory, ...sameCategory].slice(0, 8);
}
