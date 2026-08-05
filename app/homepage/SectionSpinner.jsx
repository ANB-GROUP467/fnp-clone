export default function SectionSpinner() {
  return (
    <div
      className="flex min-h-[320px] w-full items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="Loading content"
    >
      <span
        aria-hidden="true"
        className="h-14 w-14 animate-spin rounded-full border-[5px] border-[#dce6e3] border-t-[#16443f]"
      />

      <span className="sr-only">Loading content...</span>
    </div>
  );
}
