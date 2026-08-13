import { FaTruckFast, FaGift, FaHeadset, FaShieldHeart } from "react-icons/fa6";

const iconMap = {
  delivery: FaTruckFast,
  gift: FaGift,
  support: FaHeadset,
  secure: FaShieldHeart,
};

export default function BenefitsGrid({ benefits = [] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-6">
      {benefits.map((benefit) => {
        const Icon = iconMap[benefit.icon];

        return (
          <div
            key={benefit.id}
            className="flex min-w-0 flex-col items-center text-center"
          >
            {Icon && (
              <Icon
                aria-hidden="true"
                className="text-[26px] text-[#AA8C34] sm:text-[28px]"
              />
            )}

            <h3 className="mt-3 text-sm font-semibold text-[#213A35]">
              {benefit.title}
            </h3>

            {benefit.description && (
              <p className="mt-1 text-xs leading-5 text-[#66756F]">
                {benefit.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
