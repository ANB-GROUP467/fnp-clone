import { catalogProducts } from "../../data/catalog";
import ProductCard from "../products/ProductCard";
import ResponsiveSlider from "../ResponsiveSlider";

const BESTSELLER_PRODUCTS = catalogProducts
  .filter((product) => {
    if (!product) {
      return false;
    }

    return product.bestseller === true && product.inStock !== false;
  })
  .sort((a, b) => {
    const ratingDifference = Number(b.rating || 0) - Number(a.rating || 0);

    if (ratingDifference !== 0) {
      return ratingDifference;
    }

    return Number(b.reviewCount || 0) - Number(a.reviewCount || 0);
  })
  .slice(0, 10);

export default function BestSellerSection() {
  if (!BESTSELLER_PRODUCTS.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="bestseller-heading"
      className="
        overflow-hidden
        rounded-[24px]
        border
        border-[#E2E6E9]
        bg-white
        shadow-[0_2px_5px_rgba(15,23,42,0.05)]
      "
    >
      <div className="px-4 pt-5 sm:px-6 sm:pt-6">
        <h2
          id="bestseller-heading"
          className="
            text-[24px]
            font-bold
            leading-tight
            text-[#111827]
            sm:text-[28px]
          "
        >
          Shop from Bestsellers
        </h2>
      </div>

      <div className="pb-6 pt-5">
        <ResponsiveSlider>
          {BESTSELLER_PRODUCTS.map((product) => (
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
