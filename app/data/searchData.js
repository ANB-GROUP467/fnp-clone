import { catalogProducts as importedCatalogProducts } from "./catalog";

import {
  bestsellingSearchGifts,
  searchCategories,
  searchOccasions,
  searchRelations,
  searchSuggestions,
  SEARCH_ASSET,
} from "./headerData";

export const catalogProducts = Array.isArray(importedCatalogProducts)
  ? importedCatalogProducts
  : [];

export const recommendedProducts = bestsellingSearchGifts;
export const recommendedCategories = searchCategories;
export const recommendedOccasions = searchOccasions;

export { searchRelations, searchSuggestions, SEARCH_ASSET };

export const DISCOVERY_IMAGES = {
  occasion: {
    birthday:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/753be437-86be-448c-8cba-eed3d751f79f.avif",

    anniversary:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/2faf706d-6372-44ae-bfa7-30d832960489.avif",

    newBorn:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/a2f76fd4-6934-4463-8902-74157118936b.avif",

    getWellSoon:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/a0b5b834-1c02-4c2b-8cf1-2c50ac0d59fa.avif",

    wishes:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/9b5b01e9-7b99-430f-9531-30e5e1c013d2.avif",

    congratulations:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/9177e1a4-099f-4acc-86ca-a0e0fd3dd374.avif",

    eid: "https://static-assets-prod.fnp.qa .qa/images/homepage/a0b5b834-1c02-4c2b-8cf1-2c50ac0d59fa.avif",

    graduation:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/0af2888e-88e9-41ab-a97c-c49fd09aa28f.avif",
  },

  category: {
    combos:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/0af2888e-88e9-41ab-a97c-c49fd09aa28f.avif",

    flowers:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/6d3719aa-1a20-46bf-b8d7-dcdeaa555bf7.avif",

    cakes:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/b6277830-bf0e-484f-a6e6-3b64890f4dac.avif",

    chocolates:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/7c21a21a-b4ad-432a-92ef-28575a09e109.avif",

    balloons:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/753be437-86be-448c-8cba-eed3d751f79f.avif",

    personalized:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/d12780f6-1d3a-477e-8da3-efc1a1ad2057.avif",

    plants:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/4fb196f1-3abe-43aa-b39a-7bf022004207.avif",
  },

  relation: {
    him: "https://storage.googleapis.com/public-bucket-Touch of kindness /uploads/5d709274-3709-4b44-8ad7-12bc12ae8daa_relation1.png",

    her: "https://storage.googleapis.com/public-bucket-Touch of kindness /uploads/ed958858-6da3-49c9-be16-20f562c40c63_relation2.png",

    mother:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/ca37d32b-5b28-4bb3-8ad5-8eaf923b11f3.avif",

    father:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/243affb9-64b9-4398-92d2-f017a444bc19.avif",

    kids: "https://static-assets-prod.fnp.qa .qa/images/homepage/8093dd72-71ca-45db-9c3a-704b79588b00.avif",

    family:
      "https://storage.googleapis.com/public-bucket-Touch of kindness /uploads/ed958858-6da3-49c9-be16-20f562c40c63_relation2.png",

    friends:
      "https://storage.googleapis.com/public-bucket-Touch of kindness /uploads/8baeff31-a95a-4ded-961d-1c70c4f6036d_relation3.png",
  },
};

export const EXCLUDED_DISCOVERY_LABELS = [
  "watch",
  "watches",
  "brother",
  "perfume",
  "perfumes",
  "couple",
  "couples",
  "sister",
];

export const OCCASION_IMAGE_RULES = [
  {
    keywords: ["birthday", "bday"],
    image: DISCOVERY_IMAGES.occasion.birthday,
  },
  {
    keywords: [
      "anniversary",
      "valentine",
      "romantic",
      "love",
      "wedding",
      "engagement",
    ],
    image: DISCOVERY_IMAGES.occasion.anniversary,
  },
  {
    keywords: ["new born", "newborn", "baby shower", "new baby"],
    image: DISCOVERY_IMAGES.occasion.newBorn,
  },
  {
    keywords: ["get well", "recovery", "recover", "health"],
    image: DISCOVERY_IMAGES.occasion.getWellSoon,
  },
  {
    keywords: [
      "congratulations",
      "congrats",
      "achievement",
      "success",
      "promotion",
      "good luck",
    ],
    image: DISCOVERY_IMAGES.occasion.congratulations,
  },
  {
    keywords: ["graduation", "graduate", "grad"],
    image: DISCOVERY_IMAGES.occasion.graduation,
  },
  {
    keywords: [
      "thank you",
      "thanks",
      "best wishes",
      "just because",
      "sorry",
      "apology",
      "farewell",
    ],
    image: DISCOVERY_IMAGES.occasion.wishes,
  },
  {
    keywords: ["eid", "eid mubarak", "eid al fitr", "eid al adha", "ramadan"],
    image: DISCOVERY_IMAGES.occasion.eid,
  },
  {
    keywords: ["love", "romance", "romantic gifts", "i love you"],
    image: DISCOVERY_IMAGES.occasion.anniversary,
  },
];

export const CATEGORY_IMAGE_RULES = [
  {
    keywords: [
      "combo",
      "combos",
      "hamper",
      "hampers",
      "gift set",
      "gift sets",
      "bundle",
      "bundles",
    ],
    image: DISCOVERY_IMAGES.category.combos,
  },
  {
    keywords: ["flower", "flowers", "rose", "roses", "bouquet"],
    image: DISCOVERY_IMAGES.category.flowers,
  },
  {
    keywords: ["plant", "plants"],
    image: DISCOVERY_IMAGES.category.plants,
  },
  {
    keywords: ["cake", "cakes", "cupcake", "cupcakes", "bakery"],
    image: DISCOVERY_IMAGES.category.cakes,
  },
  {
    keywords: [
      "chocolate",
      "chocolates",
      "candy",
      "candies",
      "sweet",
      "sweets",
    ],
    image: DISCOVERY_IMAGES.category.chocolates,
  },
  {
    keywords: ["balloon", "balloons"],
    image: DISCOVERY_IMAGES.category.balloons,
  },
  {
    keywords: [
      "personalized",
      "personalised",
      "custom",
      "customized",
      "customised",
    ],
    image: DISCOVERY_IMAGES.category.personalized,
  },
];

export const RELATION_IMAGE_RULES = [
  {
    keywords: ["mother", "mom", "mum"],
    image: DISCOVERY_IMAGES.relation.mother,
  },
  {
    keywords: ["father", "dad"],
    image: DISCOVERY_IMAGES.relation.father,
  },
  {
    keywords: [
      "him",
      "husband",
      "boyfriend",
      "brother",
      "son",
      "grandfather",
      "grandpa",
      "men",
      "man",
    ],
    image: DISCOVERY_IMAGES.relation.him,
  },
  {
    keywords: [
      "her",
      "wife",
      "girlfriend",
      "daughter",
      "grandmother",
      "grandma",
      "women",
      "woman",
    ],
    image: DISCOVERY_IMAGES.relation.her,
  },
  {
    keywords: [
      "kid",
      "kids",
      "child",
      "children",
      "boy",
      "girl",
      "baby",
      "babies",
    ],
    image: DISCOVERY_IMAGES.relation.kids,
  },
  {
    keywords: ["parent", "parents", "family", "families", "couple", "couples"],
    image: DISCOVERY_IMAGES.relation.family,
  },
  {
    keywords: [
      "friend",
      "friends",
      "best friend",
      "bestie",
      "colleague",
      "coworker",
      "co-worker",
    ],
    image: DISCOVERY_IMAGES.relation.friends,
  },
];

export const OCCASION_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.occasion);

export const CATEGORY_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.category);

export const RELATION_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.relation);

export const rotatingSearches = [
  "birthday gifts",
  "flowers",
  "cakes",
  "gift sets",
  "graduation gifts",
  "perfumes",
  "chocolates",
  "anniversary gifts",
];

export const searchPresetSuggestions = [
  ["Birthday Gifts", "/products/birthday"],
  ["Birthday Flowers", "/products/flowers?occasion=birthday"],
  ["Birthday Cakes", "/products/cakes?occasion=birthday"],
  ["Birthday Gifts For Girlfriend", "/products/birthday?recipient=girlfriend"],
  ["Birthday Gifts For Her", "/products/birthday?recipient=her"],
  ["Birthday Gifts For Wife", "/products/birthday?recipient=wife"],
  ["Birthday Gifts for Him", "/products/birthday?recipient=him"],
  ["Graduation Gifts", "/products/graduation"],
  ["Graduation Flowers", "/products/flowers?occasion=graduation"],
  ["Graduation Cakes", "/products/cakes?occasion=graduation"],
  ["Anniversary Gifts", "/products/anniversary"],
  ["Anniversary Flowers", "/products/flowers?occasion=anniversary"],
  ["Anniversary Cakes", "/products/cakes?occasion=anniversary"],
  ["Flower Gifts", "/products/flowers"],
  ["Chocolate Gifts", "/products/chocolates"],
  ["Perfume Gifts", "/products/perfumes"],
  ["Gift Sets", "/products/gift-sets"],
];
