"use client";
import { useMemo } from "react";
import ProductCard from "../products/ProductCard";
import ResponsiveSlider from "../ResponsiveSlider";
import { catalogProducts } from "../../data/catalog";

export default function EmptyCartBestSelling() {
  const bestSellingProducts = useMemo(() => {
    if (!Array.isArray(catalogProducts)) {
      return [];
    }

    return catalogProducts
      .filter((product) => {
        if (!product) {
          return false;
        }

        const badge = String(product.badge ?? "")
          .toLowerCase()
          .trim();

        return (
          badge === "bestseller" ||
          badge === "best seller" ||
          product.isBestSeller === true ||
          product.bestSeller === true ||
          product.bestseller === true
        );
      })
      .slice(0, 10);
  }, []);

  if (!bestSellingProducts.length) {
    return null;
  }

  return (
    <section
      className="
        w-full
        overflow-hidden
      "
    >
      <div
        className="
          flex
          items-center
          justify-center
          gap-4
          px-5
        "
      >
        <span
          className="
            h-px
            flex-1
            bg-[#D9DDE5]
          "
        />

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <span
            className="
              h-3
              w-3
              rotate-45
              bg-[#D9DDE5]
            "
          />

          <h2
            className="
              text-center
              text-[18px]
              font-bold
              tracking-[0.18em]
              text-[#657896]
            "
          >
            BESTSELLING
            <br />
            GIFTS
          </h2>
          <span
            className="
              h-3
              w-3
              rotate-45
              bg-[#D9DDE5]
            "
          />
        </div>
        <span
          className="
            h-px
            flex-1
            bg-[#D9DDE5]
          "
        />
      </div>

      <div
        className="
          mt-8
          px-4
        "
      >
        <ResponsiveSlider>
          {bestSellingProducts.map((product) => (
            <ProductCard
              key={product.id || product.slug || product.name}
              product={product}
              disableNavigation
            />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
