import Image from "next/image";
import { benefits } from "../../data/benefitsData";
import {
  FaHeadset,
  FaScrewdriverWrench,
  FaMoneyCheckDollar,
} from "react-icons/fa6";

const benefitIcons = {
  2: FaHeadset,
  3: FaScrewdriverWrench,
  4: FaMoneyCheckDollar,
};

export default function BenefitsGrid({ logoSrc }) {
  return (
    <aside className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-2">
      {benefits.map((benefit) => {
        const Icon = benefitIcons[benefit.id];

        return (
          <div
            key={benefit.id}
            className="
              flex min-h-[150px] flex-col items-center justify-center
              rounded-[12px] border border-[#DED8CC]
              bg-white p-5 text-center
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#E0B87B]
              hover:shadow-[0_12px_30px_rgba(60,34,17,0.08)]
            "
          >
            {benefit.type === "logo" ? (
              <div className="relative mb-4 h-11 w-11 overflow-hidden rounded-full">
                <Image
                  src={logoSrc}
                  alt="لمسة لطف"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div
                className="
                  mb-4 flex h-11 w-11 items-center justify-center
                  rounded-full bg-[#2B3A35]
                  text-[#F8DEA4]
                  shadow-sm
                "
              >
                {Icon && <Icon className="text-[18px]" />}
              </div>
            )}

            <p className="max-w-[120px] text-[11px] font-medium leading-4 text-[#2B3A35]">
              {benefit.title}
            </p>
          </div>
        );
      })}
    </aside>
  );
}
