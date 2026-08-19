import ResponsiveSlider from "../../components/ResponsiveSlider";
import ProductCard from "../../components/products/ProductCard";
import { productsUrl } from "../../utils/links";
import { getMoneyGiftProducts } from "../../data/queries";

export default async function MoneyGiftSection() {
  const moneyGiftProducts = await getMoneyGiftProducts();

  return (
    <section className="bg-white py-5 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <ResponsiveSlider
          title="Send Flowers & Money Gifts Online"
          subtitle="Thoughtful pairings delivered fresh to their door"
          action="Shop all"
          actionHref={productsUrl({ category: "flowers-and-money" })}
          itemWidth={150}
          className="product-carousel pb-3 sm:pb-5"
        >
          {moneyGiftProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
