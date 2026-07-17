"use client";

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
        <div className="mb-7 flex items-center justify-between gap-4">
          {title && (
            <h2 className="text-[34px] font-bold tracking-tight max-md:text-2xl">
              {title}
            </h2>
          )}

          {action && (
            <a
              href={actionHref}
              className="slider-action flex items-center gap-2 text-base font-medium"
            >
              {action}
              <FiChevronRight />
            </a>
          )}
        </div>
      )}

      <div
        ref={track}
        className="slider-track flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth pb-3"
        style={{ "--item-width": `${itemWidth}px` }}
      >
        {children}
      </div>

      <div className="slider-progress" aria-hidden="true">
        <span style={{ left: `${progress * 0.8}%` }} />
      </div>

      {!edges.start && (
        <button
          type="button"
          onClick={() => move(-1)}
          className="slider-arrow left-2"
          aria-label="Previous slides"
        >
          <FiChevronLeft />
        </button>
      )}

      {!edges.end && (
        <button
          type="button"
          onClick={() => move(1)}
          className="slider-arrow right-2"
          aria-label="Next slides"
        >
          <FiChevronRight />
        </button>
      )}
    </section>
  );
}
