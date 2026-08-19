"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ResponsiveSlider({
  children,
  title,
  subtitle,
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
      {(title || subtitle || action) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-7 sm:gap-4">
          {(title || subtitle) && (
            <div>
              {title && (
                <h3 className="text-lg font-bold tracking-tight text-[#263D38] sm:text-3xl lg:text-[38px]">
                  {title}
                </h3>
              )}

              {subtitle && (
                <p className="mt-1.5 text-xs text-[#5E6F69] sm:mt-3 sm:text-lg lg:text-[23px]">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {action && (
            <Link
              href={actionHref}
              className="slider-action flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-semibold sm:gap-2 sm:text-base"
            >
              <span>{action}</span>
              <FiChevronRight
                className="text-sm sm:text-lg"
                aria-hidden="true"
              />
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
              aria-label="Previous slides"
              className="slider-arrow absolute -left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 touch-manipulation items-center justify-center text-sm transition-all sm:-left-3 sm:h-10 sm:w-10 sm:text-lg"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
          )}
          {!edges.end && (
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next slides"
              className="slider-arrow absolute -right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 touch-manipulation items-center justify-center text-sm transition-all sm:-right-3 sm:h-10 sm:w-10 sm:text-lg"
            >
              <FiChevronRight aria-hidden="true" />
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
