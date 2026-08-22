export default function TermsSection({ title, paragraphs, list }) {
  return (
    <section>
      <h2 className="mb-2 text-[17px] font-bold leading-tight text-[#10182c] sm:text-[18px]">
        {title}
      </h2>

      <div className="space-y-3 text-[12px] font-normal leading-[1.58] text-[#33445f] sm:text-[13px]">
        {paragraphs.map((paragraph, index) => (
          <p key={`${title}-paragraph-${index}`}>{paragraph}</p>
        ))}

        {list && (
          <ul className="ml-5 list-disc space-y-2 marker:text-[#26354d]">
            {list.map((item, index) => (
              <li key={`${title}-list-${index}`} className="pl-1">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
