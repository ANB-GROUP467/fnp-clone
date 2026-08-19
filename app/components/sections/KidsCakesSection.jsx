import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import { getKidsCakes } from "../../data/queries";

export default async function KidsCakesSection() {
  const kidsCakes = await getKidsCakes();

  return (
    <section className="w-full overflow-hidden bg-white py-6 sm:py-8 lg:py-10">
      <div className="mx-auto w-full max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <div className="mb-4 sm:mb-6 lg:mb-7">
          <h2 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-2xl lg:text-3xl">
            Kids Birthday Character Cakes
          </h2>

          <p className="mt-1 text-xs text-[#736A63] sm:mt-2 sm:text-base lg:text-lg">
            Fresh cakes delivered today
          </p>
        </div>

        <ResponsiveSlider
          itemWidth={75}
          className="kids-carousel touch-pan-y pb-3 sm:pb-4"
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
                !w-[75px] !min-w-[75px] !basis-[75px]
                max-[380px]:!w-[65px] max-[380px]:!min-w-[65px] max-[380px]:!basis-[65px]
                sm:!w-[130px] sm:!min-w-[130px] sm:!basis-[130px]
                lg:!w-[150px] lg:!min-w-[150px] lg:!basis-[150px]
              "
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#F7EDCF] shadow-sm">
                <Image
                  width={600}
                  height={600}
                  unoptimized
                  src={ASSET + image}
                  alt={name}
                  sizes="
                    (max-width: 380px) 65px,
                    (max-width: 639px) 75px,
                    (max-width: 1023px) 130px,
                    150px
                  "
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <span className="mt-1.5 block line-clamp-2 text-xs font-medium leading-tight text-slate-800 sm:mt-2.5 sm:text-sm lg:text-base">
                {name}
              </span>
            </Link>
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
