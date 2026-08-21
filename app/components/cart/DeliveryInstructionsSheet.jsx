"use client";

import { useEffect, useState } from "react";

import MobileBottomSheet from "./MobileBottomSheet";

const MAX_LENGTH = 50;

export default function DeliveryInstructionsSheet({
  open,
  onClose,
  value = "",
  onSave,
}) {
  const [instructions, setInstructions] = useState(value);

  /*
   * Populate textarea whenever the sheet opens.
   */
  useEffect(() => {
    if (!open) return;

    setInstructions(value || "");
  }, [open, value]);

  const handleSave = () => {
    onSave?.(instructions.trim());
    onClose?.();
  };

  return (
    <MobileBottomSheet
      open={open}
      onClose={onClose}
      title="Delivery Instructions"
      maxHeight="60dvh"
      zIndex={250}
      showFooterBorder={false}
      footer={
        <button
          type="button"
          onClick={handleSave}
          className="h-[58px] w-full rounded-full bg-[#173f36] text-[18px] font-semibold text-white shadow-[0_4px_0_rgba(0,0,0,0.16)] transition active:translate-y-[1px]"
        >
          Save and continue
        </button>
      }
    >
      <div className="px-5 pb-2 pt-2 sm:px-7">
        <textarea
          value={instructions}
          onChange={(event) =>
            setInstructions(event.target.value.slice(0, MAX_LENGTH))
          }
          maxLength={MAX_LENGTH}
          rows={7}
          autoFocus
          placeholder="Enter delivery instructions here.."
          className="w-full resize-none rounded-[16px] border border-[#D8DEE5] p-4 text-[16px] outline-none transition focus:border-[#173f36]"
        />

        <p className="mt-1.5 text-right text-[13px] text-slate-400">
          {instructions.length}/{MAX_LENGTH}
        </p>
      </div>
    </MobileBottomSheet>
  );
}
