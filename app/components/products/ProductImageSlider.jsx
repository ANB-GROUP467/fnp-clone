"use client";

import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ASSET_URL } from "../../constants/constants";

function getProductImages(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.slice(0, 3);
  }
  return [product.image];
}

export default function ProductImageSlider({ product }) {
  const images = useMemo(() => getProductImages(product), [product]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const hasMultiple = images.length > 1;

  function goTo(index, event) {
    event?.preventDefault();
    event?.stopPropagation();
    setActiveIndex((index + images.length) % images.length);
  }

  function handlePrev(event) {
    goTo(activeIndex - 1, event);
  }

  function handleNext(event) {
    goTo(activeIndex + 1, event);
  }

  function handleTouchStart(event) {
    setTouchStartX(event.touches[0].clientX);
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    }
    setTouchStartX(null);
  }

  return (
    <div
      className="relative overflow-hidden"
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
    >
      <img
        src={ASSET_URL + images[activeIndex]}
        alt={product.name}
        loading="lazy"
        className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.03]"
      />

      {hasMultiple && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={handlePrev}
            className="absolute left-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-lg text-[#173f36] opacity-0 shadow transition hover:bg-white group-hover:opacity-100"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Next image"
            onClick={handleNext}
            className="absolute right-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-lg text-[#173f36] opacity-0 shadow transition hover:bg-white group-hover:opacity-100"
          >
            <FiChevronRight />
          </button>
        </>
      )}
    </div>
  );
}
