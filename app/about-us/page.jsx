"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SitHeader from "../components/header/SitHeader";
import {
  FiArrowLeft,
  FiCalendar,
  FiMapPin,
  FiTruck,
  FiUsers,
} from "react-icons/fi";

const benefits = [
  {
    id: 1,
    label: "No Address, No worries",
    Icon: FiMapPin,
  },
  {
    id: 2,
    label: "Same day delivery",
    Icon: FiCalendar,
  },
  {
    id: 3,
    label: "Free & Fast Delivery",
    Icon: FiTruck,
  },
  {
    id: 4,
    label: (
      <>
        6 Million Customer Served
        <br />
        Globally
      </>
    ),
    Icon: FiUsers,
  },
];

export default function AboutUsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <div className="hidden md:block">
        <SitHeader />
      </div>
      <header className="md:hidden items-center gap-2 px-3 sm:flex sm:h-[60px] sm:px-5">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95"
        >
          <FiArrowLeft aria-hidden="true" className="text-[18px]" />
        </button>
      </header>

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-5 sm:px-6 sm:pb-20 sm:pt-7 lg:px-0 lg:pb-24">
        {/* Page heading */}
        <section className="text-center">
          <h1 className="text-[30px] font-bold leading-tight tracking-[-0.02em] text-[#10182c] sm:text-[36px] lg:text-[38px]">
            About us
          </h1>

          <p className="mx-auto mt-3 max-w-[650px] text-[13px] font-normal leading-6 text-[#52627a] sm:text-[14px]">
            From the UAE, Qatar, Saudi Arabia and all over the Arab world to
            Singapore, we are proud to provide exceptional customer service and
            an unforgettable shopping experience.
          </p>
        </section>

        {/* Hero image */}
        <section className="mt-7 sm:mt-8">
          <div className="relative aspect-[3.28/1] min-h-[185px] w-full overflow-hidden rounded-[12px] sm:min-h-0 sm:rounded-[14px]">
            <Image
              src="https://static-assets-prod.fnp.qa/images/utility/5e720128-4888-49e5-8799-7d289aee7314.avif"
              alt="FNP florists preparing fresh flower arrangements"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 1000px"
              className="object-cover"
            />
          </div>
        </section>

        {/* Our story */}
        <section className="mt-12 grid items-center gap-7 sm:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div>
            <h2 className="text-[24px] font-bold leading-tight text-[#10182c] sm:text-[26px]">
              Our story
            </h2>

            <div className="mt-4 space-y-4 text-[13px] leading-[1.75] text-[#52627a] sm:text-[14px]">
              <p>
                FNP was established in the year 1994. Our journey started with a
                small store and one vision, which is to provide the best
                products and services to our valued customers. Through
                dedication and innovative thinking, we have been able to build a
                solid reputation and leadership position in the e-commerce
                industry.
              </p>

              <p>
                As we have become the first store in the United Arab Emirates,
                where we have more than 20 years of experience with a good
                reputation and great fame. We have succeeded in opening many
                branches in the GCC countries and Qatar, thanks to the
                commitment and renewed innovation of our products.
              </p>
            </div>
          </div>

          <div className="relative aspect-[1.93/1] w-full overflow-hidden rounded-[12px] sm:rounded-[14px]">
            <Image
              src="https://static-assets-prod.fnp.qa/images/utility/87911366-b7f9-46d6-b1af-5276f6209504.avif"
              alt="Pink flower arrangement by FNP"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </section>

        {/* Leading website section */}
        <section className="mx-auto mt-12 max-w-[675px] sm:mt-16">
          <h2 className="text-[20px] font-bold leading-[1.4] text-[#10182c] sm:text-[22px]">
            FNP is the leading website for selling flowers, cakes and gifts.
          </h2>

          <p className="mt-3 text-[13px] leading-[1.75] text-[#52627a] sm:text-[14px]">
            At FNP, we are committed to providing our customers with the best
            shopping experience. We offer a wide range of exquisite products
            that include flowers, gifts, chocolates, luxury gifts, customized
            gifts with a personal touch and more. We are keen to provide high
            quality products at competitive prices.
          </p>
        </section>

        {/* Mission */}
        <section className="mt-12 grid items-center gap-7 sm:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="relative aspect-[1.93/1] w-full overflow-hidden rounded-[12px]] sm:rounded-[14px]">
            <Image
              src="https://static-assets-prod.fnp.qa/images/utility/957fa480-159b-4e99-aa2d-c31633616b24.avif"
              alt="Yellow and peach flower arrangement"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>

          <div>
            <h2 className="text-[24px] font-bold leading-tight text-[#10182c] sm:text-[26px]">
              Our Mission
            </h2>

            <div className="mt-4 space-y-4 text-[13px] leading-[1.75] text-[#52627a] sm:text-[14px]">
              <p>
                We always strive to meet the requests of our dear customers with
                all professionalism and credibility.
              </p>

              <p>
                As we are an integral part of your celebrations and special
                occasions, so we strive to be as good as you think by ensuring
                timely delivery and providing a luxurious gift that suits you to
                draw a smile on your face.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mt-12 overflow-hidden rounded-[13px] bg-[#FFF0D4] px-5 py-7 sm:mt-16 sm:px-7 sm:py-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">
            {benefits.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="flex min-w-0 flex-col items-center text-center"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.7}
                  className="text-[26px] text-[#AA8C34] sm:text-[28px]"
                />

                <p className="mt-3 text-[12px] font-bold leading-[1.35] text-[#10182c] sm:text-[13px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Vision */}
        <section className="mt-12 grid items-center gap-7 sm:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div>
            <h2 className="text-[24px] font-bold leading-tight text-[#10182c] sm:text-[26px]">
              Our Vision
            </h2>

            <div className="mt-4 space-y-4 text-[13px] leading-[1.75] text-[#52627a] sm:text-[14px]">
              <p>
                At FNP, we are committed to providing our customers with the
                best shopping experience. We offer a wide range of exquisite
                products that include flowers, gifts, chocolates, luxury gifts,
                customized gifts with a personal touch and more. We are keen to
                provide high quality products at competitive prices, while
                providing exceptional customer service aimed at your complete
                satisfaction.
              </p>

              <p>
                We strive for FNP to be the first and trusted destination for
                all customers in Qatar by providing high quality and reasonable
                prices.
              </p>

              <p>
                The best gifting experience you will ever have and it will make
                your heart happy.
              </p>
            </div>
          </div>

          <div className="relative aspect-[1.77/1] w-full overflow-hidden rounded-[12px] sm:rounded-[14px]">
            <Image
              src="https://static-assets-prod.fnp.qa/images/utility/2814c7e1-9dc4-4e73-8399-aa951c1035b9.avif"
              alt="Luxury gift box with roses and chocolates"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </section>
      </div>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
