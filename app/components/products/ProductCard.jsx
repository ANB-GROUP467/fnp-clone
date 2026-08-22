"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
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

  if (!rawImage) return null;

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
  const { quickAddToCart, requestWishlist, cart, updateQuantity, hydrated } =
    useShop();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const productId = getCartProductId(product);
  const cartItem = hydrated ? cart.find((item) => item.id === productId) : null;
  const cartQuantity = hydrated ? Number(cartItem?.quantity || 0) : 0;
  const showCartControls = mounted && hydrated && cartQuantity > 0;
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

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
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
    const image = getPrimaryProductImage(product);

    requestWishlist({
      ...product,
      image,
      imageUrl: image,
      thumbnail: image,
      images: image ? [image] : [],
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
        <p
          className="
            mt-1.5
            text-[9px]
            font-bold
            tracking-[0.08em]
            text-[#62728c]
            sm:mt-2.5
            sm:text-[11px]
          "
        >
          {product.delivery}
        </p>
      )}

      <h3
        className="
          mt-1
          line-clamp-2
          min-h-[32px]
          text-[12px]
          font-medium
          leading-4
          text-[#263D38]
          sm:mt-2
          sm:min-h-[44px]
          sm:text-[15px]
          sm:leading-[22px]
        "
      >
        {product.name}
      </h3>

      {product.badge && (
        <div className="mt-1.5">
          <span
            className={`
              inline-flex
              rounded-[4px]
              px-2
              py-[3px]
              text-[8px]
              font-semibold
              uppercase

              ${BADGE_STYLES[product.badge] || "bg-[#173f36] text-white"}

            `}
          >
            {product.badge}
          </span>
        </div>
      )}

      <p
        className="
          mt-2
          text-[13px]
          font-bold
          text-black
          sm:text-[17px]
        "
      >
        SAR {product.price}
      </p>
    </>
  );

  return (
    <article
      className="
        slider-item
        group
        flex
        h-full
        min-w-0
        flex-col
        max-sm:!basis-[38vw]
        max-sm:!max-w-[150px]
        lg:w-full
      "
    >
      <div
        className="
          relative
          aspect-square
          w-full
          overflow-hidden
          rounded-[12px]
          bg-[#E8D1AE]
          sm:rounded-[16px]
        "
      >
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
          className="
            absolute
            right-1.5
            top-1.5
            z-20
            grid
            h-7
            w-7
            place-items-center
            rounded-full
            bg-white/90
            text-slate-700
            shadow-sm
            transition
            hover:bg-[#16443f]
            hover:text-white
            sm:right-3
            sm:top-3
            sm:h-9
            sm:w-9
          "
        >
          <FiHeart />
        </button>

        {useQuickAddControls && (
          <>
            {/* MOBILE CART CONTROL */}

            <div className="md:hidden" suppressHydrationWarning>
              {showCartControls ? (
                <div
                  className="
                    absolute
                    bottom-1.5
                    left-1/2
                    z-20
                    flex
                    h-8
                    min-w-[92px]
                    -translate-x-1/2
                    items-center
                    justify-between
                    rounded-full
                    border
                    border-[#173f36]
                    bg-white
                    px-1
                    shadow-sm
                  "
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <button
                    type="button"
                    onClick={handleDecreaseQuantity}
                    className="
                      grid
                      h-7
                      w-7
                      place-items-center
                      rounded-full
                      text-[#173f36]
                    "
                  >
                    <FiMinus className="text-[17px]" />
                  </button>

                  <span
                    className="
                      min-w-[20px]
                      text-center
                      text-[15px]
                      font-semibold
                      text-black
                    "
                  >
                    {cartQuantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncreaseQuantity}
                    className="
                      grid
                      h-7
                      w-7
                      place-items-center
                      rounded-full
                      text-[#173f36]
                    "
                  >
                    <FiPlus className="text-[18px]" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  aria-label={`Add ${product.name} to cart`}
                  className="
                    absolute
                    bottom-1.5
                    right-1.5
                    z-20
                    grid
                    h-7
                    w-7
                    place-items-center
                    rounded-full
                    border
                    border-[#173f36]
                    bg-white
                    text-[#173f36]
                    shadow-sm
                    transition
                    hover:bg-[#A77A3C]
                    hover:text-white
                  "
                >
                  <FiPlus className="text-[18px]" />
                </button>
              )}
            </div>

            {/* DESKTOP CART CONTROL */}

            <div className="hidden md:block" suppressHydrationWarning>
              {showCartControls ? (
                <div
                  className="
                    absolute
                    bottom-3
                    right-3
                    z-20
                    flex
                    h-10
                    min-w-[120px]
                    items-center
                    justify-between
                    rounded-full
                    border
                    border-[#173f36]
                    bg-white
                    px-2
                    shadow-sm
                  "
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <button
                    type="button"
                    onClick={handleDecreaseQuantity}
                    className="
                      grid
                      h-8
                      w-8
                      place-items-center
                      text-[#173f36]
                    "
                  >
                    <FiMinus />
                  </button>

                  <span
                    className="
                      text-[16px]
                      font-semibold
                      text-black
                    "
                  >
                    {cartQuantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncreaseQuantity}
                    className="
                      grid
                      h-8
                      w-8
                      place-items-center
                      text-[#173f36]
                    "
                  >
                    <FiPlus />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  aria-label={`Add ${product.name} to cart`}
                  className="
                    absolute
                    bottom-3
                    right-3
                    z-20
                    grid
                    h-10
                    w-10
                    place-items-center
                    rounded-full
                    border
                    border-[#173f36]
                    bg-white
                    text-[#173f36]
                    shadow-sm
                    transition
                    hover:bg-[#A77A3C]
                    hover:text-white
                  "
                >
                  <FiPlus
                    className="
                      text-[24px]
                      stroke-[2.5]
                    "
                  />
                </button>
              )}
            </div>
          </>
        )}
      </div>
      {disableNavigation ? (
        <div
          className="
            flex
            min-w-0
            flex-1
            flex-col
          "
        >
          {productInformation}
        </div>
      ) : (
        <Link
          href={productUrl}
          className="
            flex
            min-w-0
            flex-1
            flex-col
          "
        >
          {productInformation}
        </Link>
      )}
    </article>
  );
}
