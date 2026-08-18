"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import { BrandLogo, createCategorySlug } from "./header/HeaderComponents";
import { catalogProducts as importedCatalogProducts } from "../data/catalog";
import { createProductUrl } from "../utils/productUrl";
import {
  bestsellingSearchGifts as recommendedProducts,
  searchCategories as recommendedCategories,
  searchOccasions as recommendedOccasions,
  searchRelations,
  searchSuggestions,
  SEARCH_ASSET,
} from "../data/headerData";

const catalogProducts = Array.isArray(importedCatalogProducts)
  ? importedCatalogProducts
  : [];

const DISCOVERY_IMAGES = {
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

// Labels we never want to show as discovery tiles (categories/relations).
const EXCLUDED_DISCOVERY_LABELS = [
  "watch",
  "watches",
  "brother",
  "perfume",
  "perfumes",
  "couple",
  "couples",
  "sister",
];

function isExcludedLabel(label) {
  const value = normalize(label);
  return EXCLUDED_DISCOVERY_LABELS.some(
    (word) => value === word || value.includes(word),
  );
}

function filterDiscoveryItems(items) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => !isExcludedLabel(getItemLabel(item)));
}

const OCCASION_IMAGE_RULES = [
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
    // Placeholder: reuses the anniversary asset until a dedicated Love
    // illustration (matching the brand's icon style) is provided.
    keywords: ["love", "romance", "romantic gifts", "i love you"],
    image: DISCOVERY_IMAGES.occasion.anniversary,
  },
];

const CATEGORY_IMAGE_RULES = [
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

const RELATION_IMAGE_RULES = [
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

const OCCASION_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.occasion);
const CATEGORY_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.category);
const RELATION_IMAGE_POOL = Object.values(DISCOVERY_IMAGES.relation);

const rotatingSearches = [
  "birthday gifts",
  "flowers",
  "cakes",
  "gift sets",
  "graduation gifts",
  "perfumes",
  "chocolates",
  "anniversary gifts",
];

const searchPresetSuggestions = [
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

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getItemLabel(item) {
  if (Array.isArray(item)) {
    return item[1] || "Gift";
  }

  return item?.name || item?.label || item?.title || "Gift";
}

function findRuleImage(label, rules) {
  const value = normalize(label);

  const matchedRule = rules.find(({ keywords }) =>
    keywords.some((keyword) => {
      const normalizedKeyword = normalize(keyword);

      return value === normalizedKeyword || value.includes(normalizedKeyword);
    }),
  );

  return matchedRule?.image;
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

function getCatalogImageForLabel(label) {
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

function getUniversalDiscoveryImage(label) {
  return (
    findRuleImage(label, OCCASION_IMAGE_RULES) ||
    findRuleImage(label, CATEGORY_IMAGE_RULES) ||
    findRuleImage(label, RELATION_IMAGE_RULES) ||
    getCatalogImageForLabel(label) ||
    DISCOVERY_IMAGES.occasion.wishes
  );
}

function getDiscoveryImage(title, item, index) {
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

function normalizeImage(image) {
  if (!image) return "/placeholder-product.png";
  if (/^(https?:)?\/\//i.test(image) || image.startsWith("/")) return image;
  return `${SEARCH_ASSET}${image}`;
}

function formatPrice(price) {
  const value = String(price ?? "");
  return value.replace(/sar/i, "").trim();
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

function buildSuggestions(products, query) {
  const normalizedQuery = normalize(query);
  const values = new Map();

  searchPresetSuggestions.forEach(([label, href]) => {
    const key = normalize(label);

    if (!key.includes(normalizedQuery)) return;
    values.set(key, { label, href });
  });

  products.forEach((product) => {
    getSuggestionValues(product).forEach((value) => {
      const label = titleCase(value);
      const key = normalize(label);

      if (!key || !key.includes(normalizedQuery)) return;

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

    if (!key || !key.includes(normalizedQuery) || values.has(key)) return;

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

function useSliderEdges(ref, itemsLength) {
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    function update() {
      setCanLeft(node.scrollLeft > 4);
      setCanRight(node.scrollLeft + node.clientWidth < node.scrollWidth - 4);
    }

    update();
    node.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, itemsLength]);

  return { canLeft, canRight };
}

function DiscoveryTile({ item, onSelect, imageSrc }) {
  const label = getItemLabel(item);
  const displayImage = imageSrc || getUniversalDiscoveryImage(label);

  return (
    <Link
      href={`/products/${createCategorySlug(label || "all")}`}
      onClick={onSelect}
      className="block shrink-0 text-center"
      style={{ width: "calc(25% - 9px)" }}
    >
      <span
        aria-hidden="true"
        className="grid h-[76px] place-items-center overflow-hidden rounded-full bg-transparent text-[46px] leading-none transition hover:scale-105 sm:h-[104px] sm:text-[64px]"
      >
        <span
          className="block h-full w-full bg-transparent bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${displayImage}")` }}
        />
      </span>

      <span className="mt-1 block text-[13px] font-semibold text-[#172238] sm:text-[15px]">
        {label}
      </span>
    </Link>
  );
}

function DiscoveryRow({
  title,
  items,
  sliderRef,
  onScroll,
  onScrollLeft,
  onSelect,
}) {
  const { canLeft, canRight } = useSliderEdges(sliderRef, items.length);

  return (
    <section className="min-w-0">
      <h2 className="mb-1.5 text-[11px] font-bold tracking-[0.18em] text-[#657896] sm:text-[12px] sm:tracking-[0.2em]">
        {title}
      </h2>
      <div className="relative">
        <div
          ref={sliderRef}
          className="flex gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            <DiscoveryTile
              key={`${Array.isArray(item) ? item[1] : item.name}-${index}`}
              item={item}
              onSelect={onSelect}
              imageSrc={getDiscoveryImage(title, item, index)}
            />
          ))}
        </div>
        {items.length > 4 && canLeft && (
          <button
            type="button"
            onClick={onScrollLeft}
            aria-label={`Show previous ${title.toLowerCase()}`}
            className="absolute left-1 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow-[0_3px_16px_rgba(16,24,40,.16)] transition hover:scale-105 sm:left-2 sm:grid"
          >
            <FiChevronLeft />
          </button>
        )}
        {items.length > 4 && canRight && (
          <button
            type="button"
            onClick={onScroll}
            aria-label={`Show more ${title.toLowerCase()}`}
            className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-lg shadow-[0_3px_16px_rgba(16,24,40,.16)] transition hover:scale-105 sm:right-2 sm:h-10 sm:w-10 sm:text-xl"
          >
            <FiChevronRight />
          </button>
        )}
      </div>
    </section>
  );
}

function BestsellerSlider({
  sliderRef,
  products,
  onScrollLeft,
  onScrollRight,
  onSelect,
}) {
  const { canLeft, canRight } = useSliderEdges(sliderRef, products.length);

  return (
    <div className="relative">
      <div
        ref={sliderRef}
        className="grid grid-cols-2 gap-3 overflow-x-auto sm:grid-cols-4 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.slice(0, 4).map((item, index) => (
          <RecommendationCard
            key={item.id || item.name || index}
            item={item}
            onSelect={onSelect}
          />
        ))}
      </div>
      {canLeft && (
        <button
          type="button"
          onClick={onScrollLeft}
          aria-label="Show previous bestselling gifts"
          className="absolute left-[-8px] top-[58px] grid h-10 w-10 place-items-center rounded-full bg-white text-xl shadow-[0_3px_16px_rgba(16,24,40,.16)] transition hover:scale-105 sm:left-[-12px] sm:top-[76px] sm:h-12 sm:w-12 sm:text-2xl"
        >
          <FiChevronLeft />
        </button>
      )}
      {canRight && (
        <button
          type="button"
          onClick={onScrollRight}
          aria-label="Show more bestselling gifts"
          className="absolute right-[-8px] top-[58px] grid h-10 w-10 place-items-center rounded-full bg-white text-xl shadow-[0_3px_16px_rgba(16,24,40,.16)] transition hover:scale-105 sm:right-[-12px] sm:top-[76px] sm:h-12 sm:w-12 sm:text-2xl"
        >
          <FiChevronRight />
        </button>
      )}
    </div>
  );
}

function SearchSuggestion({ suggestion, onSelect }) {
  return (
    <Link
      href={suggestion.href}
      onClick={onSelect}
      className="group flex items-center gap-2.5 text-[15px] font-medium text-[#172238] transition hover:text-[#748000] sm:gap-3 sm:text-[17px] lg:text-[20px]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#f3f6f9] text-[#506783] sm:h-[48px] sm:w-[48px] sm:rounded-[14px]">
        {suggestion.rawSearch ? (
          <FiSearch className="text-[19px] sm:text-[23px]" />
        ) : (
          <span
            className="block h-7 w-7 bg-contain bg-center bg-no-repeat sm:h-8 sm:w-8"
            style={{
              backgroundImage: `url("${getUniversalDiscoveryImage(
                suggestion.label,
              )}")`,
            }}
          />
        )}
      </span>
      <span className="line-clamp-1">{suggestion.label}</span>
    </Link>
  );
}

function SearchProductCard({ product, onSelect }) {
  const image =
    product.image ||
    product.images?.[0] ||
    product.imageUrl ||
    product.thumbnail;

  return (
    <Link
      href={createProductUrl(product)}
      onClick={onSelect}
      className="group min-w-0"
    >
      <div className="relative aspect-square overflow-hidden rounded-[16px] bg-[#f4eadc] sm:rounded-[20px]">
        <Image
          src={normalizeImage(image)}
          alt={product.name || product.title || "Gift product"}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 23vw, 180px"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <h3 className="mt-2 line-clamp-2 min-h-[40px] text-[13px] font-medium leading-5 text-[#162036] sm:mt-3 sm:min-h-[48px] sm:text-[16px] sm:leading-6">
        {product.name || product.title}
      </h3>
      <p className="mt-1 text-[13px] font-medium text-[#162036] sm:text-[17px]">
        {formatPrice(product.price)}
      </p>
    </Link>
  );
}

function RecommendationCard({ item, onSelect }) {
  const isTuple = Array.isArray(item);
  const label = String(
    (isTuple ? item[1] : item.name || item.label || item.title) ||
      "Gift recommendation",
  );
  const image = isTuple ? null : item.image || item.imageUrl;
  const href =
    (!isTuple && item.href) ||
    `/products/${createCategorySlug(
      (!isTuple && item.category) || label || "all",
    )}`;

  return (
    <Link href={href} onClick={onSelect} className="group min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[#f4eadc] sm:rounded-[18px]">
        {image ? (
          <Image
            src={normalizeImage(image)}
            alt={label}
            fill
            sizes="(max-width: 640px) 45vw, 180px"
            className="object-cover transition duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="block h-full w-full bg-contain bg-center bg-no-repeat transition duration-300 group-hover:scale-110"
            style={{
              backgroundImage: `url("${getUniversalDiscoveryImage(label)}")`,
            }}
          />
        )}
      </div>
      <p className="mt-1.5 line-clamp-2 text-[13px] font-medium text-[#172238] sm:mt-2 sm:text-sm">
        {label}
      </p>
      {!isTuple && item.price != null && (
        <p className="mt-1 text-[13px] font-medium text-[#172238] sm:text-sm">
          {formatPrice(item.price)}
        </p>
      )}
    </Link>
  );
}

export default function SearchOverlay({ open, onClose }) {
  const router = useRouter();
  const sectionRef = useRef(null);
  const inputRef = useRef(null);
  const bestsellerRef = useRef(null);
  const occasionRef = useRef(null);
  const categoryRef = useRef(null);
  const relationRef = useRef(null);
  const [query, setQuery] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (!open) return undefined;

    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || query) return undefined;

    const intervalId = window.setInterval(() => {
      setPlaceholderIndex(
        (currentIndex) => (currentIndex + 1) % rotatingSearches.length,
      );
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [open, query]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setQuery("");
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutsideClick = (event) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target)) {
        setQuery("");
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open, onClose]);

  const normalizedQuery = normalize(query);

  const matchedProducts = useMemo(() => {
    if (!normalizedQuery) return [];

    const exactMatches = catalogProducts.filter((product) =>
      productSearchText(product).includes(normalizedQuery),
    );

    if (exactMatches.length >= 8) return exactMatches.slice(0, 8);

    const exactIds = new Set(
      exactMatches.map((product) => product.id || product.slug || product.name),
    );
    const fallbackProducts = catalogProducts.filter(
      (product) => !exactIds.has(product.id || product.slug || product.name),
    );

    return [...exactMatches, ...fallbackProducts].slice(0, 8);
  }, [normalizedQuery]);

  const suggestions = useMemo(
    () => buildSuggestions(catalogProducts, query),
    [query],
  );

  const filteredCategories = useMemo(
    () => filterDiscoveryItems(recommendedCategories),
    [],
  );

  const filteredRelations = useMemo(
    () => filterDiscoveryItems(searchRelations),
    [],
  );

  function closeOverlay() {
    setQuery("");
    onClose();
  }

  function submitSearch(event) {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;

    router.push(
      suggestions[0]?.href ||
        `/products/all?search=${encodeURIComponent(value)}`,
    );
    closeOverlay();
  }

  function scrollDiscovery(ref, direction = 1) {
    ref.current?.scrollBy({
      left: direction * Math.max(ref.current.clientWidth * 0.75, 300),
      behavior: "smooth",
    });
  }

  function selectTrendingSearch(label, href) {
    return (event) => {
      event.preventDefault();
      setQuery(label);
      router.push(href);
      onClose();
    };
  }

  if (!open) return null;

  return (
    <section
      ref={sectionRef}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      className="fixed inset-x-0 top-0 z-[160] max-h-[calc(100dvh-56px)] overflow-y-auto bg-white text-[#172238] shadow-2xl"
    >
      <header className="sticky top-0 z-20 border-b border-[#edf0f3] bg-white px-3 py-3 sm:px-7 sm:py-4 lg:px-10 lg:py-5">
        <div className="mx-auto grid max-w-[1880px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-8 lg:gap-20">
          <div className="hidden w-[220px] sm:block">
            <BrandLogo />
          </div>

          <form onSubmit={submitSearch} className="min-w-0">
            <label className="flex h-12 min-w-0 items-center rounded-full border border-[#d4dc72] bg-gradient-to-r from-[#fffef2] to-[#edf0aa] px-1.5 sm:h-[54px] lg:h-[61px]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#788000] text-[19px] text-white sm:h-[43px] sm:w-[43px] sm:text-[23px] lg:h-[47px] lg:w-[47px]">
                <FiSearch />
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder={`Search '${rotatingSearches[placeholderIndex]}' 🌺`}
                className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[14px] outline-none placeholder:text-[#6d7886] sm:px-3 sm:text-[16px] lg:px-4 lg:text-[18px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="mr-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#62748d] text-white transition hover:bg-[#35475f] sm:h-6 sm:w-6"
                >
                  <FiX className="text-xs sm:text-sm" />
                </button>
              )}
            </label>
          </form>

          <button
            type="button"
            onClick={closeOverlay}
            className="min-w-[48px] text-[14px] font-medium text-[#172238] transition hover:text-[#788000] sm:min-w-[64px] sm:text-[16px] lg:min-w-[90px] lg:text-[20px]"
          >
            Cancel
          </button>
        </div>
      </header>

      {normalizedQuery ? (
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-5 sm:gap-10 sm:px-5 sm:py-8 md:grid-cols-[minmax(220px,430px)_minmax(0,1fr)] lg:gap-14 lg:px-8">
          {suggestions.length > 0 && (
            <aside>
              <h2 className="mb-3 text-[12px] font-bold tracking-[0.18em] text-[#657896] sm:mb-5 sm:text-[13px] sm:tracking-[0.2em]">
                SEARCH SUGGESTIONS
              </h2>
              <div className="grid gap-2.5 sm:gap-3">
                {suggestions.map((suggestion) => (
                  <SearchSuggestion
                    key={`${suggestion.label}-${suggestion.href}`}
                    suggestion={suggestion}
                    onSelect={closeOverlay}
                  />
                ))}
              </div>
            </aside>
          )}

          <main className={suggestions.length ? "" : "md:col-start-2"}>
            <h2 className="mb-3 text-[12px] font-bold tracking-[0.18em] text-[#657896] sm:mb-5 sm:text-[13px] sm:tracking-[0.2em]">
              RELATED PRODUCTS
            </h2>

            {matchedProducts.length ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
                {matchedProducts.map((product, index) => (
                  <SearchProductCard
                    key={
                      product.id || product.slug || `${product.name}-${index}`
                    }
                    product={product}
                    onSelect={closeOverlay}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#f7f8fa] px-4 py-10 text-center sm:rounded-3xl sm:px-6 sm:py-16">
                <p className="text-lg font-semibold sm:text-xl">
                  No products found
                </p>
                <p className="mt-2 text-sm text-[#657896] sm:text-base">
                  Try searching for flowers, cakes, gifts, or an occasion.
                </p>
              </div>
            )}
          </main>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-5 sm:py-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:gap-14">
            <div className="min-w-0">
              <section>
                <h2 className="mb-3 text-[12px] font-bold tracking-[0.18em] text-[#657896] sm:mb-4 sm:text-[13px] sm:tracking-[0.2em]">
                  TRENDING SEARCHES
                </h2>
                <div className="flex max-h-[100px] flex-wrap gap-2 overflow-hidden sm:max-h-[116px] sm:gap-3">
                  {searchSuggestions.map((item, index) => {
                    const label =
                      typeof item === "string"
                        ? item
                        : item.label || item.name || "";
                    const href =
                      typeof item === "object" && item.href
                        ? item.href
                        : `/products/all?search=${encodeURIComponent(label)}`;

                    return (
                      <Link
                        key={`${label}-${index}`}
                        href={href}
                        onClick={selectTrendingSearch(label, href)}
                        className="flex h-9 items-center gap-1.5 rounded-full border border-[#cfd8e6] px-3 text-[13px] font-medium text-[#172238] transition hover:border-[#a8b339] hover:bg-[#fffdeb] sm:h-[44px] sm:gap-2 sm:px-4 sm:text-[15px]"
                      >
                        <FiTrendingUp className="text-base text-[#637894] sm:text-xl" />
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </section>

              <section className="mt-6 sm:mt-8">
                <div className="mb-3 flex items-center justify-between sm:mb-5">
                  <h2 className="text-[12px] font-bold tracking-[0.18em] text-[#657896] sm:text-[13px] sm:tracking-[0.2em]">
                    BESTSELLING GIFTS
                  </h2>
                  <Link
                    href="/products/all"
                    onClick={closeOverlay}
                    className="text-[13px] font-medium text-[#172238] sm:text-[15px]"
                  >
                    View all
                  </Link>
                </div>
                <BestsellerSlider
                  sliderRef={bestsellerRef}
                  products={recommendedProducts}
                  onScrollLeft={() => scrollDiscovery(bestsellerRef, -1)}
                  onScrollRight={() => scrollDiscovery(bestsellerRef)}
                  onSelect={closeOverlay}
                />
              </section>
            </div>

            <div className="grid min-w-0 gap-3 sm:gap-4">
              <DiscoveryRow
                title="TRENDING OCCASION"
                items={recommendedOccasions}
                sliderRef={occasionRef}
                onScroll={() => scrollDiscovery(occasionRef)}
                onScrollLeft={() => scrollDiscovery(occasionRef, -1)}
                onSelect={closeOverlay}
              />
              <DiscoveryRow
                title="TRENDING CATEGORIES"
                items={filteredCategories}
                sliderRef={categoryRef}
                onScroll={() => scrollDiscovery(categoryRef)}
                onScrollLeft={() => scrollDiscovery(categoryRef, -1)}
                onSelect={closeOverlay}
              />
              <DiscoveryRow
                title="GIFT FOR RELATION"
                items={filteredRelations}
                sliderRef={relationRef}
                onScroll={() => scrollDiscovery(relationRef)}
                onScrollLeft={() => scrollDiscovery(relationRef, -1)}
                onSelect={closeOverlay}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
