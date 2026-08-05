import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import BrandLogo from "../../components/BrandLogo";
import { productsUrl, slugify } from "../../utils/links";
import { getBrands } from "../../data/queries";

export default async function BrandsSection() {
  const brands = await getBrands();

  return (
    <section className="w-full overflow-hidden bg-white py-6 sm:py-8 lg:py-12">
      <div className="mx-auto w-full max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <div className="mb-4 sm:mb-7 lg:mb-8">
          <h2 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-3xl lg:text-[38px] lg:leading-tight">
            Branded Gifts
          </h2>

          <p className="mt-1.5 text-xs text-[#736A63] sm:mt-3 sm:text-lg lg:text-[22px]">
            Premium Gifts for Every Occasion
          </p>
        </div>

        <ResponsiveSlider
          itemWidth={95}
          className="brands-carousel touch-pan-y pb-3 sm:pb-5"
        >
          {brands.map((brand) => (
            <Link
              href={productsUrl({ brand: slugify(brand.name) })}
              key={brand.name}
              aria-label={`Shop ${brand.name}`}
              className="
                slider-item group flex aspect-square shrink-0
                !w-[95px] !min-w-[95px] !basis-[95px]
                items-center justify-center overflow-hidden
                rounded-xl border border-[#E3EBF0]
                bg-[#EDF5FA] shadow-sm transition duration-300
                hover:-translate-y-1 hover:shadow-lg
                max-[380px]:!w-[85px] max-[380px]:!min-w-[85px] max-[380px]:!basis-[85px]
                sm:!w-[180px] sm:!min-w-[180px] sm:!basis-[180px]
                sm:rounded-[24px]
                lg:!w-[210px] lg:!min-w-[210px] lg:!basis-[210px]
                lg:rounded-[28px]
              "
            >
              <BrandLogo brand={brand} />
            </Link>
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
