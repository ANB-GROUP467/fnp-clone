export default function CarouselSkeleton({
  itemWidth = 280,
  count = 4,
  className = "",
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1790px] overflow-hidden px-4 py-8 sm:px-6 lg:px-10 ${className}`}
      role="status"
      aria-live="polite"
      aria-label="Loading section"
    >
      <div className="mb-6 h-8 w-72 max-w-[70%] animate-pulse rounded bg-slate-200" />

      <div className="flex gap-4 overflow-hidden sm:gap-5">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="shrink-0 animate-pulse"
            style={{ width: `min(${itemWidth}px, 78vw)` }}
          >
            <div className="aspect-square rounded-[20px] bg-slate-200" />
            <div className="mt-4 h-4 w-20 rounded bg-slate-200" />
            <div className="mt-3 h-5 w-4/5 rounded bg-slate-200" />
            <div className="mt-3 h-5 w-24 rounded bg-slate-200" />
          </div>
        ))}
      </div>

      <span className="sr-only">Loading content...</span>
    </div>
  );
}
