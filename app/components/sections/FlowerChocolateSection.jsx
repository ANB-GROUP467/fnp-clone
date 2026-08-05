import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import ProductCard from "../../components/products/ProductCard";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import {
  getBrandBanners,
  getFlowerChocolateProducts,
} from "../../data/queries";

export default async function FlowerChocolateSection() {
  const [brandBanners, flowerChocolateProducts] = await Promise.all([
    getBrandBanners(),
    getFlowerChocolateProducts(),
  ]);

  return (
    <section className="bg-[#F7F0E2] py-5 sm:py-8 lg:py-9">
      <div className="mx-auto max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <div className="mb-4 flex items-end justify-between gap-2 sm:mb-8 sm:items-start sm:gap-5">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-black sm:text-3xl lg:text-[38px]">
              Send Flowers &amp; Chocolates Online
            </h2>
            <p className="mt-1.5 text-xs text-[#5E6F69] sm:mt-3 sm:text-lg lg:text-[23px]">
              Sweet surprises paired with fresh blooms
            </p>
          </div>
          <Link
            href={productsUrl({ category: "flowers-and-chocolates" })}
            className="flex shrink-0 items-center gap-1 rounded-full border border-[#D8C29C] px-2.5 py-1.5 text-[10px] font-semibold text-[#173F36] transition hover:bg-[#173F36] hover:!text-white sm:mt-2 sm:px-5 sm:py-2 sm:text-base"
          >
            Shop all
          </Link>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-3 sm:gap-6">
          {brandBanners.map(([name, image]) => (
            <Link href={productsUrl({ brand: slugify(name) })} key={name}>
              <Image
                width={1200}
                height={1200}
                unoptimized
                src={ASSET + image}
                alt={name}
                className="aspect-[2.7] w-full rounded-xl object-cover shadow-none sm:rounded-[28px]"
              />
            </Link>
          ))}
        </div>

        <ResponsiveSlider
          itemWidth={150}
          className="product-carousel pb-3 sm:pb-4"
        >
          {flowerChocolateProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
