import { catalogProducts } from "../../data/catalog";
import ProductCard from "../products/ProductCard";
import ResponsiveSlider from "../ResponsiveSlider";

const EXTRA_SPECIAL_TYPES = new Set([
  "Chocolates",
  "Cakes",
  "Gift Sets",
  "Combos",
  "Perfumes",
  "Personalised",
]);

const EXTRA_SPECIAL_PRODUCTS = catalogProducts
  .filter((product) => {
    if (!product) {
      return false;
    }
    if (product.inStock === false) {
      return false;
    }
    if (product.bestseller === true) {
      return false;
    }
    return EXTRA_SPECIAL_TYPES.has(product.type);
  })
  .sort((a, b) => {
    const ratingDifference = Number(b.rating || 0) - Number(a.rating || 0);
    if (ratingDifference !== 0) {
      return ratingDifference;
    }
    return Number(b.reviewCount || 0) - Number(a.reviewCount || 0);
  })
  .slice(0, 10);

function RedBow() {
  return (
    <img
      src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/2.0.0/36x36/1f380.png"
      alt=""
      aria-hidden="true"
      width={36}
      height={36}
      loading="lazy"
      className="h-[34px] w-[34px] sm:h-[40px] sm:w-[40px]"
    />
  );
}

export default function ExtraSpecialSection() {
  if (!EXTRA_SPECIAL_PRODUCTS.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="extra-special-heading"
      className="
        overflow-hidden
        rounded-[24px]
        border
        border-[#E2E6E9]
        bg-white
        shadow-[0_2px_5px_rgba(15,23,42,0.05)]
      "
    >
      <div className="rounded-t-[24px] bg-gradient-to-r from-[#FBF3E7] via-[#FBF3E7]/60 to-transparent px-4 pt-5 sm:px-6 sm:pt-6">
        <h2
          id="extra-special-heading"
          className="
            text-[24px]
            font-bold
            leading-tight
            text-[#111827]
            sm:text-[28px]
          "
        >
          Make it extra special
        </h2>
      </div>
      <div className="relative mt-1.5 h-[36px] sm:h-[38px]">
        <div
          aria-hidden="true"
          className="
            absolute
            left-0
            right-0
            top-1/2
            h-[2px]
            -translate-y-1/2
            bg-[#F28A8A]
          "
        />
        <div
          className="
            absolute
            left-1/2
            top-1/2
            z-10
            flex
            -translate-x-1/2
            -translate-y-1/2
            items-center
            justify-center
            bg-white
            px-2
          "
        >
          <RedBow />
        </div>
      </div>
      <div className="pb-6 pt-2">
        <ResponsiveSlider>
          {EXTRA_SPECIAL_PRODUCTS.map((product) => (
            <ProductCard
              key={
                product.id ||
                product._id ||
                product.slug ||
                product.sku ||
                product.name
              }
              product={product}
              disableNavigation
            />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
