"use client";

import { useMemo, useState } from "react";
import {
  FiAward,
  FiGift,
  FiEdit3,
  FiMoreHorizontal,
  FiSearch,
} from "react-icons/fi";
import {
  GiFlowerPot,
  GiCakeSlice,
  GiBalloons,
  GiPerfumeBottle,
} from "react-icons/gi";
import { catalogProducts, ASSET_URL } from "../data/catalog";
import { useRouter } from "next/navigation";
import SearchOverlay from "../components/SearchOverlay";
import MobileBottomNav from "../components/header/mobile/MobileBottomNav";

const CATEGORY_META = {
  graduation: { label: "Graduation", icon: FiAward },
  "gift-sets": { label: "Gift Sets", icon: FiGift },
  flowers: { label: "Flowers", icon: GiFlowerPot },
  cakes: { label: "Cakes", icon: GiCakeSlice },
  birthday: { label: "Birthday", icon: GiBalloons },
  perfumes: { label: "Perfumes", icon: GiPerfumeBottle },
  personalised: { label: "Personalised", icon: FiEdit3 },
  "more-gifts": { label: "More Gifts", icon: FiMoreHorizontal },
};

function prettify(slug, prefix) {
  const withoutPrefix = slug.startsWith(`${prefix}-`)
    ? slug.slice(prefix.length + 1)
    : slug;
  return withoutPrefix
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function buildCatalogTree(products) {
  const tree = {};
  products.forEach((product) => {
    if (!tree[product.category]) tree[product.category] = { subcategories: {} };
    const sub = tree[product.category].subcategories;
    if (!sub[product.subcategory])
      sub[product.subcategory] = { image: product.image, count: 0 };
    sub[product.subcategory].count += 1;
  });
  return tree;
}

export default function Page() {
  const router = useRouter();
  const catalogTree = useMemo(() => buildCatalogTree(catalogProducts), []);
  const categorySlugs = useMemo(() => Object.keys(catalogTree), [catalogTree]);
  const [activeCategory, setActiveCategory] = useState(categorySlugs[0]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activeSubcategories = useMemo(() => {
    if (!activeCategory) return [];
    return Object.entries(catalogTree[activeCategory].subcategories).map(
      ([slug, data]) => ({
        slug,
        label: prettify(slug, activeCategory),
        image: data.image,
        count: data.count,
      }),
    );
  }, [activeCategory, catalogTree]);

  const activeMeta = CATEGORY_META[activeCategory] || {
    label: prettify(activeCategory, ""),
    icon: FiGift,
  };

  function handleSelectSubcategory(category, subcategorySlug) {
    router.push(
      `/products/all?category=${category}&subcategory=${subcategorySlug}`,
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#faf6ee] pb-[68px]">
      <div className="flex flex-1">
        <aside className="w-[76px] shrink-0 self-stretch border-r border-[#e7ddc7] bg-white xs:w-[92px]">
          <div className="flex flex-col">
            {categorySlugs.map((slug) => {
              const meta = CATEGORY_META[slug] || {
                label: prettify(slug, ""),
                icon: FiGift,
              };
              const Icon = meta.icon;
              const isActive = slug === activeCategory;

              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setActiveCategory(slug)}
                  className={`flex flex-col items-center gap-1.5 border-l-[3px] px-2 py-4 text-center transition ${
                    isActive
                      ? "border-l-[#b8863f] bg-[#1c3d36]"
                      : "border-l-transparent bg-white"
                  }`}
                >
                  <Icon
                    className={`text-xl ${isActive ? "text-[#e8c98a]" : "text-[#6b7a75]"}`}
                  />
                  <span
                    className={`text-[10px] font-medium leading-tight xs:text-[11px] ${isActive ? "text-white" : "text-[#3d4a45]"}`}
                  >
                    {meta.label}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="flex-1 self-stretch px-3 py-4 xs:px-4">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-[13px] font-bold uppercase tracking-wide text-[#1c3d36] xs:text-[15px]">
              Fresh {activeMeta.label} Collection
            </h1>
            <button
              type="button"
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e7ddc7] text-[#1c3d36]"
            >
              <FiSearch />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {activeSubcategories.map((sub) => (
              <button
                key={sub.slug}
                type="button"
                onClick={() =>
                  handleSelectSubcategory(activeCategory, sub.slug)
                }
                className="flex flex-col items-center gap-2 text-center"
              >
                <span className="relative aspect-square w-full max-w-[150px] overflow-hidden rounded-full border-2 border-[#e7ddc7] bg-white">
                  <img
                    src={`${ASSET_URL}${sub.image}`}
                    alt={sub.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="text-[13px] font-semibold text-[#1c3d36] xs:text-[14px]">
                  {sub.label}
                </span>
              </button>
            ))}
          </div>
        </main>
        <MobileBottomNav />
      </div>

      <SearchOverlay
        open={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
