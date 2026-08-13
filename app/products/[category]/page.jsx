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

export async function generateMetadata({ params, searchParams }) {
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

  const pageTitle = formatCategory(subcategory || category);

  const seoTitle =
    category === "all" && !subcategory
      ? "Shop Gifts, Flowers & Cakes"
      : pageTitle;

  const description =
    category === "all" && !subcategory
      ? "Shop beautiful flowers, delicious cakes, chocolates, gift sets, personalised gifts and more at Touch of Kindness."
      : `Shop ${pageTitle} at Touch of Kindness. Discover thoughtful gifts and beautiful selections for birthdays, celebrations and special moments.`;

  const canonical = subcategory
    ? `/products/${encodeURIComponent(category)}?subcategory=${encodeURIComponent(
        subcategory,
      )}`
    : `/products/${encodeURIComponent(category)}`;

  return {
    title: `${seoTitle} | Touch of Kindness`,

    description,

    keywords: [
      "Touch of Kindness",
      pageTitle,
      `${pageTitle} Saudi Arabia`,
      `${pageTitle} Riyadh`,
      "online gifts",
      "flowers",
      "cakes",
      "gift delivery",
      "personalised gifts",
      "Saudi Arabia gifts",
    ],

    openGraph: {
      title: `${seoTitle} | Touch of Kindness`,
      description,
      type: "website",
      siteName: "Touch of Kindness",
      images: [
        {
          url: "/logo.png.jpeg",
          alt: "Touch of Kindness",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${seoTitle} | Touch of Kindness`,
      description,
      images: ["/logo.png.jpeg"],
    },

    alternates: {
      canonical,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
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
