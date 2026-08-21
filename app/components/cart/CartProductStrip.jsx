"use client";
import Link from "next/link";
import { FiGift, FiPlus } from "react-icons/fi";
import { createProductUrl } from "../../utils/productUrl";

function getProductImage(product) {
  const rawImage =
    product?.image ||
    product?.images?.[0] ||
    product?.imageUrl ||
    product?.thumbnail ||
    "";

  if (rawImage && typeof rawImage === "object") {
    return rawImage.src || rawImage.url || "";
  }

  return rawImage || "";
}

function formatPrice(amount, currency) {
  return `${currency} ${Number(amount || 0)}`;
}

function RecommendationCard({ product, onAdd, currency }) {
  const productUrl = createProductUrl(product);

  const image = getProductImage(product);

  return (
    <div className="w-[42vw] max-w-[170px] shrink-0">
      <div className="relative aspect-square overflow-hidden rounded-[18px] bg-[#E8D1AE]">
        <Link href={productUrl} className="block h-full w-full">
          {image ? (
            <img
              src={image}
              alt={product.name || "Product"}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[#E8D1AE]" />
          )}
        </Link>

        {product.customize ? (
          <Link
            href={productUrl}
            className="absolute bottom-2 right-2 rounded-full border border-[#173f36] bg-white px-3 py-1.5 text-[12px] font-medium text-[#173f36]"
          >
            Customize
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => onAdd(product)}
            aria-label={`Add ${product.name} to cart`}
            className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full border border-[#173f36] bg-white text-[#173f36] shadow-sm"
          >
            <FiPlus className="text-[22px]" />
          </button>
        )}
      </div>

      <Link href={productUrl} className="mt-2 block min-w-0">
        <h3 className="truncate text-[14px] font-medium text-[#17212F]">
          {product.name}
        </h3>

        <p className="mt-1 text-[16px] font-bold text-[#17212F]">
          {formatPrice(product.price, currency)}
        </p>
      </Link>
    </div>
  );
}

export default function CartProductStrip({
  title,
  products = [],
  onAdd,
  currency = "SAR",
  special = false,
}) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#E2E6E9] bg-white shadow-[0_2px_5px_rgba(15,23,42,0.05)]">
      <div className="px-4 pt-5 sm:px-6 sm:pt-6">
        <h2 className="text-[24px] font-bold leading-tight text-[#111827] sm:text-[28px]">
          {title}
        </h2>
      </div>

      {special && (
        <div className="relative mt-4 h-[2px] bg-[#A77A3C]/40">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2">
            <FiGift className="text-[28px] text-[#A77A3C]" />
          </div>
        </div>
      )}

      <div
        className={`flex gap-4 overflow-x-auto px-4 pb-6 sm:px-6 ${
          special ? "pt-6" : "pt-5"
        } [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        {products.map((product) => (
          <RecommendationCard
            key={product.id || product.slug || product.name}
            product={product}
            onAdd={onAdd}
            currency={currency}
          />
        ))}
      </div>
    </section>
  );
}
