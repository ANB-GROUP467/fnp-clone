"use client";

import { useState } from "react";
import { FiShare2 } from "react-icons/fi";
import { getImageUrl } from "./productSelectors";

export default function ProductGallery({ product, gallery, onShare }) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="min-w-0 lg:sticky lg:top-[136px] lg:self-start" dir="ltr">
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
            onClick={onShare}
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
  );
}
