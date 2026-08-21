"use client";
import { useEffect, useRef, useState } from "react";
import MobileBottomSheet from "./MobileBottomSheet";

export default function QuantitySheet({
  open,
  onClose,
  quantity = 1,
  onDone,
  maxQuantity = 10,
}) {
  const [selectedQuantity, setSelectedQuantity] = useState(quantity);

  const selectedRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    setSelectedQuantity(quantity);

    const timer = window.setTimeout(() => {
      selectedRef.current?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [open, quantity]);

  const quantityCount = Math.max(maxQuantity, Number(quantity || 1));

  const quantities = Array.from(
    { length: quantityCount },
    (_, index) => index + 1,
  );

  const handleDone = () => {
    onDone?.(selectedQuantity);
    onClose?.();
  };

  return (
    <MobileBottomSheet
      open={open}
      onClose={onClose}
      title="Select quantity"
      maxHeight="52dvh"
      footer={
        <button
          type="button"
          onClick={handleDone}
          className="h-[58px] w-full rounded-full bg-[#173f36] text-[18px] font-semibold text-white shadow-[0_4px_0_rgba(0,0,0,0.16)] transition active:translate-y-[1px]"
        >
          Done
        </button>
      }
    >
      <div className="flex gap-4 overflow-x-auto px-5 pb-8 pt-6 sm:px-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {quantities.map((item) => {
          const selected = selectedQuantity === item;

          return (
            <button
              key={item}
              ref={selected ? selectedRef : null}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedQuantity(item)}
              className={`grid h-[78px] w-[78px] shrink-0 place-items-center rounded-full border bg-white text-[21px] font-medium shadow-[0_4px_12px_rgba(15,23,42,0.10)] transition sm:h-[84px] sm:w-[84px] ${
                selected
                  ? "border-[#173f36] text-[#111827] ring-1 ring-[#173f36]"
                  : "border-[#E0E5EA] text-[#667085]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </MobileBottomSheet>
  );
}
