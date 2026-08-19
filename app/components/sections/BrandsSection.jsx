import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import BrandLogo from "../../components/BrandLogo";
import { productsUrl, slugify } from "../../utils/links";
import { getBrands } from "../../data/queries";

export default async function BrandsSection() {
  const brands = await getBrands();

  return (
    <section className="w-full overflow-hidden bg-white py-6 sm:py-8 lg:py-10">
      <div className="mx-auto w-full max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <div className="mb-4 sm:mb-6 lg:mb-7">
          <h2 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-2xl lg:text-3xl">
            Branded Gifts
          </h2>

          <p className="mt-1 text-xs text-[#736A63] sm:mt-2 sm:text-base lg:text-lg">
            Premium Gifts for Every Occasion
          </p>
        </div>

        <ResponsiveSlider
          itemWidth={75}
          className="brands-carousel touch-pan-y pb-3 sm:pb-4"
        >
          {brands.map((brand) => (
            <Link
              href={productsUrl({ brand: slugify(brand.name) })}
              key={brand.name}
              aria-label={`Shop ${brand.name}`}
              className="
                slider-item group flex aspect-square shrink-0
                !w-[75px] !min-w-[75px] !basis-[75px]
                items-center justify-center overflow-hidden
                rounded-lg border border-[#E3EBF0]
                bg-[#EDF5FA] p-2 shadow-sm transition duration-300
                hover:-translate-y-1 hover:shadow-md
                max-[380px]:!w-[65px] max-[380px]:!min-w-[65px] max-[380px]:!basis-[65px]
                sm:!w-[130px] sm:!min-w-[130px] sm:!basis-[130px]
                sm:rounded-2xl sm:p-4
                lg:!w-[150px] lg:!min-w-[150px] lg:!basis-[150px]
                lg:rounded-2xl lg:p-5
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
