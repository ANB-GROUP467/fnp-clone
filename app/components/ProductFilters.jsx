"use client";

import { useEffect, useId, useState } from "react";
import { FiFilter, FiX } from "react-icons/fi";
import FilterContent from "./FilterContent";

/**
 * Responsive filter shell:
 * - Desktop: sticky 228px sidebar.
 * - Mobile/tablet: full-width trigger and bottom-sheet drawer.
 */
export default function ProductFilters({
  filterGroups = [],
  selectedFilters = [],
  toggleFilter,
  clearFilters,
  resultCount,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const selectedCount = Array.isArray(selectedFilters)
    ? selectedFilters.length
    : 0;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={className}>
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 sm:w-auto sm:min-w-36"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <FiFilter className="text-lg text-slate-600" aria-hidden="true" />
          <span>Filters</span>

          {selectedCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-lime-600 px-1 text-[11px] font-bold text-white">
              {selectedCount}
            </span>
          )}
        </button>
      </div>

      <aside className="hidden lg:block lg:w-[228px] lg:shrink-0">
        <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto border-r border-slate-200 pb-9 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <FilterContent
            filterGroups={filterGroups}
            selectedFilters={selectedFilters}
            toggleFilter={toggleFilter}
            clearFilters={clearFilters}
          />
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] lg:hidden"
          role="presentation"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] min-h-[60dvh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl"
          >
            <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-slate-300" />

            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <h2
                  id={titleId}
                  className="text-xl font-semibold text-slate-900"
                >
                  Filters
                </h2>
                {selectedCount > 0 && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedCount} selected
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2"
                aria-label="Close filters"
              >
                <FiX className="text-xl" aria-hidden="true" />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-1 sm:px-6">
              <FilterContent
                filterGroups={filterGroups}
                selectedFilters={selectedFilters}
                toggleFilter={toggleFilter}
                clearFilters={clearFilters}
                showHeader={false}
              />
            </div>

            <footer className="grid shrink-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 border-t border-slate-200 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
              <button
                type="button"
                onClick={clearFilters}
                disabled={selectedCount === 0}
                className="min-h-12 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2"
              >
                Clear all
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="min-h-12 rounded-full bg-lime-600 px-4 text-sm font-bold text-white transition hover:bg-lime-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2"
              >
                {typeof resultCount === "number"
                  ? `Show ${resultCount} ${resultCount === 1 ? "item" : "items"}`
                  : "Apply filters"}
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
