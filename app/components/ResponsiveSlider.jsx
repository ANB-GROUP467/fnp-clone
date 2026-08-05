"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ResponsiveSlider({
  children,
  title,
  action,
  actionHref = "/products/all-gifts",
  itemWidth = 210,
  className = "",
}) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const updateSlider = () => {
    const el = track.current;
    if (!el) return;

    const distance = Math.abs(el.scrollLeft);
    const maximum = Math.max(el.scrollWidth - el.clientWidth, 0);

    setEdges({
      start: distance <= 3,
      end: maximum === 0 || distance >= maximum - 3,
    });

    setProgress(maximum === 0 ? 0 : (distance / maximum) * 100);
  };

  const move = (direction) => {
    const el = track.current;
    if (!el) return;

    el.scrollBy({
      left: direction * Math.max(el.clientWidth * 0.72, itemWidth * 2),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    updateSlider();

    const observer = new ResizeObserver(updateSlider);
    observer.observe(el);

    el.addEventListener("scroll", updateSlider, { passive: true });

    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateSlider);
    };
  }, []);

  return (
    <section className={`relative ${className}`}>
      {(title || action) && (
        <div className="mb-3 sm:mb-7 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          {title && (
            <h3 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-3xl lg:text-[38px]">
              {title}
            </h3>
          )}

          {action && (
            <Link
              href={actionHref}
              className="slider-action flex flex-shrink-0 items-center gap-1 sm:gap-2 whitespace-nowrap text-[10px] sm:text-base font-semibold"
            >
              {action}
              <FiChevronRight className="text-sm sm:text-lg" />
            </Link>
          )}
        </div>
      )}

      <div className="relative" style={{ "--item-width": `${itemWidth}px` }}>
        <div className="relative">
          <div
            ref={track}
            className="slider-track flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-3 sm:gap-5 lg:gap-7"
          >
            {children}
          </div>

          {!edges.start && (
            <button
              type="button"
              onClick={() => move(-1)}
              className="slider-arrow -left-2 sm:-left-3 top-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center text-sm sm:text-lg touch-manipulation"
              aria-label="Previous slides"
            >
              <FiChevronLeft />
            </button>
          )}

          {!edges.end && (
            <button
              type="button"
              onClick={() => move(1)}
              className="slider-arrow -right-2 sm:-right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center text-sm sm:text-lg touch-manipulation"
              aria-label="Next slides"
            >
              <FiChevronRight />
            </button>
          )}
        </div>

        <div className="slider-progress" aria-hidden="true">
          <span style={{ left: `${progress * 0.8}%` }} />
        </div>
      </div>
    </section>
  );
}
