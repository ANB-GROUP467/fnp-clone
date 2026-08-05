import Image from "next/image";
import Link from "next/link";
import ResponsiveSlider from "../../components/ResponsiveSlider";
import { ASSET } from "../../data/asset";
import { productsUrl, slugify } from "../../utils/links";
import { getGiftSetTypes } from "../../data/queries";

export default async function GiftSetsSection() {
  const giftSetTypes = await getGiftSetTypes();

  return (
    <section className="bg-white py-5 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1790px] px-3 sm:px-6 lg:px-10">
        <ResponsiveSlider
          title="Perfect Gift Sets for Every Occasion"
          itemWidth={140}
          className="gift-set-carousel pb-3 sm:pb-5"
        >
          {giftSetTypes.map(([name, image]) => (
            <Link
              href={productsUrl({
                category: "gift-sets",
                type: slugify(name),
              })}
              key={name}
              className="slider-item overflow-hidden rounded-xl bg-[#F4E5D7] text-center max-sm:!basis-[36vw] max-sm:!max-w-[140px] min-[375px]:rounded-[18px] sm:rounded-[32px]"
            >
              <Image
                width={1200}
                height={1200}
                unoptimized
                src={ASSET + image}
                alt={name}
                sizes="(max-width: 639px) 36vw, (max-width: 1023px) 28vw, 220px"
                className="aspect-[.9] w-full object-cover transition duration-300 hover:scale-[1.03]"
              />
              <span className="block min-h-[30px] px-1.5 py-1.5 text-[11px] font-medium leading-4 text-black min-[375px]:min-h-[38px] min-[375px]:text-sm sm:min-h-[66px] sm:px-3 sm:py-3 sm:text-[22px] sm:leading-7">
                {name}
              </span>
            </Link>
          ))}
        </ResponsiveSlider>
      </div>
    </section>
  );
}
