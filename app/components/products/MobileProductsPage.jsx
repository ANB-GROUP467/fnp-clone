"use client";
import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown, FiSliders, FiX } from "react-icons/fi";
import FilterContent from "./FilterContent";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name" },
];

function SortIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <path
        d="M8 4v16M8 4 5 7M8 4l3 3M16 20V4M16 20l-3-3M16 20l3-3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MobileProductsPage({
  filterGroups = [],
  subcategory,
  initialSort = "relevance",
  initialFilters = [],
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sort, setSort] = useState(initialSort);
  const [selectedFilters, setSelectedFilters] = useState(initialFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSort(initialSort);
  }, [initialSort]);

  useEffect(() => {
    setSelectedFilters(initialFilters);
  }, [initialFilters]);

  useEffect(() => {
    if (!filtersOpen && !sortOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setFiltersOpen(false);
        setSortOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [filtersOpen, sortOpen]);

  const updateQuery = (nextSort, nextFilters) => {
    const query = new URLSearchParams();

    if (subcategory) query.set("subcategory", subcategory);
    if (nextSort && nextSort !== "relevance") query.set("sort", nextSort);
    if (nextFilters.length > 0) query.set("filters", nextFilters.join(","));

    const queryString = query.toString();
    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;

    startTransition(() => {
      router.replace(nextUrl, { scroll: false });
    });
  };

  const toggleFilter = (filterValue) => {
    const nextFilters = selectedFilters.includes(filterValue)
      ? selectedFilters.filter((item) => item !== filterValue)
      : [...selectedFilters, filterValue];

    setSelectedFilters(nextFilters);
    updateQuery(sort, nextFilters);
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    updateQuery(sort, []);
  };

  const selectSort = (nextSort) => {
    setSort(nextSort);
    updateQuery(nextSort, selectedFilters);
    setSortOpen(false);
  };

  const selectedFilterCount = selectedFilters.length;

  return (
    <>
      {/* Trigger Buttons */}
      <div className="order-2 mt-4 flex items-center gap-2.5 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setSortOpen(false);
            setFiltersOpen(true);
          }}
          aria-haspopup="dialog"
          aria-expanded={filtersOpen}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#DDE3EA] bg-white px-[18px] text-[15px] font-medium text-[#172033] shadow-sm transition active:scale-95"
        >
          <FiSliders className="text-[18px]" aria-hidden="true" />
          <span>Filters</span>

          {selectedFilterCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#173F36] px-1 text-[10px] font-bold text-white">
              {selectedFilterCount}
            </span>
          )}

          <FiChevronDown className="text-[17px]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            setFiltersOpen(false);
            setSortOpen(true);
          }}
          aria-haspopup="dialog"
          aria-expanded={sortOpen}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#DDE3EA] bg-white px-[18px] text-[15px] font-medium text-[#172033] shadow-sm transition active:scale-95"
        >
          <SortIcon />
          <span>Sort By</span>
          <FiChevronDown className="text-[17px]" aria-hidden="true" />
        </button>
      </div>

      {/* Sort Sheet Modal */}
      {mounted &&
        sortOpen &&
        createPortal(
          <div className="fixed inset-0 z-[1000] lg:hidden">
            <button
              type="button"
              onClick={() => setSortOpen(false)}
              className="absolute inset-0 bg-black/35"
              aria-label="Close sort menu"
            />

            <aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-sort-title"
              className="absolute inset-x-0 bottom-0 overflow-hidden rounded-t-[24px] bg-white shadow-2xl"
            >
              <div className="flex h-[62px] items-center justify-between border-b border-[#E7EBF0] px-5">
                <h2
                  id="mobile-sort-title"
                  className="text-[19px] font-semibold text-[#172033]"
                >
                  Sort By
                </h2>

                <button
                  type="button"
                  onClick={() => setSortOpen(false)}
                  aria-label="Close sort menu"
                  className="grid h-9 w-9 place-items-center rounded-full text-[24px] text-[#172033] transition hover:bg-slate-100"
                >
                  <FiX />
                </button>
              </div>

              <div className="px-5 pb-[max(18px,env(safe-area-inset-bottom))]">
                {SORT_OPTIONS.map((option) => {
                  const selected = sort === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => selectSort(option.value)}
                      className="flex min-h-[58px] w-full items-center justify-between border-b border-[#EDF0F3] text-left last:border-b-0"
                    >
                      <span className="text-[15px] text-[#273246]">
                        {option.label}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`grid h-[22px] w-[22px] place-items-center rounded-full border ${
                          selected ? "border-[#173F36]" : "border-[#CED8E5]"
                        }`}
                      >
                        {selected && (
                          <span className="h-[12px] w-[12px] rounded-full bg-[#173F36]" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>,
          document.body,
        )}

      {mounted &&
        filtersOpen &&
        createPortal(
          <div className="fixed inset-0 z-[1000] lg:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="absolute inset-0 bg-black/45"
              aria-label="Close filters"
            />

            <aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-filter-title"
              className="absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-[#D9DEE5]" />

              <div className="flex h-[58px] shrink-0 items-center justify-between px-5">
                <div>
                  <h2
                    id="mobile-filter-title"
                    className="text-[19px] font-semibold text-[#172033]"
                  >
                    Filters
                  </h2>

                  {selectedFilterCount > 0 && (
                    <p className="mt-0.5 text-[11px] text-[#7B8798]">
                      {selectedFilterCount} selected
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="grid h-9 w-9 place-items-center rounded-full text-[24px] text-[#172033] transition hover:bg-slate-100"
                >
                  <FiX />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <FilterContent
                  filterGroups={filterGroups}
                  selectedFilters={selectedFilters}
                  toggleFilter={toggleFilter}
                  clearFilters={clearFilters}
                  showHeader={false}
                />
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#E7EBF0] bg-white px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={selectedFilterCount === 0}
                  className="h-12 rounded-full border border-[#CBD5E1] bg-white text-[14px] font-semibold text-[#34425A] transition disabled:opacity-40"
                >
                  Clear all
                </button>

                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="h-12 rounded-full bg-[#173F36] text-[14px] font-semibold text-white transition active:scale-[0.99]"
                >
                  {isPending ? "Updating..." : "View products"}
                </button>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
