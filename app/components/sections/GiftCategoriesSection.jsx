import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import { getGiftCategories } from "../../data/queries";

export default async function GiftCategoriesSection() {
  const giftCategories = await getGiftCategories();

  return (
    <ResponsiveSlider
      title="Gifts by Categories"
      action="Shop all"
      actionHref={productsUrl()}
      itemWidth={140}
      className="pb-5 sm:pb-8 lg:pb-16"
    >
      {giftCategories.map(([name, image, startingPrice]) => (
        <Link
          href={productsUrl({ category: slugify(name) })}
          key={name}
          className="slider-item group block min-w-0 max-sm:!basis-[28vw] max-sm:!max-w-[120px] text-center"
        >
          <div className="aspect-[0.82/1] w-full overflow-hidden rounded-t-[36px] bg-[#f4e5d7] min-[375px]:rounded-t-[48px] sm:rounded-t-[90px] lg:rounded-t-[110px]">
            <Image
              width={1200}
              height={1200}
              unoptimized
              src={ASSET + image}
              alt={name}
              loading="lazy"
              sizes="(max-width: 639px) 28vw, (max-width: 1023px) 25vw, 220px"
              className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
            />
          </div>

          <span className="mt-1.5 block truncate px-1 text-[10px] font-semibold text-[#10182c] min-[375px]:text-xs sm:mt-3 sm:text-[17px]">
            {name}
          </span>

          {startingPrice && (
            <span className="mt-0.5 block truncate px-1 text-[9px] text-[#5E6F69] min-[375px]:text-[10px] sm:mt-1 sm:text-sm">
              Starts at SAR {startingPrice}
            </span>
          )}
        </Link>
      ))}
    </ResponsiveSlider>
  );
}
