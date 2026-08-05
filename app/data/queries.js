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
  return flowerChocolateProducts;
}

export async function getGraduationProducts() {
  await waitForSection();
  return graduationProducts;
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
  return moneyGiftProducts;
}

export async function getKidsCakes() {
  await waitForSection();
  return kidsCakes;
}

export async function getBrands() {
  await waitForSection();
  return brands;
}
