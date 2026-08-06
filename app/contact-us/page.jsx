"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiMapPin, FiPhoneCall } from "react-icons/fi";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SiteHeader from "../components/header/SitHeader";

const contactCards = [
  {
    id: 1,
    label: "Address 1",
    Icon: FiMapPin,
    content: (
      <p>3813 Muhammad Ali Janah Street - Al Shuhada District - Riyadh</p>
    ),
  },
  {
    id: 2,
    label: "Support",
    Icon: FiPhoneCall,
    content: (
      <div className="space-y-1.5">
        <p>
          E-mail:{" "}
          <Link
            href="mailto:support@fnp.sa"
            className="font-semibold text-[#10182c] underline underline-offset-2 transition-colors hover:text-[#667900]"
          >
            support@fnp.sa
          </Link>
        </p>

        <p>
          Phone number:{" "}
          <Link
            href="tel:+966115201376"
            className="font-semibold text-[#10182c] underline underline-offset-2 transition-colors hover:text-[#667900]"
          >
            +966115201376
          </Link>
        </p>
      </div>
    ),
  },
];

export default function ContactUsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <div className="hidden md:block">
        <SiteHeader />
      </div>
      <header className="flex h-[54px] items-center gap-2 px-3 sm:h-[60px] sm:px-5 md:hidden">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95 sm:h-9 sm:w-9"
        >
          <FiArrowLeft
            aria-hidden="true"
            className="text-[17px] sm:text-[18px]"
          />
        </button>

        <span className="text-[16px] font-bold leading-none text-[#10182c] sm:text-[18px]">
          Contact
        </span>
      </header>

      <div className="mx-auto w-full max-w-[1340px] px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-16">
        {/* Page heading */}
        <section className="text-center">
          <h1 className="text-[34px] font-bold leading-tight tracking-[-0.025em] text-[#10182c] sm:text-[42px] lg:text-[48px]">
            Contact
          </h1>

          <p className="mt-2 text-[15px] font-normal leading-6 text-[#40516b] sm:mt-3 sm:text-[17px] lg:text-[18px]">
            Keep in touch
          </p>
        </section>

        {/* Contact content */}
        <section className="mx-auto mt-10 grid w-full max-w-[1340px] items-center gap-7 sm:mt-12 lg:mt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-16 xl:gap-20">
          {/* Contact image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#f3f5f2] sm:rounded-[16px]">
            <Image
              src="https://static-assets-prod.fnp.qa/images/utility/c21da001-77a7-4ae9-bdac-c7ec559f0e99.avif"
              alt="Customer holding a card beside a floral arrangement"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 630px"
              className="object-cover"
            />
          </div>

          {/* Contact information cards */}
          <div className="flex w-full flex-col gap-5 sm:gap-6">
            {contactCards.map(({ id, label, Icon, content }) => (
              <article
                key={id}
                className="flex min-h-[120px] w-full items-start gap-4 rounded-[14px] border border-[#dfe5ec] bg-white px-5 py-5 sm:min-h-[128px] sm:gap-5 sm:px-6 sm:py-6 lg:px-7"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f2f6fa] text-[#526580] sm:h-12 sm:w-12">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="text-[21px] sm:text-[23px]"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="mb-2 text-[12px] font-medium leading-5 text-[#60708a] sm:text-[13px]">
                    {label}
                  </p>

                  <div className="break-words text-[15px] font-normal leading-[1.65] text-[#10182c] sm:text-[16px] lg:text-[17px]">
                    {content}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
