import Image from "next/image";

export default function TextImageSection({
  heading,
  paragraphs,
  imageSrc,
  imageAlt,
  imageFirst = false,
  imageAspect = "1.93/1",
}) {
  const textBlock = (
    <div>
      <h2 className="text-[24px] font-bold leading-tight text-[#10182c] sm:text-[26px]">
        {heading}
      </h2>

      <div className="mt-4 space-y-4 text-[13px] leading-[1.75] text-[#52627a] sm:text-[14px]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );

  const imageBlock = (
    <div
      className="relative w-full overflow-hidden rounded-[12px] sm:rounded-[14px]"
      style={{ aspectRatio: imageAspect }}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 480px"
        className="object-cover"
      />
    </div>
  );

  return (
    <section className="mt-12 grid items-center gap-7 sm:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-10">
      {imageFirst ? (
        <>
          {imageBlock}
          {textBlock}
        </>
      ) : (
        <>
          {textBlock}
          {imageBlock}
        </>
      )}
    </section>
  );
}
