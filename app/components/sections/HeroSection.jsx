import Image from "next/image";
import Link from "next/link";
import { productsUrl } from "../../utils/links";

export default function HeroSection() {
  return (
    <section className="grid items-start gap-4 lg:grid-cols-[2.35fr_1fr] lg:gap-6">
      <Link
        href={productsUrl({ category: "graduation" })}
        className="group block overflow-hidden rounded-2xl bg-[#f4eadc] lg:rounded-[28px]"
      >
        <Image
          width={1200}
          height={1200}
          unoptimized
          src="https://static-assets-prod.fnp.qa/images/homepage/94f23a95-9a8f-4ac4-8116-1bc3add95681.avif?tr=w-1260,q-75,f-auto,c-maintain_ratio"
          alt="One Gift, Many Surprises"
          loading="eager"
          fetchPriority="high"
          className="block aspect-[2.3/1] w-full object-cover object-center transition duration-500 group-hover:scale-[1.01]"
        />
      </Link>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
        <Link
          href={productsUrl({ category: "birthday" })}
          className="group block overflow-hidden rounded-2xl bg-[#f4eadc] lg:rounded-[24px]"
        >
          <Image
            width={1200}
            height={1200}
            unoptimized
            src="https://static-assets-prod.fnp.qa/images/homepage/5e186b4b-fc43-4943-883f-97daf389bd9d.avif?tr=w-537,q-75,f-auto,c-maintain_ratio"
            alt="Make birthdays extra special"
            loading="eager"
            className="block aspect-[2.12/1] w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <Link
          href={productsUrl({
            category: "flowers",
            type: "perfumes",
          })}
          className="group block overflow-hidden rounded-2xl bg-[#f4eadc] lg:rounded-[24px]"
        >
          <Image
            width={1200}
            height={1200}
            unoptimized
            src="https://static-assets-prod.fnp.qa/images/homepage/55859bcf-c4ba-4056-b00e-5a61f0e8f66a.avif?tr=w-537,q-75,f-auto,c-maintain_ratio"
            alt="Flowers and perfumes"
            loading="eager"
            className="block aspect-[2.12/1] w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      </div>
    </section>
  );
}
