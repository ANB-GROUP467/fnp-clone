"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

export default function MobileBottomSheet({
  open,
  onClose,
  title,
  children,
  footer,
  maxHeight = "90dvh",
  zIndex = 250,
  showFooterBorder = true,
}) {
  const titleId = useId();

  const [mounted, setMounted] = useState(false);

  /*
   * Prevent SSR / hydration issues.
   */
  useEffect(() => {
    setMounted(true);
  }, []);

  /*
   * Lock background page while
   * bottom sheet is open.
   */
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const previousOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";

    document.body.style.overscrollBehavior = "none";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.body.style.overscrollBehavior = previousOverscroll;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open || typeof document === "undefined") {
    return null;
  }

  const sheet = (
    <div
      className="fixed inset-0 flex items-end justify-center"
      style={{ zIndex }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* BACKDROP */}
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="
          absolute
          inset-0
          cursor-default
          bg-black/35
        "
      />

      {/* SHEET */}
      <div
        className="
          relative
          z-[1]
          flex
          w-full
          max-w-[768px]
          flex-col
          overflow-hidden
          rounded-t-[30px]
          bg-white
          shadow-[0_-10px_35px_rgba(0,0,0,0.14)]
        "
        style={{
          maxHeight,
        }}
      >
        {/* HEADER */}
        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            px-5
            pb-4
            pt-6
            sm:px-7
          "
        >
          <h2
            id={titleId}
            className="
              text-[27px]
              font-bold
              leading-tight
              tracking-[-0.02em]
              text-[#111827]
              sm:text-[30px]
            "
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="
              grid
              h-11
              w-11
              shrink-0
              place-items-center
              rounded-full
              text-[#111827]
              transition
              active:bg-black/5
            "
          >
            <FiX className="text-[34px]" strokeWidth={1.8} />
          </button>
        </div>

        {/* BODY */}
        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overscroll-contain
          "
        >
          {children}
        </div>

        {/* FOOTER */}
        {footer && (
          <div
            className={`
              shrink-0
              bg-white
              px-5
              pb-[calc(16px+env(safe-area-inset-bottom))]
              pt-4
              sm:px-7
              ${showFooterBorder ? "border-t border-[#E5E8EB]" : ""}
            `}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  /*
   * CRITICAL:
   *
   * Render directly under document.body,
   * outside Cart page stacking contexts.
   */
  return createPortal(sheet, document.body);
}
