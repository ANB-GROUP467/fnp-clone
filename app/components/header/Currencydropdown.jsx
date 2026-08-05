"use client";

import { useEffect } from "react";
import { FiCheck, FiChevronDown, FiX } from "react-icons/fi";

export default function CurrencyDropdown({
  currencies = [],
  currency,
  isOpen,
  onToggle,
  onSelect,
  triggerClassName = "",
}) {
  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(max-width: 767px)");

    if (!mediaQuery.matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        onToggle?.();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onToggle]);

  function handleSelect(item) {
    onSelect?.(item);
  }

  return (
    <div className="relative" data-header-dropdown>
      {/* Currency trigger button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={`flex h-[40px] min-w-[108px] items-center justify-center gap-1.5 rounded-full border px-3 text-[13px] font-semibold transition md:h-[60px] md:min-w-[150px] md:gap-3 md:px-5 md:text-base ${
          isOpen
            ? "border-[#10182c] text-[#10182c]"
            : "border-slate-200 text-[#60708a] hover:border-[#667900]"
        } ${triggerClassName}`}
      >
        <span className="text-[14px] md:text-lg">{currency?.symbol}</span>

        <span>{currency?.code}</span>

        <FiChevronDown
          className={`text-[15px] transition-transform duration-200 md:text-xl ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Mobile overlay and compact bottom sheet */}
      {isOpen && (
        <div
          role="presentation"
          onClick={onToggle}
          className="fixed inset-0 z-[999] bg-black/40 md:hidden"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Change currency"
            onClick={(event) => event.stopPropagation()}
            className="absolute inset-x-3 bottom-3 flex h-[410px] max-h-[50dvh] flex-col overflow-hidden rounded-[22px] bg-white pb-[calc(env(safe-area-inset-bottom)+6px)] shadow-[0_-10px_30px_rgba(15,23,42,0.18)]"
          >
            {/* Mobile sheet header */}
            <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-4">
              <h2 className="text-[20px] font-bold leading-tight text-[#10182c]">
                Change currency
              </h2>

              <button
                type="button"
                onClick={onToggle}
                aria-label="Close currency menu"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#10182c] transition active:bg-slate-100"
              >
                <FiX className="text-[24px]" />
              </button>
            </div>

            {/* Mobile currency list */}
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-1 [scrollbar-color:#b8bbc0_transparent] [scrollbar-width:thin]">
              {currencies.map((item) => {
                const selected = currency?.code === item.code;

                return (
                  <button
                    type="button"
                    key={item.code}
                    onClick={() => handleSelect(item)}
                    className="flex w-full items-center gap-2.5 border-b border-[#edf0f4] py-2.5 text-left transition active:bg-slate-50"
                  >
                    {/* Currency symbol and code pill */}
                    <span className="flex h-[38px] w-[108px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#f2f4f8] px-2.5 text-[#10182c]">
                      <span className="min-w-[20px] text-center text-[16px] leading-none">
                        {item.symbol}
                      </span>

                      <span className="text-[14px] font-bold tracking-[0.01em]">
                        {item.code}
                      </span>
                    </span>

                    {/* Currency name */}
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium leading-5 text-[#26354d]">
                      {item.name}
                    </span>

                    {/* Selected currency icon */}
                    {selected && (
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#667900] text-white">
                        <FiCheck className="text-[17px]" strokeWidth={2.5} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Desktop dropdown — unchanged */}
      {isOpen && (
        <div className="absolute right-0 top-[78px] z-[100] hidden w-[355px] rounded-[18px] border border-[#dce2ea] bg-white px-5 pb-3 pt-5 shadow-[0_15px_35px_rgba(15,23,42,0.18)] before:absolute before:-top-2 before:right-[70px] before:h-4 before:w-4 before:rotate-45 before:border-l before:border-t before:border-[#dce2ea] before:bg-white md:block">
          <h2 className="mb-3 text-lg font-semibold text-[#10182c]">
            Change currency
          </h2>

          <div className="max-h-[345px] overflow-y-auto pr-2 [scrollbar-color:#c6cbd2_transparent] [scrollbar-width:thin]">
            {currencies.map((item) => {
              const selected = currency?.code === item.code;

              return (
                <button
                  type="button"
                  key={item.code}
                  onClick={() => handleSelect(item)}
                  className="flex w-full items-center gap-5 border-b border-[#edf0f4] py-4 text-left transition hover:bg-slate-50"
                >
                  <span
                    className={`flex min-w-[110px] items-center justify-center gap-3 rounded-full px-4 py-2 font-semibold ${
                      selected
                        ? "bg-[#f0f3f7] text-[#10182c]"
                        : "bg-[#f4f6f9] text-[#10182c]"
                    }`}
                  >
                    <span className="text-base">{item.symbol}</span>
                    <span>{item.code}</span>
                  </span>

                  <span className="flex-1 text-[15px] font-semibold text-[#26354d]">
                    {item.name}
                  </span>

                  {selected && (
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#667900] text-white">
                      <FiCheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
