"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown, FiChevronRight, FiSliders, FiX } from "react-icons/fi";

import FilterContent from "./FilterContent";
import WhatsAppButton from "../sections/WhatsAppButton";

const SORT_OPTIONS = [
  {
    value: "relevance",
    label: "Relevance",
  },
  {
    value: "price-low",
    label: "Price: Low to High",
  },
  {
    value: "price-high",
    label: "Price: High to Low",
  },
  {
    value: "name",
    label: "Name",
  },
];

export default function ProductsClient({
  filterGroups = [],
  category,
  subcategory,
  pageTitle,
  initialSort = "relevance",
  initialFilters = [],
  children,
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [sort, setSort] = useState(initialSort);
  const [selectedFilters, setSelectedFilters] = useState(initialFilters);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [mobileSortOpen, setMobileSortOpen] = useState(false);

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setSort(initialSort);
  }, [initialSort]);

  useEffect(() => {
    setSelectedFilters(initialFilters);
  }, [initialFilters]);

  /*
   * Disable background scrolling whenever either
   * mobile drawer is open.
   */
  useEffect(() => {
    const drawerOpen = mobileFiltersOpen || mobileSortOpen;

    if (!drawerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMobileFiltersOpen(false);
        setMobileSortOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileFiltersOpen, mobileSortOpen]);

  function updateQuery(nextSort, nextFilters) {
    const query = new URLSearchParams();

    if (subcategory) {
      query.set("subcategory", subcategory);
    }

    if (nextSort && nextSort !== "relevance") {
      query.set("sort", nextSort);
    }

    if (nextFilters.length > 0) {
      query.set("filters", nextFilters.join(","));
    }

    const queryString = query.toString();

    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;

    startTransition(() => {
      router.replace(nextUrl, {
        scroll: false,
      });
    });
  }

  function toggleFilter(filterValue) {
    const nextFilters = selectedFilters.includes(filterValue)
      ? selectedFilters.filter((item) => item !== filterValue)
      : [...selectedFilters, filterValue];

    setSelectedFilters(nextFilters);
    updateQuery(sort, nextFilters);
  }

  function handleSortChange(event) {
    const nextSort = event.target.value;

    setSort(nextSort);
    updateQuery(nextSort, selectedFilters);
  }

  function handleMobileSortSelect(nextSort) {
    setSort(nextSort);

    updateQuery(nextSort, selectedFilters);

    setMobileSortOpen(false);
  }

  function clearFilters() {
    setSelectedFilters([]);
    updateQuery(sort, []);
  }

  function openMobileFilters() {
    setMobileSortOpen(false);
    setMobileFiltersOpen(true);
  }

  function openMobileSort() {
    setMobileFiltersOpen(false);
    setMobileSortOpen(true);
  }

  const selectedFilterCount = selectedFilters.length;

  return (
    <>
      <main className="mx-auto w-full max-w-[1920px]" aria-busy={isPending}>
        <div className="grid min-w-0 items-start lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
          {/* Desktop filters */}
          <aside className="hidden border-r border-slate-200 lg:block">
            <div className="sticky top-[140px] max-h-[calc(100dvh-140px)] overflow-y-auto px-5 py-6 [scrollbar-color:#16443f_#eef2f4] [scrollbar-width:thin] xl:px-7">
              <div className="border-b border-slate-200 pb-5">
                <label
                  htmlFor="desktop-product-sort"
                  className="block text-lg font-semibold text-[#173f36]"
                >
                  Sort By
                </label>

                <div className="relative mt-3">
                  <select
                    id="desktop-product-sort"
                    value={sort}
                    onChange={handleSortChange}
                    className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm font-medium text-[#53647d] outline-none transition focus:border-[#16443f] focus:ring-2 focus:ring-[#16443f]/15"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <FiChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>

              <div className="pt-5">
                <FilterContent
                  filterGroups={filterGroups}
                  selectedFilters={selectedFilters}
                  toggleFilter={toggleFilter}
                  clearFilters={clearFilters}
                />
              </div>
            </div>
          </aside>

          {/* Products content */}
          <section
            className={`flex min-w-0 flex-col px-4 pb-20 pt-5 transition-opacity duration-200 sm:px-5 sm:pt-6 lg:px-6 lg:pb-10 xl:px-8 ${
              isPending ? "opacity-60" : "opacity-100"
            }`}
          >
            {/* Desktop breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="order-0 mb-4 hidden min-w-0 flex-wrap items-center gap-1 text-sm text-[#8493aa] lg:flex lg:text-base"
            >
              <Link
                href="/homepage"
                className="transition hover:text-[#16443f]"
              >
                Home
              </Link>

              <FiChevronRight className="shrink-0" aria-hidden="true" />

              <span
                className="min-w-0 truncate font-medium text-[#34425a]"
                aria-current="page"
              >
                {pageTitle}
              </span>
            </nav>

            {/* Mobile filter and sort buttons */}
            <div className="order-2 mt-4 flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={openMobileFilters}
                aria-haspopup="dialog"
                aria-expanded={mobileFiltersOpen}
                className="flex h-[46px] items-center justify-center gap-2 rounded-full border border-[#D7DFE8] bg-white px-4 text-[14px] font-semibold text-[#172033] transition active:scale-[0.98]"
              >
                <FiSliders
                  className="shrink-0 text-[17px]"
                  aria-hidden="true"
                />

                <span>Filters</span>

                {selectedFilterCount > 0 && (
                  <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#16443f] px-1 text-[10px] font-bold text-white">
                    {selectedFilterCount}
                  </span>
                )}

                <FiChevronDown
                  className="shrink-0 text-[16px]"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={openMobileSort}
                aria-haspopup="dialog"
                aria-expanded={mobileSortOpen}
                className="flex h-[46px] items-center justify-center gap-2 rounded-full border border-[#D7DFE8] bg-white px-4 text-[14px] font-semibold text-[#172033] transition active:scale-[0.98]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0"
                >
                  <path
                    d="M8 4v16M8 4 5 7M8 4l3 3M16 20V4M16 20l-3-3M16 20l3-3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span>Sort By</span>

                <FiChevronDown
                  className="shrink-0 text-[16px]"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/*
             * ProductGridServer elements use:
             *
             * title: order-1
             * toolbar: order-2
             * product grid / empty state: order-3
             */}
            <div className="contents">{children}</div>
          </section>
        </div>
      </main>

      {/* Mobile sort drawer */}
      {mobileSortOpen && (
        <div className="fixed inset-0 z-[170] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSortOpen(false)}
            className="absolute inset-0 bg-black/30"
            aria-label="Close sort menu"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-sort-title"
            className="absolute inset-x-0 bottom-0 overflow-hidden rounded-t-[26px] bg-white shadow-[0_-10px_40px_rgba(15,23,42,0.16)]"
          >
            {/* Sort drawer header */}
            <div className="flex h-[62px] items-center justify-between border-b border-[#E9EDF2] px-[18px]">
              <h2
                id="mobile-sort-title"
                className="text-[20px] font-bold leading-none text-[#172033]"
              >
                Sort By
              </h2>

              <button
                type="button"
                onClick={() => setMobileSortOpen(false)}
                aria-label="Close sort menu"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[27px] text-[#172033] transition hover:bg-slate-100 active:scale-95"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            {/* Sort options */}
            <div
              role="radiogroup"
              aria-label="Sort products"
              className="px-[18px] pb-[max(18px,env(safe-area-inset-bottom))]"
            >
              {SORT_OPTIONS.map((option) => {
                const isSelected = sort === option.value;

                return (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    key={option.value}
                    onClick={() => handleMobileSortSelect(option.value)}
                    className="flex min-h-[58px] w-full items-center justify-between border-b border-[#EDF0F3] px-1 text-left last:border-b-0"
                  >
                    <span className="text-[16px] font-normal text-[#273246]">
                      {option.label}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border transition ${
                        isSelected ? "border-[#173F36]" : "border-[#CED8E5]"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-[12px] w-[12px] rounded-full bg-[#173F36]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Mobile filters drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[150] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
            aria-label="Close filter drawer"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] min-h-[60dvh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl"
          >
            <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-slate-300" />

            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-6">
              <div>
                <h2
                  id="mobile-filter-title"
                  className="text-xl font-bold text-[#173f36] sm:text-2xl"
                >
                  Filters
                </h2>

                {selectedFilterCount > 0 && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedFilterCount} selected
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-50 text-xl text-[#173f36] transition hover:bg-slate-100"
                aria-label="Close filters"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-2 sm:px-6">
              <FilterContent
                filterGroups={filterGroups}
                selectedFilters={selectedFilters}
                toggleFilter={toggleFilter}
                clearFilters={clearFilters}
                showHeader={false}
              />
            </div>

            <div className="grid shrink-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 border-t border-slate-200 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
              <button
                type="button"
                onClick={clearFilters}
                disabled={selectedFilterCount === 0}
                className="min-h-12 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-[#34425a] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear all
              </button>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-12 rounded-full bg-[#16443f] px-4 text-sm font-bold text-white shadow-md transition hover:bg-[#0f352f] active:scale-[0.99]"
              >
                {isPending ? "Updating..." : "View products"}
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="hidden md:block">
        <WhatsAppButton />
      </div>
    </>
  );
}
