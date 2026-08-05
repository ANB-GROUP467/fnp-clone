export default function ProductGridSkeleton() {
  return (
    <div className="flex min-h-[calc(100vh-290px)] w-full items-center justify-center">
      <div role="status" aria-live="polite" aria-label="Loading products">
        <span
          className="block h-14 w-14 animate-spin rounded-full border-[5px] border-[#dce6e3] border-t-[#16443f]"
          aria-hidden="true"
        />
        <span className="sr-only">Loading products...</span>
      </div>
    </div>
  );
}
