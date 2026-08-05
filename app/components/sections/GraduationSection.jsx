import ResponsiveSlider from "../../components/ResponsiveSlider";
import ProductCard from "../../components/products/ProductCard";
import { productsUrl } from "../../utils/links";
import { getGraduationProducts } from "../../data/queries";

export default async function GraduationSection() {
  const graduationProducts = await getGraduationProducts();

  return (
    <section className="bg-white py-5 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <ResponsiveSlider
          title="Gifts to Celebrate Graduation Moments"
          action="Shop all"
          actionHref={productsUrl({ category: "graduation" })}
          itemWidth={150}
          className="product-carousel pb-3 sm:pb-5"
        >
          {graduationProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
