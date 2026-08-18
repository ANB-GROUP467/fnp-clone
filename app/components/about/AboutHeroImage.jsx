import Image from "next/image";

export default function AboutHeroImage() {
  return (
    <section className="mt-7 sm:mt-8">
      <div className="relative aspect-[3.28/1] min-h-[185px] w-full overflow-hidden rounded-[12px] sm:min-h-0 sm:rounded-[14px]">
        <Image
          src="https://static-assets-prod.fnp.qa .qa/images/utility/5e720128-4888-49e5-8799-7d289aee7314.avif"
          alt="Touch of kindness  florists preparing fresh flower arrangements"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 1000px"
          className="object-cover"
        />
      </div>
    </section>
  );
}
