"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

export const ASSET_URL = "https://static-assets-prod.fnp.qa/images/";

function normalizeImage(image) {
  if (!image) return null;

  const slide =
    typeof image === "object"
      ? image
      : {
          src: image,
          scale: 1,
          position: "center",
        };

  let imageSource = slide.src || slide.url || slide.image;

  if (!imageSource) return null;

  // Next.js locally imported image
  if (
    typeof imageSource === "object" &&
    imageSource.src &&
    imageSource.width &&
    imageSource.height
  ) {
    return {
      src: imageSource,
      scale: slide.scale ?? 1,
      position: slide.position || "center",
    };
  }

  if (typeof imageSource !== "string") return null;

  imageSource = imageSource.trim();

  if (!imageSource) return null;

  if (imageSource.startsWith("//")) {
    imageSource = `https:${imageSource}`;
  } else if (
    !imageSource.startsWith("http://") &&
    !imageSource.startsWith("https://") &&
    !imageSource.startsWith("data:") &&
    !imageSource.startsWith("blob:")
  ) {
    imageSource = new URL(
      imageSource.replace(/^\/+/, ""),
      ASSET_URL,
    ).toString();
  }

  return {
    src: imageSource,
    scale: slide.scale ?? 1,
    position: slide.position || "center",
  };
}

export default function ProductImageSlider({ product }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides = useMemo(() => {
    let availableImages = [];

    // Use actual multiple product images when available
    if (Array.isArray(product?.images) && product.images.length > 1) {
      availableImages = product.images;
    } else if (product?.image) {
      // Automatically create three views from a single product image
      availableImages = [
        {
          src: product.image,
          scale: 1,
          position: "center",
        },
        {
          src: product.image,
          scale: 1.1,
          position: "center",
        },
        {
          src: product.image,
          scale: 1.18,
          position: "center top",
        },
      ];
    }

    const validSlides = availableImages.map(normalizeImage).filter(Boolean);

    return validSlides.length > 0
      ? validSlides
      : [
          {
            src: "/images/product-placeholder.png",
            scale: 1,
            position: "center",
          },
        ];
  }, [product?.images, product?.image]);

  useEffect(() => {
    if (!isHovered || slides.length <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => {
        return (currentIndex + 1) % slides.length;
      });
    }, 900);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isHovered, slides.length]);

  function handleMouseEnter() {
    setIsHovered(true);

    if (slides.length > 1) {
      setActiveIndex(1);
    }
  }

  function handleMouseLeave() {
    setIsHovered(false);
    setActiveIndex(0);
  }

  return (
    <div
      className="relative aspect-square w-full overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {slides.map((slide, index) => (
        <Image
          key={`${product?.id || product?.name || "product"}-${index}`}
          src={slide.src}
          alt={
            index === 0
              ? product?.name || "Product"
              : `${product?.name || "Product"} view ${index + 1}`
          }
          fill
          unoptimized
          priority={index === 0}
          sizes="
            (max-width: 640px) 150px,
            (max-width: 1024px) 25vw,
            20vw
          "
          style={{
            objectPosition: slide.position,
            transform: `scale(${slide.scale})`,
          }}
          className={`
            object-cover
            transition-all
            duration-500
            ease-in-out

            ${
              activeIndex === index
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }
          `}
        />
      ))}

      {slides.length > 1 && (
        <div
          aria-hidden="true"
          className="
            absolute
            bottom-2
            left-2
            z-10
            flex
            items-center
            gap-1
            rounded-full
            bg-black/25
            px-1.5
            py-1
            backdrop-blur-sm
          "
        >
          {slides.map((_, index) => (
            <span
              key={index}
              className={`
                block
                h-1.5
                rounded-full
                transition-all
                duration-300

                ${activeIndex === index ? "w-3 bg-white" : "w-1.5 bg-white/60"}
              `}
            />
          ))}
        </div>
      )}
    </div>
  );
}
