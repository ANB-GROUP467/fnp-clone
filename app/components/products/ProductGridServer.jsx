import Link from "next/link";
import ProductCard from "./ProductCard";
import { getProducts } from "../../lib/products";

function parseFilters(filters) {
  if (Array.isArray(filters)) {
    return filters.flatMap((value) => String(value).split(",")).filter(Boolean);
  }

  return filters ? String(filters).split(",").filter(Boolean) : [];
}

function getSingleValue(value, fallback = null) {
  if (Array.isArray(value)) {
    return value[0] || fallback;
  }

  return value || fallback;
}

export default async function ProductGridServer({
  category,
  searchParams,
  pageTitle = "All items",
}) {
  const productGridDelay = Number(process.env.PRODUCT_GRID_DELAY_MS ?? 1000);

  if (Number.isFinite(productGridDelay) && productGridDelay > 0) {
    await new Promise((resolve) => setTimeout(resolve, productGridDelay));
  }

  const activeFilters = parseFilters(searchParams?.filters);
  const subcategory = getSingleValue(searchParams?.subcategory, null);
  const sort = getSingleValue(searchParams?.sort, "relevance");

  const { products } = await getProducts({
    category,
    subcategory,
    sort,
    filters: activeFilters,
  });

  const hasFilters = activeFilters.length > 0;

  const clearHref = subcategory
    ? `/products/${category}?subcategory=${encodeURIComponent(subcategory)}`
    : `/products/${category}`;

  return (
    <>
      {products.length > 0 && (
        <div className="order-1 flex min-w-0 items-center justify-between gap-3 lg:order-none lg:mt-2">
          <h1 className="min-w-0 text-[20px] font-bold leading-tight text-[#101828] sm:text-2xl lg:text-3xl">
            <span className="lg:hidden">{pageTitle}</span>

            <span className="hidden lg:inline">All items</span>

            <span className="ml-1.5 whitespace-nowrap text-[15px] font-normal text-[#667085] sm:text-base lg:ml-2 lg:text-xl">
              • {products.length} items
            </span>
          </h1>

          {hasFilters && (
            <Link
              href={clearHref}
              className="shrink-0 rounded-full border border-[#D7DFE8] px-3 py-2 text-xs font-semibold text-[#A77A3C] sm:px-5 sm:text-sm"
            >
              Clear filters
            </Link>
          )}
        </div>
      )}

      {products.length > 0 ? (
        <div className="order-3 mt-4 grid w-full grid-cols-2 justify-items-center gap-x-2.5 gap-y-5 sm:mt-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 lg:order-none lg:mt-6 lg:grid-cols-3 lg:justify-items-stretch lg:gap-x-5 lg:gap-y-8 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-9 2xl:gap-x-7 [&>*]:w-full [&>*]:min-w-0">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="order-3 mt-5 rounded-[24px] bg-slate-50 px-5 py-14 text-center sm:mt-6 sm:py-16 lg:order-none lg:mt-10">
          <div className="text-5xl sm:text-6xl">🎁</div>

          <h2 className="mt-5 text-xl font-bold text-[#173f36] sm:text-2xl">
            No products found
          </h2>

          <p className="mt-2 text-sm text-[#62728c] sm:text-base">
            Try removing some filters.
          </p>

          {hasFilters && (
            <Link
              href={clearHref}
              className="mt-6 inline-block rounded-full bg-[#16443f] px-7 py-3 font-semibold !text-white"
            >
              Clear all filters
            </Link>
          )}
        </div>
      )}
    </>
  );
}
