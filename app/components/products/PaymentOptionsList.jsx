import { FiChevronRight } from "react-icons/fi";
import { paymentOptions } from "../../data/productContent";

export default function PaymentOptionsList() {
  return (
    <div className="w-full min-w-0">
      <h2 className="mb-2 text-sm font-semibold text-slate-900 sm:text-base">
        Buy now Pay later
      </h2>

      <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
        {paymentOptions.map((option) => (
          <button
            type="button"
            key={option.key}
            aria-label={`View ${option.key} payment option details`}
            className="flex w-full min-w-0 cursor-pointer items-center gap-2 px-2 py-1 text-left transition-colors hover:bg-slate-50 sm:gap-3 sm:px-3"
          >
            <span className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
              <img
                src={option.logo}
                alt={option.key}
                className="absolute inset-0 h-full w-full object-contain px-1.5 sm:px-2"
              />
            </span>

            <span className="min-w-0 flex-1 text-xs font-medium leading-5 text-slate-900 sm:text-sm">
              {option.label}
            </span>

            <FiChevronRight size={20} className="shrink-0 text-slate-700" />
          </button>
        ))}
      </div>
    </div>
  );
}
