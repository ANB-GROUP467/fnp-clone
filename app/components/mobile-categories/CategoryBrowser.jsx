"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FiGift, FiSearch } from "react-icons/fi";
import SearchOverlay from "../SearchOverlay";
import MobileBottomNav from "../header/mobile/MobileBottomNav";
import CategorySidebar from "./CategorySidebar";
import SubcategoryGrid from "./SubcategoryGrid";
import { CATEGORY_META } from "./categoryMeta";
import { prettify } from "./categorySelector";

export default function CategoryBrowser({ catalogTree, categorySlugs }) {
  const router = useRouter();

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
        <CategorySidebar
          categorySlugs={categorySlugs}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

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

          <SubcategoryGrid
            subcategories={activeSubcategories}
            onSelect={(subSlug) =>
              handleSelectSubcategory(activeCategory, subSlug)
            }
          />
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
