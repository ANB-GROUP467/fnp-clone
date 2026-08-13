"use client";

import { useState } from "react";
import ProductGallery from "./ProductGallery";
import ProductDetails from "./ProductDetails";
import ProductToast from "./ProductToast";

export default function ProductInteractive({ product, gallery }) {
  const [cartMessage, setCartMessage] = useState("");

  function showToast(message) {
    setCartMessage(message);
    window.setTimeout(() => setCartMessage(""), 2500);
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
    <>
      <div className="grid min-w-0 grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(350px,0.7fr)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1.45fr)_minmax(390px,0.75fr)] xl:gap-12">
        <ProductGallery
          product={product}
          gallery={gallery}
          onShare={shareProduct}
        />
        <ProductDetails
          product={product}
          onShare={shareProduct}
          showToast={showToast}
        />
      </div>

      <ProductToast message={cartMessage} />
    </>
  );
}
