"use client";

import { useMemo, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiChevronRight,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShare2,
  FiShoppingCart,
} from "react-icons/fi";

import SiteHeader from "../../components/SitHeader";
import ResponsiveSlider from "../../components/ResponsiveSlider";

const ASSET = "https://static-assets-prod.fnp.qa/images/";

const fallbackProduct = {
  name: "Purple Roses & Chocolate Birthday Bouquet",
  price: 259,
  image:
    "products/d8f7668f-ebd2-7e85-1c18-46e0694f4dce.webp?tr=w-800,q-70,f-auto",
};

const fallbackGallery = [
  "products/d8f7668f-ebd2-7e85-1c18-46e0694f4dce.webp?tr=w-800,q-70,f-auto",
  "products/32f640c6-3d30-b5b8-7172-04923181b5f1.jpg?tr=w-800,q-70,f-auto",
  "products/8c62cab9-6ed1-c9c9-dfe2-04332124db5d.webp?tr=w-800,q-70,f-auto",
  "products/3bcec16d-a9a8-2f2d-0bbd-1ca192b5746f.jpg?tr=w-800,q-70,f-auto",
];

const addonTabs = [
  "Birthday",
  "Toppers",
  "Balloons",
  "Cakes",
  "Greeting Cards",
  "Flowers",
  "Incense Bar",
];

const addons = [
  {
    name: "Birthday Greeting Card",
    price: 12,
    image:
      "products/63e3ea38-9920-3b1e-bef5-98e68c561597.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Birthday Helium Balloon 18 inches",
    price: 12,
    image:
      "products/7fb0a04a-e3e7-2383-0df0-5909ca7913f9.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Party-Ready Confetti Popper",
    price: 15,
    image:
      "products/56acde18-8f23-5954-f201-88d730e0eca8.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Flowers Cupcakes",
    price: 25,
    image:
      "products/9b6d0f74-cb45-b7aa-a9aa-c08ce95bc240.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Happy Birthday Candle Letters",
    price: 15,
    image:
      "products/516a5f50-6ece-b40d-4c21-59b5a5c14a06.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Happy Birthday Topper",
    price: 10,
    image:
      "products/ba83b2f3-8a0c-591f-c08c-ac91f8d3b707.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Premium Red Rose",
    price: 18,
    image:
      "products/8fc4150f-4fc1-ab65-aab9-0f2da72d5835.jpg?tr=w-500,q-65,f-auto",
  },
  {
    name: "Celebration Chocolate Box",
    price: 29,
    image:
      "products/13e5944f-cc5c-0093-cc1c-fa907bececea.jpg?tr=w-500,q-65,f-auto",
  },
];

function getImageUrl(image) {
  if (!image) {
    return ASSET + fallbackProduct.image;
  }

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/")
  ) {
    return image;
  }

  return ASSET + image;
}

export default function ProductPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const product = useMemo(() => {
    const name = searchParams.get("name");
    const price = searchParams.get("price");
    const image = searchParams.get("image");

    return {
      slug: params.slug,
      name: name || fallbackProduct.name,
      price: Number(price) || fallbackProduct.price,
      image: image || fallbackProduct.image,
    };
  }, [params.slug, searchParams]);

  const gallery = useMemo(() => {
    const selectedImage = product.image;

    return [
      selectedImage,
      ...fallbackGallery.filter((item) => item !== selectedImage),
    ];
  }, [product.image]);

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favourite, setFavourite] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  function addProductToCart() {
    setCartMessage(`${quantity} × ${product.name} added to cart`);

    window.setTimeout(() => {
      setCartMessage("");
    }, 2500);
  }

  async function shareProduct() {
    const shareData = {
      title: product.name,
      text: product.name,
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    setCartMessage("Product link copied");
  }

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <SiteHeader />

      <main>
        <section className="mx-auto max-w-[1510px] px-4 py-6 sm:px-6 lg:py-10">
          {/* Breadcrumb */}
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#8290a8] sm:text-base">
            <Link href="/homepage" className="transition hover:text-[#718000]">
              Home
            </Link>

            <FiChevronRight />

            <Link href="#" className="transition hover:text-[#718000]">
              Gifts
            </Link>

            <FiChevronRight />

            <span className="line-clamp-1 text-[#444]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-[90px_minmax(0,1fr)] lg:grid-cols-[105px_minmax(0,1fr)_minmax(400px,0.95fr)] lg:gap-9">
            {/* Thumbnails */}
            <div className="order-2 flex gap-3 overflow-x-auto pb-2 md:order-1 md:block md:space-y-4 md:overflow-visible">
              {gallery.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setActiveImage(index)}
                  className={`shrink-0 overflow-hidden rounded-2xl border-2 bg-[#faeadb] ${
                    activeImage === index
                      ? "border-[#718000]"
                      : "border-[#d8e0e9] hover:border-[#9aa56c]"
                  }`}
                >
                  <img
                    src={getImageUrl(image)}
                    alt={`${product.name} view ${index + 1}`}
                    className="h-20 w-20 object-cover sm:h-24 sm:w-24 md:h-auto md:w-full"
                  />
                </button>
              ))}
            </div>

            {/* Main product image */}
            <div className="relative order-1 overflow-hidden rounded-[22px] bg-[#faeadb] md:order-2">
              <img
                src={getImageUrl(gallery[activeImage])}
                alt={product.name}
                className="aspect-square w-full object-cover transition duration-500 hover:scale-[1.02]"
              />

              <button
                type="button"
                onClick={shareProduct}
                aria-label="Share product"
                className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white text-xl text-[#61718b] shadow-md transition hover:scale-105 hover:text-[#718000]"
              >
                <FiShare2 />
              </button>
            </div>

            {/* Product information */}
            <div className="order-3 pt-1 lg:px-5">
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl font-bold leading-tight text-black sm:text-3xl lg:text-[38px]">
                  {product.name}
                </h1>

                <button
                  type="button"
                  onClick={shareProduct}
                  aria-label="Share product"
                  className="hidden shrink-0 text-3xl text-[#6b7d97] hover:text-[#718000] lg:block"
                >
                  <FiShare2 />
                </button>
              </div>

              <p className="mt-5 text-3xl text-black lg:text-[38px]">
                SAR {product.price}
              </p>

              <h2 className="mt-8 text-xl font-bold">Buy now Pay later</h2>

              <div className="mt-4 overflow-hidden rounded-[22px] border border-[#d9e0e8]">
                <button
                  type="button"
                  className="flex w-full items-center gap-4 border-b p-4 text-left hover:bg-slate-50 sm:p-6"
                >
                  <strong className="rounded-md bg-gradient-to-r from-yellow-200 to-pink-200 px-3 py-2 text-sm">
                    tamara
                  </strong>

                  <span className="text-sm sm:text-base">
                    Split your payment into easy installments. Interest-free!
                  </span>

                  <FiChevronRight className="ml-auto shrink-0 text-2xl" />
                </button>

                <button
                  type="button"
                  className="flex w-full items-center gap-4 p-4 text-left hover:bg-slate-50 sm:p-6"
                >
                  <strong className="rounded-md bg-emerald-300 px-3 py-2 text-sm">
                    tabby
                  </strong>

                  <span className="text-sm sm:text-base">
                    Pay in easy interest-free installments.
                  </span>

                  <FiChevronRight className="ml-auto shrink-0 text-2xl" />
                </button>
              </div>

              {/* Quantity */}
              <div className="mt-7 flex items-center justify-between rounded-2xl bg-[#f7f8fa] p-4">
                <span className="font-semibold">Quantity</span>

                <div className="flex items-center rounded-full border bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"
                  >
                    <FiMinus />
                  </button>

                  <span className="w-10 text-center font-bold">{quantity}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFavourite((current) => !current)}
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-full border text-2xl transition ${
                    favourite
                      ? "border-red-500 bg-red-50 text-red-500"
                      : "border-[#d8e0e9] hover:border-[#718000] hover:text-[#718000]"
                  }`}
                >
                  <FiHeart className={favourite ? "fill-current" : ""} />
                </button>

                <button
                  type="button"
                  onClick={addProductToCart}
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#d8e0e9] text-2xl hover:border-[#718000] hover:text-[#718000]"
                >
                  <FiShoppingCart />
                </button>

                <button
                  type="button"
                  onClick={addProductToCart}
                  className="min-w-0 flex-1 rounded-full bg-[#718000] px-5 py-4 text-lg font-bold text-white shadow-[0_5px_0_#4c5800] transition hover:-translate-y-0.5 hover:bg-[#5d6b00]"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="bg-[#fff8ef] px-4 py-9 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1790px]">
            <h2 className="text-2xl font-bold sm:text-3xl lg:text-[40px]">
              Make it extra special with
            </h2>

            <div className="mt-6 flex gap-6 overflow-x-auto border-b sm:gap-10">
              {addonTabs.map((item, index) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setActiveTab(index)}
                  className={`shrink-0 whitespace-nowrap border-b-4 px-2 pb-4 text-base sm:text-xl ${
                    activeTab === index
                      ? "border-[#667900] font-semibold text-[#667900]"
                      : "border-transparent text-[#43516a]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <ResponsiveSlider itemWidth={290} className="product-carousel mt-8">
              {addons.map((item) => (
                <article key={item.name} className="slider-item group">
                  <div className="relative overflow-hidden rounded-[20px] bg-[#f2dfc5]">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.name}
                      className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    <button
                      type="button"
                      className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full border bg-white text-3xl transition hover:bg-[#718000] hover:text-white"
                    >
                      <FiPlus />
                    </button>
                  </div>

                  <h3 className="mt-3 min-h-14 text-base font-medium sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-lg font-bold">SAR {item.price}</p>
                </article>
              ))}
            </ResponsiveSlider>
          </div>
        </section>
      </main>

      {cartMessage && (
        <div className="fixed bottom-24 left-1/2 z-[150] -translate-x-1/2 rounded-full bg-[#172033] px-6 py-3 text-sm text-white shadow-xl">
          {cartMessage}
        </div>
      )}

      <a
        href="https://wa.me/966115201376"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-16 w-16 place-items-center rounded-full bg-[#718000] text-3xl text-white shadow-xl transition hover:scale-110 hover:bg-[#5d6b00]"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
