import {
  moments,
  giftCategories,
  brandBanners,
  flowerChocolateProducts,
  graduationProducts,
  giftSetTypes,
  bestGiftTabs,
  moneyGiftProducts,
  kidsCakes,
  brands,
} from "../data/sections";

const SECTION_DELAY = Number(process.env.HOMEPAGE_SECTION_DELAY_MS ?? 1200);

/**
 * Adds multiple dummy slider images to ProductCard-style products.
 *
 * Expected product structure:
 * {
 *   name: "...",
 *   price: 100,
 *   image: "products/image.jpg"
 * }
 *
 * Do not use this function for tuple arrays such as:
 * ["Product name", "products/image.jpg"]
 */
function addSliderImages(products) {
  if (!Array.isArray(products) || products.length === 0) {
    return [];
  }

  const imagePool = [
    ...new Set(products.map((product) => product?.image).filter(Boolean)),
  ];

  return products.map((product, index) => {
    const totalImages = imagePool.length;

    if (!product || typeof product !== "object") {
      return product;
    }

    if (Array.isArray(product)) {
      return product;
    }

    if (totalImages <= 1) {
      return {
        ...product,
        images: product.image ? [product.image] : [],
      };
    }

    const images = [
      product.image,
      imagePool[(index * 3 + 1) % totalImages],
      imagePool[(index * 7 + 2) % totalImages],
    ].filter(
      (image, imageIndex, allImages) =>
        image && allImages.indexOf(image) === imageIndex,
    );

    /*
     * If the calculations above produce duplicate images,
     * fill the remaining positions from the same collection.
     */
    let offset = 1;

    while (images.length < Math.min(3, totalImages) && offset <= totalImages) {
      const fallbackImage = imagePool[(index + offset) % totalImages];

      if (fallbackImage && !images.includes(fallbackImage)) {
        images.push(fallbackImage);
      }

      offset += 1;
    }

    return {
      ...product,
      images,
    };
  });
}

async function waitForSection() {
  if (Number.isFinite(SECTION_DELAY) && SECTION_DELAY > 0) {
    await new Promise((resolve) => {
      setTimeout(resolve, SECTION_DELAY);
    });
  }
}

export async function getMoments() {
  await waitForSection();

  return moments;
}

export async function getGiftCategories() {
  await waitForSection();

  return giftCategories;
}

export async function getBrandBanners() {
  await waitForSection();

  return brandBanners;
}

export async function getFlowerChocolateProducts() {
  await waitForSection();

  return addSliderImages(flowerChocolateProducts);
}

export async function getGraduationProducts() {
  await waitForSection();

  return addSliderImages(graduationProducts);
}

export async function getGiftSetTypes() {
  await waitForSection();

  return giftSetTypes;
}

export async function getBestGiftTabs() {
  await waitForSection();

  return bestGiftTabs;
}

export async function getMoneyGiftProducts() {
  await waitForSection();

  return addSliderImages(moneyGiftProducts);
}

export async function getKidsCakes() {
  await waitForSection();

  /*
   * KidsCakesSection expects tuple arrays:
   * [name, image]
   *
   * Do not pass this through addSliderImages().
   */
  return kidsCakes;
}

export async function getBrands() {
  await waitForSection();

  return brands;
}
