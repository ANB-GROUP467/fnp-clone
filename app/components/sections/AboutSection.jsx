import { FiChevronDown } from "react-icons/fi";

export default function AboutSection() {
  return (
    <details className="group mx-auto max-w-[1790px] border-t border-slate-100 bg-white px-10 py-7 max-md:px-4">
      <summary className="flex cursor-pointer list-none items-center gap-4 text-lg font-bold text-[#213A35] sm:text-xl lg:text-[24px]">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#CDB98E] text-xl text-[#213A35] transition-transform duration-300 group-open:rotate-180">
          <FiChevronDown />
        </span>
        <span>
          KSA&apos;s #1 Online Destination for Luxury Flowers, Cakes, &amp;
          Curated Gifts
        </span>
      </summary>

      <div className="max-w-5xl space-y-6 pt-5 text-sm leading-7 text-[#5E6F69] sm:pl-13 sm:text-base sm:leading-8">
        <p>
          At <strong>Touch of Kindness</strong>, we connect hearts across the
          Kingdom of Saudi Arabia through the art of thoughtful gifting. From
          breathtaking Dutch roses and exotic orchids to artisanal gourmet
          cakes, luxury Swiss chocolates, and custom-engraved keepsakes, every
          single item in our catalog is hand-selected and crafted to turn
          ordinary moments into lasting memories.
        </p>

        <div className="grid gap-4 pt-1 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-[#F7FAF9] p-5 transition hover:border-[#CDB98E]/40">
            <h3 className="flex items-center gap-2 font-bold text-[#213A35]">
              <span className="text-lg">🌸</span> Farm-Fresh Floral Blooms
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#5E6F69] sm:text-sm">
              Sourced daily from premier global growers, our florists design
              signature hand-tied bouquets, modern acrylic flower boxes, and
              long-lasting infinity roses that stay vibrant for every occasion.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-[#F7FAF9] p-5 transition hover:border-[#CDB98E]/40">
            <h3 className="flex items-center gap-2 font-bold text-[#213A35]">
              <span className="text-lg">🎂</span> Artisan Bakeries &amp; Treats
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#5E6F69] sm:text-sm">
              Indulge in freshly baked designer cakes, custom photo cakes,
              velvet cheesecakes, Belgian chocolates, and luxury gourmet snack
              hampers curated for high-end celebrations.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-[#F7FAF9] p-5 transition hover:border-[#CDB98E]/40">
            <h3 className="flex items-center gap-2 font-bold text-[#213A35]">
              <span className="text-lg">🚚</span> Fast Same-Day Delivery
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#5E6F69] sm:text-sm">
              Need a last-minute gift? Our dedicated temperature-controlled
              fleet ensures safe, pristine, and on-time doorstep delivery across
              major cities in Saudi Arabia.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-[#F7FAF9] p-5 transition hover:border-[#CDB98E]/40">
            <h3 className="flex items-center gap-2 font-bold text-[#213A35]">
              <span className="text-lg">🎁</span> Personalized &amp; Corporate
              Gifting
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#5E6F69] sm:text-sm">
              Custom-printed mugs, engraved perfumes, curated executive gift
              boxes, and bespoke event packages designed for VIP clients,
              employees, and family.
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-[#213A35]">
            Gifts Tailored for Every Celebration
          </h4>
          <p className="mt-1.5 text-xs leading-6 text-[#5E6F69] sm:text-sm">
            Whether it&apos;s a joyful birthday surprise, an elegant wedding
            anniversary, graduation milestones, welcoming a new baby, expressing
            sympathy, or celebrating national occasions like Saudi National Day
            and Founding Day, our categorized collections take the guesswork out
            of gifting.
          </p>
        </div>

        <div className="rounded-xl border border-[#E3EBF0] bg-[#EDF5FA] p-4 text-xs text-[#263D38] sm:text-sm">
          <strong>Serving Across Saudi Arabia:</strong> Fast and reliable
          delivery to{" "}
          <span className="font-medium text-[#16443f]">
            Riyadh, Jeddah, Dammam, Khobar, Dhahran, Mecca, Medina,
          </span>{" "}
          and surrounding regions.
        </div>
      </div>
    </details>
  );
}
