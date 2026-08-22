export default function PolicySection({ title, paragraphs }) {
  return (
    <section>
      <h2 className="mb-2 text-[17px] font-bold leading-tight text-[#10182c] sm:text-[18px]">
        {title}
      </h2>

      <div className="space-y-3 text-[12px] font-normal leading-[1.58] text-[#33445f] sm:text-[13px]">
        {paragraphs.map((paragraph, index) => (
          <p key={`${title}-${index}`}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
