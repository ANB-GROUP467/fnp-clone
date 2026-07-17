"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export const LanguageContext = createContext("en");
export default function ResponsiveSlider({
  children,
  title,
  action,
  actionHref = "/products/all-gifts",
  itemWidth = 210,
  className = "",
}) {
  const language = useContext(LanguageContext);
  const arabicTitles = {
    "Celebrate Every Moment": "احتفل بكل لحظة",
    "Gifts by Categories": "هدايا حسب الفئات",
    "Gifts to Celebrate Graduation Moments": "هدايا للاحتفال بلحظات التخرج",
    "Perfect Gift Sets for Every Occasion": "مجموعات هدايا مثالية لكل مناسبة",
    "Send Flowers & Money Gifts Online":
      "إرسال الزهور والهدايا النقدية عبر الإنترنت",
  };
  const displayTitle = language === "ar" ? arabicTitles[title] || title : title;
  const displayAction =
    language === "ar" && action === "Shop all" ? "تسوق الكل" : action;
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);
  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    const distance = Math.abs(el.scrollLeft);
    const maximum = Math.max(el.scrollWidth - el.clientWidth, 1);
    setEdges({ start: distance <= 3, end: distance >= maximum - 3 });
    setProgress(Math.min(100, (distance / maximum) * 100));
  };
  const move = (direction) =>
    track.current?.scrollBy({
      left:
        direction * Math.max(track.current.clientWidth * 0.72, itemWidth * 2),
      behavior: "smooth",
    });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    el.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateEdges);
    };
  }, []);

  return (
    <section className={`relative ${className}`}>
      {(title || action) && (
        <div className="mb-7 flex items-center justify-between gap-4">
          <h2 className="text-[34px] font-bold tracking-tight max-md:text-2xl">
            {displayTitle}
          </h2>
          {action && (
            <a
              href={actionHref}
              className="flex items-center gap-2 text-base font-medium hover:text-[#667900]"
            >
              {displayAction}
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
        <span style={{ transform: `translateX(${progress * 0.8}%)` }} />
      </div>
      {!edges.start && (
        <button
          onClick={() => move(-1)}
          className="slider-arrow left-2"
          aria-label="Previous slides"
        >
          <FiChevronLeft />
        </button>
      )}
      {!edges.end && (
        <button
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
