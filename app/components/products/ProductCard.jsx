"use client";
import Link from "next/link";
import { FiChevronDown, FiHeart, FiMinus, FiPlus } from "react-icons/fi";
import { createProductUrl } from "../../utils/productUrl";
import {
  useShop,
  getCartProductId,
} from "../../components/context/ShopContext";
import { ASSET } from "../../data/asset";
import ProductImageSlider from "./ProductImageSlider";

const BADGE_STYLES = {
  Bestseller: "bg-[#173f36] text-white",
  "New Arrival": "bg-[#A77A3C] text-white",
  "Limited Edition": "bg-black text-white",
};

function getPrimaryProductImage(product) {
  const rawImage =
    product?.image ||
    (Array.isArray(product?.images) ? product.images[0] : null) ||
    product?.imageUrl ||
    product?.thumbnail ||
    null;

  if (!rawImage) {
    return null;
  }

  const imagePath =
    typeof rawImage === "object" ? rawImage.src || rawImage.url : rawImage;

  if (!imagePath || typeof imagePath !== "string") {
    return null;
  }

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:")
  ) {
    return imagePath;
  }

  return ASSET
    ? `${ASSET}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`
    : imagePath;
}

export default function ProductCard({ product, disableNavigation = false }) {
  const productUrl = createProductUrl(product);
  const {
    addToCart,
    quickAddToCart,
    requestWishlist,
    cart,
    updateQuantity,
    hydrated,
  } = useShop();

  const productId = getCartProductId(product);

  /*
   * HYDRATION SAFE:
   *
   * Server render and the browser's first render must both
   * show the same cart state. The persisted cart is only
   * reflected after ShopContext has finished hydrating.
   */
  const cartItem = hydrated ? cart.find((item) => item.id === productId) : null;

  const cartQuantity = hydrated ? Number(cartItem?.quantity || 0) : 0;
  const useQuickAddControls =
    disableNavigation || (!product.customize && !product.options);

  const createCartProduct = () => {
    const primaryImage = getPrimaryProductImage(product);
    return {
      ...product,
      image: primaryImage,
      imageUrl: primaryImage,
      thumbnail: primaryImage,
      images: primaryImage ? [primaryImage] : [],
    };
  };

  const handleDesktopAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    /*
     * Desktop intentionally uses addToCart(),
     * which opens the desktop cart drawer.
     */
    addToCart(createCartProduct());
  };

  const handleMobileAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    /*
     * MOBILE MUST NOT use addToCart().
     *
     * addToCart() in ShopContext always opens the old cart drawer.
     * quickAddToCart() only updates cart state, so the + button
     * immediately changes to the − quantity + control.
     */
    quickAddToCart(createCartProduct());
  };

  const handleIncreaseQuantity = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (cartQuantity <= 0) {
      quickAddToCart(createCartProduct());

      return;
    }

    updateQuantity(productId, cartQuantity + 1);
  };

  const handleDecreaseQuantity = (event) => {
    event.preventDefault();
    event.stopPropagation();

    updateQuantity(productId, cartQuantity - 1);
  };

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const primaryImage = getPrimaryProductImage(product);
    requestWishlist({
      ...product,
      image: primaryImage,
      imageUrl: primaryImage,
      thumbnail: primaryImage,
      images: primaryImage ? [primaryImage] : [],
    });
  };

  const preventNavigation = (event) => {
    if (!disableNavigation) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
  };

  const productInformation = (
    <>
      {product.delivery && (
        <p className="mt-1.5 text-[9px] font-bold tracking-[0.08em] text-[#62728c] sm:mt-2.5 sm:text-[11px] sm:tracking-[0.1em]">
          {product.delivery}
        </p>
      )}

      <h3 className="mt-1 line-clamp-2 min-h-[32px] text-[12px] font-medium leading-4 text-[#263D38] transition-colors group-hover:text-[#A77A3C] sm:mt-2 sm:min-h-[44px] sm:text-[15px] sm:leading-[22px] lg:text-[16px]">
        {product.name}
      </h3>

      {product.badge && (
        <div className="mt-1.5">
          <span
            className={`inline-flex w-fit rounded-[4px] px-2 py-[3px] text-[8px] font-semibold uppercase tracking-[0.03em] sm:text-[9px] ${
              BADGE_STYLES[product.badge] || "bg-[#173f36] text-white"
            }`}
          >
            {product.badge}
          </span>
        </div>
      )}

      <p
        className={`text-[13px] font-bold text-black sm:text-[17px] ${
          product.badge ? "mt-1.5" : "mt-auto pt-1 sm:mt-2 sm:pt-0"
        }`}
      >
        SAR {product.price}
      </p>
    </>
  );

  return (
    <article className="slider-item group flex h-full min-w-0 flex-col max-sm:!basis-[38vw] max-sm:!max-w-[150px] lg:w-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#E8D1AE] sm:rounded-[16px] lg:rounded-[18px]">
        {disableNavigation ? (
          <div className="block h-full w-full" onClick={preventNavigation}>
            <ProductImageSlider product={product} />
          </div>
        ) : (
          <Link href={productUrl} className="block h-full w-full">
            <ProductImageSlider product={product} />
          </Link>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-1.5 top-1.5 z-10 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-sm text-slate-700 opacity-100 shadow-sm transition-all duration-200 hover:bg-[#16443f] hover:text-white md:opacity-0 md:group-hover:opacity-100 sm:right-3 sm:top-3 sm:h-9 sm:w-9 sm:text-lg"
        >
          <FiHeart />
        </button>
        {!disableNavigation && product.customize ? (
          <Link
            href={productUrl}
            aria-label={`Customize ${product.name}`}
            className="absolute bottom-1.5 right-1.5 z-10 rounded-full border border-[#173f36] bg-white px-2 py-1 text-[10px] font-medium text-[#173f36] transition-all duration-200 hover:bg-[#16443f] hover:text-white sm:bottom-3 sm:right-3 sm:px-4 sm:py-2 sm:text-sm"
          >
            Customize
          </Link>
        ) : !disableNavigation && product.options ? (
          <Link
            href={productUrl}
            aria-label={`View options for ${product.name}`}
            className="absolute bottom-1.5 right-1.5 z-10 flex h-7 items-center justify-center gap-1 rounded-full border border-[#173f36] bg-white px-2 text-[10px] font-medium text-[#173f36] shadow-sm transition-all duration-200 hover:bg-[#16443f] hover:text-white sm:bottom-3 sm:right-3 sm:h-10 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <span>
              {typeof product.options === "number"
                ? `${product.options} options`
                : "View options"}
            </span>

            <FiChevronDown
              className="shrink-0 text-sm sm:text-base"
              aria-hidden="true"
            />
          </Link>
        ) : useQuickAddControls ? (
          <>
            <div className="md:hidden">
              {cartQuantity > 0 ? (
                <div
                  className="absolute bottom-1.5 left-1/2 z-10 flex h-8 min-w-[92px] -translate-x-1/2 items-center justify-between rounded-full border border-[#173f36] bg-white px-1 shadow-sm"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                >
                  <button
                    type="button"
                    onClick={handleDecreaseQuantity}
                    aria-label={`Decrease ${product.name} quantity`}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#173f36]"
                  >
                    <FiMinus className="text-[17px] stroke-[2.2]" />
                  </button>
                  <span
                    className="min-w-[22px] select-none text-center text-[15px] font-medium leading-none text-black"
                    aria-live="polite"
                  >
                    {cartQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={handleIncreaseQuantity}
                    aria-label={`Increase ${product.name} quantity`}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#173f36]"
                  >
                    <FiPlus className="text-[18px] stroke-[2.2]" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleMobileAddToCart}
                  aria-label={`Add ${product.name} to cart`}
                  className="absolute bottom-1.5 right-1.5 z-10 grid h-7 w-7 place-items-center rounded-full border border-[#173f36] bg-white text-[#173f36] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#A77A3C] hover:text-white"
                >
                  <FiPlus className="text-[18px] stroke-[2.5]" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={handleDesktopAddToCart}
              aria-label={`Add ${product.name} to cart`}
              className="absolute bottom-3 right-3 z-10 hidden h-10 w-10 place-items-center rounded-full border border-[#173f36] bg-white text-[#173f36] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#A77A3C] hover:text-white md:grid"
            >
              <FiPlus className="text-[24px] stroke-[2.5]" />
            </button>
          </>
        ) : null}
      </div>

      {disableNavigation ? (
        <div
          className="flex min-w-0 flex-1 flex-col"
          onClick={preventNavigation}
        >
          {productInformation}
        </div>
      ) : (
        <Link href={productUrl} className="flex min-w-0 flex-1 flex-col">
          {productInformation}
        </Link>
      )}
    </article>
  );
}
