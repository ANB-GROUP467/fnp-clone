import Image from "next/image";

export default function ContactImage() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#f3f5f2] sm:rounded-[16px]">
      <Image
        src="https://static-assets-prod.fnp.qa .qa/images/utility/c21da001-77a7-4ae9-bdac-c7ec559f0e99.avif"
        alt="Customer holding a card beside a floral arrangement"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 630px"
        className="object-cover"
      />
    </div>
  );
}
