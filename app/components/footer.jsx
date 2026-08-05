"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FiMail, FiMapPin as FiLocation, FiPhone } from "react-icons/fi";
import { ASSET } from "../data/asset";
import { productsUrl, slugify } from "../utils/links";

const categories = [
  "Flowers",
  "Cakes",
  "Gift Sets",
  "Perfumes",
  "Fruit Baskets",
  "Chocolates",
  "Jewellery",
  "Watches",
];

const brands = [
  "Cerruti 1881",
  "Patchi Chocolates",
  "Bostani Chocolates",
  "Feel Good Tea",
  "Bateel",
  "Titan Watches",
];

const aboutLinks = [
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "FAQs",
    href: "/faqs",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms-conditions",
  },
  {
    label: "Partner with us",
    href: "#",
  },
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "#",
    label: "Facebook",
    bg: "bg-[#1877F2]",
  },
  {
    icon: FaInstagram,
    href: "#",
    label: "Instagram",
    bg: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45]",
  },
  {
    icon: FaLinkedinIn,
    href: "#",
    label: "LinkedIn",
    bg: "bg-[#0A66C2]",
  },
  {
    icon: FaYoutube,
    href: "#",
    label: "YouTube",
    bg: "bg-[#FF0000]",
  },
];

const paymentIcons = [
  {
    src: "https://cdn.simpleicons.org/mastercard/EB001B",
    alt: "Mastercard",
  },
  {
    src: "https://cdn.simpleicons.org/visa/1434CB",
    alt: "Visa",
  },
  {
    text: "NAPS",
  },
  {
    src: "https://cdn.simpleicons.org/googlepay/4285F4",
    alt: "Google Pay",
  },
  {
    src: "https://cdn.simpleicons.org/applepay/000000",
    alt: "Apple Pay",
  },
  {
    src: "https://cdn.simpleicons.org/americanexpress/2E77BC",
    alt: "American Express",
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden rounded-t-[40px] bg-[#FDEACB] text-[#10182C]">
      {/* Top area */}
      <div className="flex flex-col gap-10 px-6 pt-10 sm:px-8 sm:pt-14 md:flex-row md:justify-between md:gap-10 lg:gap-16 lg:px-12 lg:pt-16">
        {/* Footer link columns */}
        <div className="grid grid-cols-2 gap-8 sm:flex sm:flex-wrap sm:gap-12 md:gap-16">
          {/* Categories */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-800">
              Categories
            </h4>

            {categories.map((item) => (
              <Link
                key={item}
                href={productsUrl({
                  category: slugify(item),
                })}
                className="text-sm text-[#2B4A7A] transition hover:text-[#B98B4B]"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Brands */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-800">
              All Branded Gifts
            </h4>

            {brands.map((item) => (
              <Link
                key={item}
                href={productsUrl({
                  brand: slugify(item),
                })}
                className="text-sm text-[#2B4A7A] transition hover:text-[#B98B4B]"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* About */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-800">
              About
            </h4>

            {aboutLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-[#2B4A7A] transition hover:text-[#B98B4B]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* App download card */}
        <div className="relative mx-auto w-full max-w-[440px] pb-8 pt-6 md:mx-0 md:mt-0 md:w-[440px] md:shrink-0 md:pb-10 md:pt-8">
          <div className="relative overflow-visible rounded-[24px] bg-[#F9DFB2] px-6 py-8 text-center sm:px-10">
            <h3 className="text-lg font-bold text-[#10182C] sm:text-xl">
              Download our app
            </h3>

            <p className="mt-1 text-xs text-[#4A5A78] sm:text-sm">
              For a faster &amp; smoother experience
            </p>

            {/* App store buttons */}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href="#"
                aria-label="Download on the App Store"
                className="flex h-11 min-w-[140px] items-center justify-center gap-2 rounded-lg border border-[#10182C] bg-white px-3 transition hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 384 512"
                  className="h-5 w-5 fill-black"
                  aria-hidden="true"
                >
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 4 184.8 4 273.8q0 39.6 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-92.2zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>

                <span className="text-left leading-[10px]">
                  <span className="block text-[8px]">Download on the</span>

                  <span className="block text-sm font-semibold">App Store</span>
                </span>
              </Link>

              <Link
                href="#"
                aria-label="Get it on Google Play"
                className="flex h-11 min-w-[140px] items-center justify-center gap-2 rounded-lg border border-[#10182C] bg-white px-3 transition hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 512 512"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    fill="#00d2ff"
                    d="M325.3 234.3L104.6 13.6c-3.8-3.8-9.4-4.9-14.3-2.6L297.6 256 90.3 501c4.9 2.3 10.5 1.2 14.3-2.6z"
                  />

                  <path
                    fill="#00e677"
                    d="M366.3 175.4L297.6 136 207.7 256l89.9 89.6 68.7-39.6c9.7-3.7 17.3-13.1 17.3-24.9V200.3c0-11.8-7.6-21.2-17.3-24.9z"
                  />

                  <path
                    fill="#ffd500"
                    d="M90.3 11c-2.5-1.2-5.3-1.4-8-.5L297.6 256 90.3 501c2.7.9 5.5.7 8-.5 62.7-33 213-113 213-113z"
                  />
                </svg>

                <span className="text-left leading-[10px]">
                  <span className="block text-[8px]">GET IT ON</span>

                  <span className="block text-sm font-semibold">
                    Google Play
                  </span>
                </span>
              </Link>
            </div>

            {/* QR code */}
            <Image
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fwww.touchofkindness.sa%2Fapp"
              alt="Scan QR code to download the app"
              width={100}
              height={100}
              unoptimized
              className="mx-auto my-4 h-[90px] w-[90px] rounded-md border-[4px] border-white bg-white sm:h-[100px] sm:w-[100px]"
            />

            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-slate-800">
              Follow us on
            </h4>

            {/* Social links */}
            <div className="mt-3 flex items-center justify-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label, bg }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`grid h-8 w-8 place-items-center rounded-full text-sm text-white transition hover:scale-110 ${bg}`}
                >
                  <Icon />
                </Link>
              ))}
            </div>
          </div>

          {/* Decorative flowers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-8 z-10 hidden w-[90px] sm:block sm:-right-4 sm:-top-9 sm:w-[110px] md:-right-6 md:-top-12 md:w-[135px]"
          >
            <Image
              src={`${ASSET}products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-270,q-80,f-auto`}
              alt=""
              width={270}
              height={270}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Decorative gift basket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-4 z-10 hidden w-[85px] sm:block sm:-bottom-5 sm:-left-5 sm:w-[105px] md:-bottom-6 md:-left-7 md:w-[125px]"
          >
            <Image
              src={`${ASSET}products/c45b1484-6e1a-ad45-0c37-4d554324337f.jpg?tr=w-250,q-80,f-auto`}
              alt=""
              width={250}
              height={250}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="px-6 lg:px-12">
        <div className="h-[0.5px] bg-[#E5CEAA]" />
      </div>

      {/* Contact information */}
      <div className="flex flex-col flex-wrap gap-3 px-6 py-5 text-[13px] sm:flex-row sm:items-center sm:gap-x-10 sm:gap-y-3 lg:px-12">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD99E]">
            <FiLocation className="h-3.5 w-3.5" />
          </span>

          <p className="leading-4 text-slate-900">
            Address 1: 3813 Muhammad Ali Janah Street - Al Shuhada District -
            Riyadh
          </p>
        </div>

        <Link
          href="mailto:support@fnp.sa"
          className="flex items-center gap-2 transition hover:text-[#B98B4B]"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD99E]">
            <FiMail className="h-3.5 w-3.5" />
          </span>

          <span className="leading-4 text-slate-900">
            E-mail: support@fnp.sa
          </span>
        </Link>

        <Link
          href="tel:+966115201376"
          className="flex items-center gap-2 transition hover:text-[#B98B4B]"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD99E]">
            <FiPhone className="h-3.5 w-3.5" />
          </span>

          <span className="leading-4 text-slate-900">
            Phone number: +966115201376
          </span>
        </Link>
      </div>

      {/* Bottom footer bar */}
      <div className="flex flex-col items-center gap-4 px-6 pb-6 pt-2 text-center text-[13px] text-[#6E6E6E] sm:flex-row sm:justify-between sm:text-left lg:px-12">
        <p>Copyright © 2026 www.fnp.sa. All rights reserved.</p>

        <div className="flex flex-wrap items-center justify-center gap-1">
          <Link
            href="/terms-conditions"
            className="transition hover:text-[#B98B4B]"
          >
            Terms &amp; Conditions
          </Link>

          <span aria-hidden="true">|</span>

          <Link
            href="/privacy-policy"
            className="transition hover:text-[#B98B4B]"
          >
            Privacy Policy
          </Link>
        </div>

        {/* Payment methods */}
        <div
          aria-label="Accepted payment methods"
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {paymentIcons.map((payment, index) =>
            payment.text ? (
              <span
                key={`${payment.text}-${index}`}
                className="text-sm font-extrabold text-[#164B94]"
              >
                {payment.text}
              </span>
            ) : (
              <Image
                key={`${payment.alt}-${index}`}
                src={payment.src}
                alt={payment.alt}
                width={36}
                height={24}
                unoptimized
                className="h-5 w-auto"
              />
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
