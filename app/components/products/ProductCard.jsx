"use client";

import Link from "next/link";
import { FiChevronDown, FiHeart, FiPlus } from "react-icons/fi";
import { createProductUrl } from "../../utils/productUrl";
import { useShop } from "../../components/context/ShopContext";
import ProductImageSlider from "./ProductImageSlider";

export default function ProductCard({ product }) {
  const productUrl = createProductUrl(product);
  const { addToCart, requestWishlist } = useShop();

  function handleAddToCart(event) {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product);
  }

  function handleWishlist(event) {
    event.preventDefault();
    event.stopPropagation();
    requestWishlist(product);
  }

  return (
    <article className="slider-item group flex h-full min-w-0 flex-col max-sm:!basis-[38vw] max-sm:!max-w-[150px]">
      <div className="relative overflow-hidden rounded-[12px] bg-[#E8D1AE] sm:rounded-[20px]">
        <Link href={productUrl} className="block">
          <ProductImageSlider product={product} />
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-1.5 top-1.5 z-10 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-sm text-slate-700 opacity-0 shadow-sm transition hover:bg-[#16443f] hover:!text-white group-hover:opacity-100 max-md:opacity-100 sm:right-3 sm:top-3 sm:h-10 sm:w-10 sm:text-xl"
        >
          <FiHeart />
        </button>

        {product.customize ? (
          <Link
            href={productUrl}
            aria-label={`Customize ${product.name}`}
            className="absolute bottom-1.5 right-1.5 z-10 rounded-full border border-[#173f36] bg-white px-2 py-1 text-[10px] font-medium text-[#173f36] transition hover:bg-[#16443f] hover:!text-white sm:bottom-3 sm:right-3 sm:px-5 sm:py-2.5 sm:text-base"
          >
            Customize
          </Link>
        ) : product.options ? (
          <Link
            href={productUrl}
            aria-label={`View options for ${product.name}`}
            className="absolute bottom-1.5 right-1.5 z-10 flex h-7 items-center justify-center gap-1 rounded-full border border-[#173f36] bg-white px-2 text-[10px] font-medium text-[#173f36] shadow-sm transition hover:bg-[#16443f] hover:!text-white sm:bottom-3 sm:right-3 sm:h-12 sm:gap-2 sm:px-5 sm:text-base"
          >
            <span>
              {typeof product.options === "number"
                ? `${product.options} options`
                : "View options"}
            </span>

            <FiChevronDown
              className="shrink-0 text-sm sm:text-lg"
              aria-hidden="true"
            />
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="absolute bottom-1.5 right-1.5 z-10 grid h-7 w-7 place-items-center rounded-full border border-[#173f36] bg-white text-[#173f36] shadow-sm transition hover:scale-105 hover:bg-[#A77A3C] hover:!text-white sm:bottom-3 sm:right-3 sm:h-12 sm:w-12"
          >
            <FiPlus className="text-[18px] stroke-[2.5] sm:text-[29px]" />
          </button>
        )}
      </div>

      <Link href={productUrl} className="flex flex-1 flex-col">
        {product.delivery && (
          <p className="mt-1.5 text-[9px] font-bold tracking-[0.08em] text-[#62728c] sm:mt-3 sm:text-xs sm:tracking-[0.12em]">
            {product.delivery}
          </p>
        )}

        <h3 className="mt-1 line-clamp-2 min-h-[32px] text-[12px] font-medium leading-4 text-[#263D38] transition group-hover:text-[#A77A3C] sm:mt-2 sm:min-h-[52px] sm:text-[17px] sm:leading-6">
          {product.name}
        </h3>

        <p className="mt-auto pt-1 text-[13px] font-bold text-black sm:mt-2 sm:pt-0 sm:text-[18px]">
          SAR {product.price}
        </p>
      </Link>
    </article>
  );
}
