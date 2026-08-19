import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import { getKidsCakes } from "../../data/queries";

export default async function KidsCakesSection() {
  const kidsCakes = await getKidsCakes();

  return (
    <section className="w-full overflow-hidden bg-white py-5 sm:py-8 lg:py-12">
      <div className="mx-auto w-full max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <div className="mb-4 sm:mb-7 lg:mb-8">
          <h2 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-3xl lg:text-[38px] lg:leading-tight">
            Kids Birthday Character Cakes
          </h2>

          <p className="mt-1.5 text-xs text-[#736A63] sm:mt-3 sm:text-lg lg:text-[22px]">
            Fresh cakes delivered today
          </p>
        </div>

        <ResponsiveSlider
          itemWidth={100}
          className="kids-carousel touch-pan-y pb-3 sm:pb-5"
        >
          {kidsCakes.map(([name, image]) => (
            <Link
              href={productsUrl({
                category: "cakes",
                subcategory: "kids-cakes",
                type: slugify(name),
              })}
              key={name}
              className="
                slider-item group block shrink-0 text-center
                !w-[100px] !min-w-[100px] !basis-[100px]
                min-[380px]:!w-[115px] min-[380px]:!min-w-[115px] min-[380px]:!basis-[115px]
                sm:!w-[190px] sm:!min-w-[190px] sm:!basis-[190px]
                md:!w-[210px] md:!min-w-[210px] md:!basis-[210px]
                lg:!w-[230px] lg:!min-w-[230px] lg:!basis-[230px]
              "
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#F7EDCF]">
                <Image
                  width={1200}
                  height={1200}
                  unoptimized
                  src={ASSET + image}
                  alt={name}
                  sizes="
                    (max-width: 379px) 100px,
                    (max-width: 639px) 115px,
                    (max-width: 767px) 190px,
                    (max-width: 1023px) 210px,
                    230px
                  "
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <span className="mt-2 block line-clamp-2 text-xs font-medium leading-snug text-black sm:mt-4 sm:text-base md:text-lg lg:mt-5 lg:text-[22px]">
                {name}
              </span>
            </Link>
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
