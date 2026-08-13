import ResponsiveSlider from "../ResponsiveSlider";
import ProductCard from "../products/ProductCard";

export default function SuggestedProducts({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="bg-[#fff8ef] px-3 py-8 sm:px-5 sm:py-10 md:px-6 lg:px-8 xl:px-10">
      <div className="mx-auto w-full max-w-[1790px]">
        <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl xl:text-[2.5rem]">
          Make it extra special with
        </h2>

        <ResponsiveSlider
          itemWidth={260}
          className="product-carousel mt-6 sm:mt-8"
        >
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
