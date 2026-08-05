import CarouselSkeleton from "./CarouselSkeleton";

export default function Loading() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#213A35]">
      <div className="h-[150px] w-full animate-pulse border-b border-slate-100 bg-white" />

      <main className="mx-auto max-w-[1790px] px-4 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <div className="grid items-start gap-4 lg:grid-cols-[2.35fr_1fr] lg:gap-6">
          <div className="aspect-[2.3/1] w-full animate-pulse rounded-2xl bg-slate-200 lg:rounded-[28px]" />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
            <div className="aspect-[2.12/1] w-full animate-pulse rounded-2xl bg-slate-200 lg:rounded-[24px]" />
            <div className="aspect-[2.12/1] w-full animate-pulse rounded-2xl bg-slate-200 lg:rounded-[24px]" />
          </div>
        </div>
      </main>

      <CarouselSkeleton itemWidth={190} count={7} />
      <CarouselSkeleton itemWidth={220} count={6} />
      <CarouselSkeleton itemWidth={280} count={4} />
    </div>
  );
}
