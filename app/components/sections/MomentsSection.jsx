import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import { getMoments } from "../../data/queries";

export default async function MomentsSection() {
  const moments = await getMoments();

  return (
    <ResponsiveSlider
      title="Celebrate Every Moment"
      itemWidth={100}
      className="touch-pan-y py-5 sm:py-12 lg:py-14"
    >
      {moments.map(([name, image]) => (
        <Link
          href={productsUrl({ occasion: slugify(name) })}
          key={name}
          className="
            slider-item group block shrink-0 text-center
            !w-[100px] !min-w-[100px] !basis-[100px]
            min-[400px]:!w-[115px]
            min-[400px]:!min-w-[115px]
            min-[400px]:!basis-[115px]
            sm:!w-[160px]
            sm:!min-w-[160px]
            sm:!basis-[160px]
            lg:!w-[190px]
            lg:!min-w-[190px]
            lg:!basis-[190px]
          "
        >
          <div className="aspect-[0.78/1] w-full overflow-hidden rounded-t-[42px] bg-[#f8eee3] min-[400px]:rounded-t-[50px] sm:rounded-t-[80px] lg:rounded-t-[95px]">
            <Image
              width={1200}
              height={1200}
              unoptimized
              src={ASSET + image}
              alt={name}
              loading="lazy"
              sizes="
                (max-width: 399px) 100px,
                (max-width: 639px) 115px,
                (max-width: 1023px) 160px,
                190px
              "
              className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
            />
          </div>

          <span className="mt-1.5 block truncate px-1 text-[10px] font-semibold text-[#10182c] sm:mt-3 sm:text-[15px] lg:text-[16px]">
            {name}
          </span>
        </Link>
      ))}
    </ResponsiveSlider>
  );
}
