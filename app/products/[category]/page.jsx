import { Suspense } from "react";

import SiteHeader from "../../components/header/SitHeader";
import ProductsClient from "../../components/products/ProductsClient";
import ProductGridServer from "../../components/products/ProductGridServer";
import ProductGridSkeleton from "../../components/products/ProductGridSkeleton";
import MobileBottomNav from "../../components/header/mobile/MobileBottomNav";
import Footer from "../../components/footer";
import WhatsAppButton from "../../components/sections/WhatsAppButton";

import { getFilterGroups } from "../../data/catalog";
import { formatCategory } from "../../utils/FormatCategory";

function getSingleSearchParam(value, fallback = null) {
  if (Array.isArray(value)) {
    return value[0] || fallback;
  }

  return value || fallback;
}

function parseFilters(value) {
  const values = Array.isArray(value) ? value : value ? [value] : [];

  return [
    ...new Set(
      values
        .flatMap((item) => String(item).split(","))
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  ];
}

export default async function ProductsPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const categoryParam = resolvedParams?.category;

  const category = Array.isArray(categoryParam)
    ? categoryParam[0] || "all"
    : categoryParam || "all";

  const subcategory = getSingleSearchParam(
    resolvedSearchParams?.subcategory,
    null,
  );

  const sort = getSingleSearchParam(resolvedSearchParams?.sort, "relevance");

  const filters = parseFilters(resolvedSearchParams?.filters);

  const filterGroups = getFilterGroups(category) ?? [];

  const pageTitle = formatCategory(subcategory || category);

  const pageStateKey = [
    category,
    subcategory || "",
    sort,
    filters.join(","),
  ].join("|");

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#173f36]">
      <SiteHeader />

      <ProductsClient
        key={pageStateKey}
        filterGroups={filterGroups}
        category={category}
        subcategory={subcategory}
        pageTitle={pageTitle}
        initialSort={sort}
        initialFilters={filters}
      >
        <Suspense key={pageStateKey} fallback={<ProductGridSkeleton />}>
          <ProductGridServer
            category={category}
            searchParams={resolvedSearchParams}
            pageTitle={pageTitle}
          />
        </Suspense>
        <MobileBottomNav category={category} subcategory={subcategory} />
      </ProductsClient>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
