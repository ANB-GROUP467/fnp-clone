"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import {
  FiChevronDown,
  FiChevronRight,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShare2,
  FiShoppingCart,
} from "react-icons/fi";

import SiteHeader from "../../components/header/SitHeader";
import Footer from "../../components/footer";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import WhatsAppButton from "../../components/sections/WhatsAppButton";
import { useShop } from "../../components/context/ShopContext";
import { catalogProducts, ASSET_URL } from "../../data/catalog";
import { getProductIdFromSlug, createProductUrl } from "../../utils/productUrl";
import ProductCard from "../../components/products/ProductCard";

const paymentOptions = [
  {
    key: "tamara",
    logo: ASSET_URL + "utility/b37e5bc7-d2e9-4688-af46-206981296b56.avif",
    label: "Split your payment into easy installments. Interest-free!",
  },
  {
    key: "tabby",
    logo: ASSET_URL + "utility/929c88f1-58d2-4475-b125-3b1520a394df.avif",
    label: "Pay in easy interest-free installments.",
  },
];

const trustBadges = [
  {
    icon: ASSET_URL + "utility/94b27946-17b3-4a6a-8e92-273643bd132e.svg",
    label: "Fresh Flowers & Cakes",
  },
  {
    icon: ASSET_URL + "utility/c8c7ee2d-578f-4410-b8b7-25bf3fca9760.svg",
    label: "On Time Delivery",
  },
  {
    icon: ASSET_URL + "utility/8f8913f2-3bed-413a-b86d-8444ac1e641d.svg",
    label: "1M+ Happy Customers",
  },
];

const productInformation = [
  {
    title: "Product Details",
    content:
      "A thoughtfully arranged floral gift designed to make the celebration extra special.",
  },
  {
    title: "Delivery Information",
    content:
      "Delivery timing and availability are confirmed during checkout according to the selected location.",
  },
  {
    title: "Care Instructions",
    content:
      "Keep the arrangement in a cool place and follow the care instructions supplied with the product.",
  },
];

function getImageUrl(image) {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/")
  ) {
    return image;
  }

  return ASSET_URL + image;
}

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="w-full border-b border-[#D9C7A3]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
        aria-expanded={isOpen}
        aria-controls={`accordion-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <span className="text-sm font-semibold text-[#1B3F3A] sm:text-base">
          {item.title}
        </span>

        <FiChevronDown
          className={`shrink-0 text-[#A67C3D] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={`accordion-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-sm leading-6 text-[#6B5B45]">
            {item.content}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { cart, addToCart, updateQuantity, removeFromCart, openDrawer } =
    useShop();

  // The current product comes straight from the catalog, matched by the
  // numeric id embedded at the end of the URL's slug segment
  // (/products/some-name-33 -> 33). Falls back to the first catalog
  // product if nothing matches.
  const product = useMemo(() => {
    const idFromUrl = getProductIdFromSlug(params.slug);
    return (
      catalogProducts.find((item) => item.id === idFromUrl) ||
      catalogProducts[0]
    );
  }, [params.slug]);

  // Build a small gallery from other catalog images in the same
  // subcategory (falling back to the same category), since each catalog
  // entry only has a single `image` field.
  const gallery = useMemo(() => {
    const sameSubcategory = catalogProducts
      .filter(
        (item) =>
          item.id !== product.id && item.subcategory === product.subcategory,
      )
      .map((item) => item.image);

    const sameCategory = catalogProducts
      .filter(
        (item) =>
          item.id !== product.id &&
          item.category === product.category &&
          item.subcategory !== product.subcategory,
      )
      .map((item) => item.image);

    const images = [product.image, ...sameSubcategory, ...sameCategory];

    return [...new Set(images)].slice(0, 4);
  }, [product]);

  const suggestedProducts = useMemo(() => {
    const sameSubcategory = catalogProducts.filter(
      (item) =>
        item.id !== product.id && item.subcategory === product.subcategory,
    );

    const sameCategory = catalogProducts.filter(
      (item) =>
        item.id !== product.id &&
        item.category === product.category &&
        item.subcategory !== product.subcategory,
    );

    return [...sameSubcategory, ...sameCategory].slice(0, 8);
  }, [product]);

  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [cartMessage, setCartMessage] = useState("");

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  function showToast(message) {
    setCartMessage(message);
    window.setTimeout(() => setCartMessage(""), 2500);
  }

  function addProductToCart({ openCart = true } = {}) {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: getImageUrl(product.image),
      quantity: 1,
    });

    showToast(`${product.name} added to cart`);

    if (openCart) {
      openDrawer?.("cart");
    }
  }

  function incrementQuantity() {
    if (quantity === 0) {
      addProductToCart({ openCart: false });
      return;
    }

    updateQuantity(product.id, quantity + 1);
  }

  function decrementQuantity() {
    if (quantity <= 1) {
      removeFromCart(product.id);
      return;
    }

    updateQuantity(product.id, quantity - 1);
  }

  function buyNow() {
    if (quantity === 0) {
      addProductToCart({ openCart: false });
    }

    openDrawer?.("cart");
  }

  function goToLoginForFavourites() {
    router.push(
      `/login?redirect=${encodeURIComponent(createProductUrl(product))}`,
    );
  }

  async function shareProduct() {
    const shareData = {
      title: product.name,
      text: product.name,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      showToast("Product link copied");
    } catch (error) {
      if (error?.name !== "AbortError") {
        showToast("Unable to share this product");
      }
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-slate-900">
      <SiteHeader />

      <main id="main-content">
        <section className="mx-auto w-full max-w-[1600px] px-3 pb-10 sm:px-5 md:px-6 lg:px-8 xl:px-10">
          {/* Breadcrumb */}
          <nav className="flex min-w-0 items-center gap-1 overflow-hidden py-4 text-xs text-slate-400 sm:py-5 sm:text-sm lg:py-6">
            <Link href="/" className="shrink-0 transition hover:text-[#718000]">
              Home
            </Link>
            <FiChevronRight className="shrink-0" />
            <Link
              href={`/products/all?category=${product.category}`}
              className="shrink-0 capitalize transition hover:text-[#718000]"
            >
              {product.category}
            </Link>
            <FiChevronRight className="shrink-0" />
            <span className="truncate text-[#444444]">{product.name}</span>
          </nav>

          <div className="grid min-w-0 grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(350px,0.7fr)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1.45fr)_minmax(390px,0.75fr)] xl:gap-12">
            {/* Gallery */}
            <div
              className="min-w-0 lg:sticky lg:top-[136px] lg:self-start"
              dir="ltr"
            >
              <div className="flex min-w-0 flex-col gap-3 sm:gap-4 md:flex-row">
                {/* Thumbnails: horizontal on mobile, vertical from tablet */}
                <div className="order-2 flex w-full gap-2 overflow-x-auto pb-1 md:order-1 md:max-h-[min(72vw,680px)] md:w-[76px] md:shrink-0 md:flex-col md:gap-3 md:overflow-x-hidden md:overflow-y-auto md:pr-1 lg:w-[84px] xl:w-[92px]">
                  {gallery.map((image, index) => (
                    <button
                      type="button"
                      key={`${image}-${index}`}
                      onClick={() => setActiveImage(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={activeImage === index}
                      className={`relative aspect-square w-[68px] shrink-0 overflow-hidden rounded-xl border-2 bg-[#F5F5F0] transition-all sm:w-[76px] md:w-full ${
                        activeImage === index
                          ? "border-[#718000]"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      <img
                        src={getImageUrl(image)}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        className="absolute inset-0 h-full w-full object-cover"
                        draggable={false}
                      />
                    </button>
                  ))}
                </div>

                {/* Main image */}
                <div className="relative order-1 aspect-square min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#F5F5F0] md:order-2">
                  <img
                    src={getImageUrl(gallery[activeImage] || product.image)}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-contain"
                    draggable={false}
                  />

                  <button
                    type="button"
                    onClick={shareProduct}
                    aria-label="Share product"
                    className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-[#718000] sm:hidden"
                  >
                    <FiShare2 size={18} />
                  </button>
                </div>
              </div>

              <p className="mt-2 break-all text-xs italic text-slate-500 md:pl-[92px] lg:pl-[100px] xl:pl-[108px]">
                {product.type}
                {product.delivery ? ` · Delivery ${product.delivery}` : ""}
              </p>
            </div>

            {/* Product details */}
            <div className="min-w-0 w-full lg:pt-1">
              <div className="flex flex-col gap-5 sm:gap-6">
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h1 className="min-w-0 flex-1 break-words text-xl font-semibold leading-tight tracking-[-0.2px] text-slate-950 sm:text-2xl lg:text-[1.65rem]">
                      {product.name}
                    </h1>

                    <button
                      type="button"
                      onClick={shareProduct}
                      aria-label="Share product"
                      className="mt-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-50 hover:text-[#718000] sm:inline-flex"
                    >
                      <FiShare2 size={20} />
                    </button>
                  </div>

                  <p className="mt-3 text-xl font-medium leading-none text-slate-950 sm:text-2xl">
                    SAR {product.price}
                  </p>
                </div>

                {/* Buy now pay later */}
                <div className="w-full min-w-0">
                  <h2 className="mb-2 text-sm font-semibold text-slate-900 sm:text-base">
                    Buy now Pay later
                  </h2>

                  <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
                    {paymentOptions.map((option) => (
                      <button
                        type="button"
                        key={option.key}
                        aria-label={`View ${option.key} payment option details`}
                        className="flex w-full min-w-0 cursor-pointer items-center gap-2 px-2 py-1 text-left transition-colors hover:bg-slate-50 sm:gap-3 sm:px-3"
                      >
                        <span className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                          <img
                            src={option.logo}
                            alt={option.key}
                            className="absolute inset-0 h-full w-full object-contain px-1.5 sm:px-2"
                          />
                        </span>

                        <span className="min-w-0 flex-1 text-xs font-medium leading-5 text-slate-900 sm:text-sm">
                          {option.label}
                        </span>

                        <FiChevronRight
                          size={20}
                          className="shrink-0 text-slate-700"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trust badges */}
                <div className="grid w-full grid-cols-3 gap-1 rounded-2xl bg-[linear-gradient(101.25deg,#FEF7E7_1.13%,#FFF9F9_126.31%)] px-2 py-4 sm:gap-3 sm:px-3">
                  {trustBadges.map((badge) => (
                    <div
                      key={badge.label}
                      className="flex min-w-0 flex-col items-center gap-2 text-center"
                    >
                      <div className="h-10 w-10 shrink-0 rounded-full border border-[#E7F2FE] bg-white p-2 sm:h-12 sm:w-12">
                        <img
                          src={badge.icon}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <p className="break-words text-[10px] font-medium leading-4 text-slate-900 xs:text-xs sm:text-sm sm:leading-5">
                        {badge.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Accordions */}
                <div className="w-full border-t border-slate-200">
                  {productInformation.map((item, index) => (
                    <AccordionItem
                      key={item.title}
                      item={item}
                      isOpen={openAccordion === index}
                      onToggle={() =>
                        setOpenAccordion((current) =>
                          current === index ? null : index,
                        )
                      }
                    />
                  ))}
                </div>

                {/* Purchase protection */}
                <div className="flex w-full items-center gap-3 py-1 sm:gap-4">
                  <p className="min-w-0 flex-1 text-sm leading-6 text-[#0F172B] sm:text-base">
                    <span className="font-semibold">
                      FNP Purchase Protection:
                    </span>
                    <br />
                    We&apos;ve got your back if something goes wrong with an
                    eligible purchase.
                  </p>

                  <div className="shrink-0 text-[#22c55e]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56Z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Responsive action bar */}
              <div className="sticky bottom-0 z-30 -mx-3 mt-5 border-t border-slate-100 bg-white/95 px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-t-0 lg:bg-white lg:px-0 lg:pb-0 lg:pt-5 lg:backdrop-blur-none">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={goToLoginForFavourites}
                    aria-label="Login to save to favorites"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-[#718000] hover:text-[#718000] active:scale-95"
                  >
                    <FiHeart size={21} />
                  </button>

                  {quantity === 0 ? (
                    <button
                      type="button"
                      onClick={() => addProductToCart()}
                      aria-label="Add to cart"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-[#718000] hover:text-[#718000] active:scale-95"
                    >
                      <FiShoppingCart size={20} />
                    </button>
                  ) : (
                    <div
                      dir="ltr"
                      className="flex h-12 shrink-0 items-center rounded-full border border-slate-900 bg-white px-1 sm:px-2"
                    >
                      <button
                        type="button"
                        onClick={decrementQuantity}
                        aria-label="Decrease quantity"
                        className="inline-flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-slate-100 sm:w-10"
                      >
                        <FiMinus size={17} />
                      </button>

                      <span className="min-w-6 text-center text-sm font-medium text-slate-900 sm:text-base">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={incrementQuantity}
                        aria-label="Increase quantity"
                        className="inline-flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-slate-100 sm:w-10"
                      >
                        <FiPlus size={17} />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={buyNow}
                    className="h-12 min-w-0 flex-1 rounded-full bg-[#718000] px-4 text-sm font-semibold text-white transition hover:bg-[#5f6d00] active:scale-[0.99] sm:px-6 sm:text-base"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Suggested products, pulled from the catalog */}
        {suggestedProducts.length > 0 && (
          <section className="bg-[#fff8ef] px-3 py-8 sm:px-5 sm:py-10 md:px-6 lg:px-8 xl:px-10">
            <div className="mx-auto w-full max-w-[1790px]">
              <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl xl:text-[2.5rem]">
                Make it extra special with
              </h2>

              <ResponsiveSlider
                itemWidth={260}
                className="product-carousel mt-6 sm:mt-8"
              >
                {suggestedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </ResponsiveSlider>
            </div>
          </section>
        )}
      </main>

      {cartMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-[150] w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full bg-[#172033] px-5 py-3 text-center text-sm text-white shadow-xl"
        >
          {cartMessage}
        </div>
      )}

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
