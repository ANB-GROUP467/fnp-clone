"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  FiCheck,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiPlus,
  FiSliders,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import SiteHeader from "../../components/SitHeader";
import { createProductSlug, createProductUrl } from "../../utils/productUrl";
import { ASSET_URL, catalogProducts, filterGroups } from "../../data/catalog";

function formatCategory(value = "") {
  return decodeURIComponent(value)
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getProductImages(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.slice(0, 3);
  }
  return [product.image];
}

function ProductImageSlider({ product }) {
  const images = useMemo(() => getProductImages(product), [product]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const hasMultiple = images.length > 1;

  function goTo(index, event) {
    event?.preventDefault();
    event?.stopPropagation();
    setActiveIndex((index + images.length) % images.length);
  }

  function handlePrev(event) {
    goTo(activeIndex - 1, event);
  }

  function handleNext(event) {
    goTo(activeIndex + 1, event);
  }

  function handleTouchStart(event) {
    setTouchStartX(event.touches[0].clientX);
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    }
    setTouchStartX(null);
  }

  return (
    <div
      className="relative overflow-hidden"
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
    >
      <img
        src={ASSET_URL + images[activeIndex]}
        alt={product.name}
        loading="lazy"
        className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.03]"
      />

      {hasMultiple && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={handlePrev}
            className="absolute left-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-lg text-[#173f36] opacity-0 shadow transition hover:bg-white group-hover:opacity-100"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Next image"
            onClick={handleNext}
            className="absolute right-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-lg text-[#173f36] opacity-0 shadow transition hover:bg-white group-hover:opacity-100"
          >
            <FiChevronRight />
          </button>
        </>
      )}
    </div>
  );
}

/**
 * Functional "N options" button — opens a dropdown of variant choices.
 * Uses product.optionList if the catalog provides real variant names,
 * otherwise falls back to generic size names sized to product.options.
 */
function ProductOptionsButton({ product }) {
  const [open, setOpen] = useState(false);

  const optionsList = useMemo(() => {
    if (Array.isArray(product.optionList) && product.optionList.length > 0) {
      return product.optionList;
    }
    const genericNames = ["Small", "Medium", "Large", "X-Large"];
    return genericNames.slice(0, product.options || 0);
  }, [product]);

  const [selected, setSelected] = useState(optionsList[0] || null);

  function toggleOpen(event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen((current) => !current);
  }

  function selectOption(event, option) {
    event.preventDefault();
    event.stopPropagation();
    setSelected(option);
    setOpen(false);
  }

  function closePanel(event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
  }

  return (
    <div className="absolute bottom-3 right-3 z-10">
      <button
        type="button"
        onClick={toggleOpen}
        className="flex items-center gap-2 rounded-full border border-[#173f36] bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-[#16443f] hover:text-white sm:text-base"
      >
        {product.options} options
        <FiChevronDown className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close options"
            onClick={closePanel}
            className="fixed inset-0 z-20 cursor-default"
          />

          <div className="absolute bottom-[calc(100%+8px)] right-0 z-30 w-44 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            {optionsList.map((option) => (
              <button
                key={option}
                type="button"
                onClick={(event) => selectOption(event, option)}
                className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-slate-50 ${
                  selected === option
                    ? "font-semibold text-[#b98745]"
                    : "text-[#34425a]"
                }`}
              >
                {option}
                {selected === option && <FiCheck className="text-[#b98745]" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  const productUrl = createProductUrl(product);

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden rounded-[22px] bg-[#f2e3c6]">
        <Link href={productUrl} className="block">
          <ProductImageSlider product={product} />
        </Link>

        <button
          type="button"
          aria-label={`Add ${product.name} to favourites`}
          className="absolute right-2.5 top-2.5 z-10 grid h-9 w-9 sm:right-4 sm:top-4 sm:h-11 sm:w-11 place-items-center rounded-full bg-white/20 text-[34px] text-white transition hover:scale-110 hover:text-red-500"
        >
          <FiHeart />
        </button>

        {product.customize ? (
          <button
            type="button"
            className="absolute bottom-3 right-3 z-10 rounded-full border border-[#173f36] bg-white px-5 py-2.5 text-sm font-medium transition hover:bg-[#16443f] hover:text-white sm:text-base"
          >
            Customize
          </button>
        ) : product.options ? (
          <ProductOptionsButton product={product} />
        ) : (
          <button
            type="button"
            className="absolute bottom-2.5 right-2.5 z-10 grid h-10 w-10 sm:bottom-3 sm:right-3 sm:h-12 sm:w-12 place-items-center rounded-full border border-[#173f36] bg-white text-3xl transition hover:bg-[#16443f] hover:text-white"
          >
            <FiPlus />
          </button>
        )}
      </div>

      <Link href={productUrl} className="block">
        <p className="mt-3 text-[11px] font-bold sm:mt-4 sm:text-xs tracking-[0.12em] text-[#62728c]">
          {product.delivery}
        </p>

        <h2 className="mt-2 line-clamp-2 min-h-[44px] text-sm sm:min-h-[52px] sm:text-base font-medium leading-6 text-[#173f36] transition group-hover:text-[#b98745] sm:text-lg">
          {product.name}
        </h2>

        <p className="mt-1.5 text-base font-bold sm:mt-2 sm:text-lg text-[#173f36]">
          SAR {product.price}
        </p>
      </Link>
    </article>
  );
}

/**
 * Redesigned filter sidebar — applied-filter chips at top,
 * cleaner collapsible groups, larger touch-friendly checkboxes.
 * Shared between desktop sidebar and mobile drawer so both stay
 * visually identical.
 */
function FilterContent({ selectedFilters, toggleFilter, clearFilters }) {
  const activeChips = filterGroups
    .flatMap((group) => group.values)
    .filter((item) => selectedFilters.includes(item.value));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#173f36]">Filters</h2>

        {selectedFilters.length > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-[#b98745] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-100 pb-5">
          {activeChips.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => toggleFilter(item.value)}
              className="flex items-center gap-2 rounded-full border border-[#16443f] bg-[#fff8ef] px-3.5 py-1.5 text-sm font-medium text-[#5b3925] transition hover:bg-[#f2e3c6]"
            >
              {item.label}
              <FiX className="text-xs" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-2 divide-y divide-slate-100">
        {filterGroups.map((group) => (
          <details key={group.name} open className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-[#173f36]">
              {group.name}

              <FiChevronDown className="text-lg text-slate-400 transition group-open:rotate-180" />
            </summary>

            <div className="mt-4 space-y-1">
              {group.values.map((item) => {
                const checked = selectedFilters.includes(item.value);

                return (
                  <label
                    key={item.value}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition ${
                      checked ? "bg-[#fff8ef]" : "hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`text-[15px] ${
                        checked
                          ? "font-medium text-[#5b3925]"
                          : "text-[#53647d]"
                      }`}
                    >
                      {item.label}
                    </span>

                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFilter(item.value)}
                      className="peer sr-only"
                    />

                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${
                        checked
                          ? "border-[#16443f] bg-[#16443f] text-white"
                          : "border-[#cbd5e1] bg-white"
                      }`}
                    >
                      {checked && <FiCheck className="text-sm" />}
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const category = Array.isArray(params.category)
    ? params.category[0]
    : params.category || "all";

  const subcategory = searchParams.get("subcategory");

  const [sort, setSort] = useState("relevance");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [mobileFilters, setMobileFilters] = useState(false);

  function toggleFilter(filter) {
    setSelectedFilters((current) =>
      current.includes(filter)
        ? current.filter((item) => item !== filter)
        : [...current, filter],
    );
  }

  const products = useMemo(() => {
    let result = catalogProducts.filter((product) => {
      if (category === "all" || category === "all-gifts") {
        return true;
      }

      return (
        product.category === category ||
        product.subcategory === category ||
        createProductSlug(product.type) === category
      );
    });

    if (subcategory) {
      result = result.filter((product) => product.subcategory === subcategory);
    }

    if (selectedFilters.length > 0) {
      result = result.filter((product) => {
        const typeFilters = selectedFilters.filter((item) =>
          ["Combos", "Flowers", "Cakes", "Gift Sets", "Chocolates"].includes(
            item,
          ),
        );

        const deliveryFilters = selectedFilters.filter((item) =>
          ["TODAY", "TOMORROW"].includes(item),
        );

        const priceFilters = selectedFilters.filter((item) =>
          ["under-200", "200-350", "above-350"].includes(item),
        );

        const matchesType =
          typeFilters.length === 0 || typeFilters.includes(product.type);

        const matchesDelivery =
          deliveryFilters.length === 0 ||
          deliveryFilters.includes(product.delivery);

        const matchesPrice =
          priceFilters.length === 0 ||
          priceFilters.some((item) => {
            if (item === "under-200") return product.price < 200;
            if (item === "200-350")
              return product.price >= 200 && product.price <= 350;
            return product.price > 350;
          });

        return matchesType && matchesDelivery && matchesPrice;
      });
    }

    if (sort === "price-low") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-high") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    if (sort === "name") {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [category, subcategory, selectedFilters, sort]);

  const pageTitle = formatCategory(subcategory || category);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#173f36]">
      <SiteHeader />

      <main className="mx-auto max-w-[1920px]">
        <div className="sticky top-0 z-30 flex items-center gap-2 border-b bg-white px-3 py-3 sm:gap-3 sm:p-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilters(true)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border font-medium"
          >
            <FiSliders />
            Filters
            {selectedFilters.length > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#16443f] px-1 text-xs text-white">
                {selectedFilters.length}
              </span>
            )}
          </button>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-11 flex-1 rounded-full border bg-white px-4 outline-none"
          >
            <option value="relevance">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[330px_minmax(0,1fr)]">
          <aside className="hidden border-r border-slate-200 px-5 py-7 lg:block xl:px-8">
            <div className="border-b pb-6">
              <label className="block text-xl font-semibold">Sort By</label>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="mt-3 w-full bg-white text-lg text-[#53647d] outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>

            <div className="pt-6">
              <FilterContent
                selectedFilters={selectedFilters}
                toggleFilter={toggleFilter}
                clearFilters={() => setSelectedFilters([])}
              />
            </div>
          </aside>

          <section className="min-w-0 px-3 py-5 sm:px-6 sm:py-6 lg:px-6 xl:px-8">
            <nav className="flex flex-wrap items-center gap-1 text-sm text-[#8493aa] sm:text-base">
              <Link href="/homepage" className="hover:text-[#16443f]">
                Home
              </Link>
              <FiChevronRight />
              <span className="text-[#34425a]">{pageTitle}</span>
            </nav>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl font-bold sm:text-3xl">
                All items
                <span className="ml-2 font-normal text-[#62728c]">
                  · {products.length}
                </span>
              </h1>

              {selectedFilters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedFilters([])}
                  className="rounded-full border px-5 py-2 text-sm text-[#b98745]"
                >
                  Clear filters
                </button>
              )}
            </div>

            {products.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-x-3 gap-y-7 min-[380px]:grid-cols-2 sm:mt-8 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 2xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="mt-16 rounded-3xl bg-slate-50 px-5 py-16 text-center">
                <div className="text-6xl">🎁</div>
                <h2 className="mt-5 text-2xl font-bold">No products found</h2>
                <p className="mt-2 text-[#62728c]">
                  Try removing some filters.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedFilters([])}
                  className="mt-6 rounded-full bg-[#16443f] px-7 py-3 font-semibold text-white"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {mobileFilters && (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-black/50"
            aria-label="Close filters"
          />

          <aside className="absolute bottom-0 left-0 right-0 max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-white p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-xl"
              >
                <FiX />
              </button>
            </div>

            <FilterContent
              selectedFilters={selectedFilters}
              toggleFilter={toggleFilter}
              clearFilters={() => setSelectedFilters([])}
            />

            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="sticky bottom-0 mt-7 w-full rounded-full bg-[#16443f] py-4 font-bold text-white shadow-lg"
            >
              Show {products.length} products
            </button>
          </aside>
        </div>
      )}

      <a
        href="https://wa.me/966115201376"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 grid h-14 w-14 text-white sm:bottom-5 sm:right-5 sm:h-16 sm:w-16 place-items-center rounded-full bg-[#25D366] text-3xl shadow-xl transition hover:scale-110"
      >
        <FaWhatsapp style={{ color: "#ffffff", fill: "#ffffff" }} />
      </a>
    </div>
  );
}
