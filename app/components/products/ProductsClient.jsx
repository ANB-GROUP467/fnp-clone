"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import FilterContent from "./FilterContent";
import MobileProductsPage from "./MobileProductsPage";
import WhatsAppButton from "../sections/WhatsAppButton";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name" },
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
  const [isPending, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);

  const productsAreaRef = useRef(null);
  const desktopFilterRef = useRef(null);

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
    if (!mounted) return undefined;

    const desktopBreakpoint = 1024;
    const headerOffset = 168;
    let frameId = null;

    const updateDesktopFilterBounds = () => {
      frameId = null;
      const productsArea = productsAreaRef.current;
      const desktopFilter = desktopFilterRef.current;

      if (!productsArea || !desktopFilter) return;

      if (window.innerWidth < desktopBreakpoint) {
        desktopFilter.style.height = "";
        desktopFilter.style.visibility = "";
        return;
      }

      const productsRect = productsArea.getBoundingClientRect();
      const maxFilterHeight = Math.max(0, window.innerHeight - headerOffset);
      const availableHeight = Math.max(
        0,
        Math.min(maxFilterHeight, productsRect.bottom - headerOffset),
      );

      desktopFilter.style.height = `${availableHeight}px`;
      desktopFilter.style.visibility =
        availableHeight > 1 ? "visible" : "hidden";
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateDesktopFilterBounds);
    };

    updateDesktopFilterBounds();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [mounted]);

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

  const handleSortChange = (event) => {
    const nextSort = event.target.value;
    setSort(nextSort);
    updateQuery(nextSort, selectedFilters);
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    updateQuery(sort, []);
  };

  return (
    <>
      <main
        ref={productsAreaRef}
        className="mx-auto w-full max-w-[1920px]"
        aria-busy={isPending}
      >
        <div className="grid min-w-0 items-start lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
          <div className="hidden lg:block" aria-hidden="true" />

          <section
            className={`flex min-w-0 flex-col px-3 pb-20 pt-5 transition-opacity duration-200 sm:px-5 sm:pt-6 lg:col-start-2 lg:px-6 lg:pb-10 xl:px-8 ${
              isPending ? "opacity-60" : "opacity-100"
            }`}
          >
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

            <MobileProductsPage
              filterGroups={filterGroups}
              subcategory={subcategory}
              initialSort={initialSort}
              initialFilters={initialFilters}
            />

            <div className="contents">{children}</div>
          </section>
        </div>
      </main>

      {mounted &&
        createPortal(
          <aside
            ref={desktopFilterRef}
            className="fixed z-[30] hidden w-[240px] overflow-hidden border-r border-slate-200 bg-white lg:top-[168px] lg:block xl:w-[280px]"
            style={{ left: "max(0px, calc((100vw - 1920px) / 2))" }}
          >
            <div className="h-full overflow-y-auto overscroll-contain px-5 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:px-7">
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
          </aside>,
          document.body,
        )}

      <div className="hidden md:block">
        <WhatsAppButton />
      </div>
    </>
  );
}
