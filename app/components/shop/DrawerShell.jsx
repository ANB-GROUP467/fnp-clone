"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";

export default function DrawerShell({ open, onClose, ariaLabel, children }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200]">
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="absolute inset-0 bg-black/55"
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 z-[210] hidden h-10 w-10 place-items-center rounded-full bg-[#242424] text-xl text-white sm:grid"
        style={{ right: "calc(min(420px, 100vw) + 14px)" }}
      >
        <FiX />
      </button>

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="absolute inset-x-0 bottom-0 max-h-[85vh] w-full overflow-y-auto rounded-t-[24px] bg-[#fbfdff] shadow-2xl sm:left-auto sm:right-0 sm:top-0 sm:bottom-auto sm:h-full sm:max-h-none sm:w-full sm:max-w-[420px] sm:rounded-none"
      >
        {children}
      </aside>
    </div>
  );
}
