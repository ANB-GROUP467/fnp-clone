import { FiChevronDown } from "react-icons/fi";

export default function AboutSection() {
  return (
    <details className="group mx-auto max-w-[1790px] border-t border-slate-100 bg-white px-10 py-5 max-md:px-4">
      <summary className="flex cursor-pointer list-none items-center gap-4 text-lg font-bold text-[#213A35] sm:text-xl lg:text-[24px]">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-[#CDB98E] text-xl transition group-open:rotate-180">
          <FiChevronDown />
        </span>
        KSA&apos;s #1 Florist &amp; Gift Shop for Cakes, Hampers, Flower
      </summary>
      <div className="max-w-5xl pt-4 text-sm leading-7 text-[#5E6F69] sm:pl-14 sm:pt-5 sm:text-base sm:leading-8">
        Touch of kindness brings fresh flowers, delicious cakes, luxury hampers
        and thoughtful gifts to your loved ones across Saudi Arabia. Enjoy
        convenient ordering and reliable delivery for birthdays, anniversaries,
        graduations and every special moment.
      </div>
    </details>
  );
}
