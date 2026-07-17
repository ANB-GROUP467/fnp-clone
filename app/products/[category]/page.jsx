"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  FiCheck,
  FiChevronDown,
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

function ProductCard({ product }) {
  const productUrl = createProductUrl(product);

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden rounded-[22px] bg-[#f4dec0]">
        <Link href={productUrl} className="block">
          <img
            src={ASSET_URL + product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          aria-label={`Add ${product.name} to favourites`}
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/20 text-[34px] text-white transition hover:scale-110 hover:text-red-500"
        >
          <FiHeart />
        </button>

        <div className="absolute bottom-3 left-3 flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white/70" />
          <span className="h-2 w-2 rounded-full bg-white/70" />
        </div>

        {product.customize ? (
          <button
            type="button"
            className="absolute bottom-3 right-3 rounded-full border border-[#172033] bg-white px-5 py-2.5 text-sm font-medium transition hover:bg-[#718000] hover:text-white sm:text-base"
          >
            Customize
          </button>
        ) : product.options ? (
          <button
            type="button"
            className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-[#172033] bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-[#718000] hover:text-white sm:text-base"
          >
            {product.options} options
            <FiChevronDown />
          </button>
        ) : (
          <button
            type="button"
            className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full border border-[#172033] bg-white text-3xl transition hover:bg-[#718000] hover:text-white"
          >
            <FiPlus />
          </button>
        )}
      </div>

      <Link href={productUrl} className="block">
        <p className="mt-4 text-xs font-bold tracking-[0.12em] text-[#62728c]">
          {product.delivery}
        </p>

        <h2 className="mt-2 line-clamp-2 min-h-[52px] text-base font-medium leading-6 text-[#10182c] transition group-hover:text-[#667900] sm:text-lg">
          {product.name}
        </h2>

        <p className="mt-2 text-lg font-bold text-[#10182c]">
          SAR {product.price}
        </p>
      </Link>
    </article>
  );
}

function FilterContent({ selectedFilters, toggleFilter, clearFilters }) {
  return (
    <div>
      <div className="flex items-center justify-between border-b pb-5">
        <h2 className="text-xl font-semibold">Filters</h2>

        {selectedFilters.length > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-[#667900]"
          >
            Clear all
          </button>
        )}
      </div>

      {filterGroups.map((group) => (
        <details key={group.name} open className="group border-b py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">
            {group.name}

            <FiChevronDown className="transition group-open:rotate-180" />
          </summary>

          <div className="mt-4 space-y-3">
            {group.values.map((item) => {
              const checked = selectedFilters.includes(item.value);

              return (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-center justify-between gap-3 text-[#53647d]"
                >
                  <span>{item.label}</span>

                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFilter(item.value)}
                    className="peer sr-only"
                  />

                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border ${
                      checked
                        ? "border-[#718000] bg-[#718000] text-white"
                        : "border-[#cbd5e1] bg-white"
                    }`}
                  >
                    {checked && <FiCheck />}
                  </span>
                </label>
              );
            })}
          </div>
        </details>
      ))}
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
            if (item === "under-200") {
              return product.price < 200;
            }

            if (item === "200-350") {
              return product.price >= 200 && product.price <= 350;
            }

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
    <div className="min-h-screen bg-white text-[#10182c]">
      <SiteHeader />

      <main className="mx-auto max-w-[1920px]">
        {/* Mobile toolbar */}
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b bg-white p-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilters(true)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border font-medium"
          >
            <FiSliders />
            Filters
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

        <div className="grid lg:grid-cols-[330px_minmax(0,1fr)]">
          {/* Desktop sidebar */}
          <aside className="hidden border-r border-slate-200 px-8 py-7 lg:block">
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

          {/* Products */}
          <section className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-1 text-sm text-[#8493aa] sm:text-base">
              <Link href="/homepage" className="hover:text-[#718000]">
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
                  className="rounded-full border px-5 py-2 text-sm text-[#667900]"
                >
                  Clear filters
                </button>
              )}
            </div>

            {products.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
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
                  className="mt-6 rounded-full bg-[#718000] px-7 py-3 font-semibold text-white"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Mobile filters drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-black/50"
            aria-label="Close filters"
          />

          <aside className="absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto rounded-t-[28px] bg-white p-5 shadow-2xl">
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
              className="sticky bottom-0 mt-7 w-full rounded-full bg-[#718000] py-4 font-bold text-white shadow-lg"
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
        className="fixed bottom-5 right-5 z-40 grid h-16 w-16 place-items-center rounded-full bg-[#718000] text-3xl text-white shadow-xl transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
