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
import flowersImage from "../../public/flowers.png";
import chocoLatesImage from "../../public/chocolates.png";

import { ASSET } from "../data/asset";
import { productsUrl, slugify } from "../utils/links";

/* ============================================================
   CATEGORIES
============================================================ */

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

/* ============================================================
   BRANDS
============================================================ */

const brands = [
  "Cerruti 1881",
  "Patchi Chocolates",
  "Bostani Chocolates",
  "Feel Good Tea",
  "Bateel",
  "Titan Watches",
];

/* ============================================================
   DELIVERY LOCATIONS
============================================================ */

const deliveryLocations = [
  "Riyadh",
  "Jeddah",
  "Dammam",
  "Al Khobar",
  "Mecca",
  "Madinah",
  "Jubail",
  "Dhahran",
  "Qatif",
];

/* ============================================================
   ABOUT LINKS
============================================================ */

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
    href: "/partner-with-us",
  },
];

/* ============================================================
   SOCIAL LINKS
============================================================ */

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

/* ============================================================
   PAYMENT ICONS
============================================================ */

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

/* ============================================================
   FOOTER TEXT LINK
============================================================ */

function FooterTextLink({ href, children }) {
  return (
    <Link
      href={href}
      className="
        text-[13px]
        leading-5
        text-[#2B4A7A]

        transition-colors
        duration-200

        hover:text-[#B98B4B]

        sm:text-sm
      "
    >
      {children}
    </Link>
  );
}

/* ============================================================
   COLUMN TITLE
============================================================ */

function FooterColumnTitle({ children }) {
  return (
    <h4
      className="
        mb-1

        text-[11px]
        font-bold
        uppercase
        leading-[1.4]
        tracking-[1.5px]

        text-slate-800

        sm:text-xs
      "
    >
      {children}
    </h4>
  );
}

/* ============================================================
   FOOTER
============================================================ */

export default function Footer() {
  return (
    <footer
      className="
        overflow-hidden

        rounded-t-[32px]

        bg-[#FDEACB]

        text-[#10182C]

        sm:rounded-t-[40px]
      "
    >
      {/* =====================================================
          TOP AREA
      ====================================================== */}

      <div
        className="
          flex
          flex-col

          gap-10

          px-4
          pt-9

          sm:px-6
          sm:pt-14

          md:flex-row
          md:items-start
          md:justify-between
          md:gap-8

          lg:gap-12
          lg:px-8
          lg:pt-16

          xl:gap-14
        "
      >
        {/* ===================================================
            FOOTER LINK COLUMNS
        ==================================================== */}

        <div
          className="
            grid
            min-w-0

            grid-cols-2

            gap-x-5
            gap-y-10

            sm:grid-cols-4
            sm:gap-x-10

            md:max-w-[560px]
            md:gap-x-12

            lg:max-w-[640px]
            lg:gap-x-16

            xl:max-w-[700px]
            xl:gap-x-20
          "
        >
          {/* =================================================
              CATEGORIES
          ================================================== */}

          <div className="flex min-w-0 flex-col gap-3">
            <FooterColumnTitle>Categories</FooterColumnTitle>

            {categories.map((item) => (
              <FooterTextLink
                key={item}
                href={productsUrl({
                  category: slugify(item),
                })}
              >
                {item}
              </FooterTextLink>
            ))}
          </div>

          {/* =================================================
              ALL BRANDED GIFTS
          ================================================== */}

          <div className="flex min-w-0 flex-col gap-3">
            <FooterColumnTitle>
              All Branded
              <br />
              Gifts
            </FooterColumnTitle>

            {brands.map((item) => (
              <FooterTextLink
                key={item}
                href={productsUrl({
                  brand: slugify(item),
                })}
              >
                {item}
              </FooterTextLink>
            ))}
          </div>

          {/* =================================================
              DELIVERY
          ================================================== */}

          <div className="flex min-w-0 flex-col gap-3">
            <FooterColumnTitle>Delivery</FooterColumnTitle>

            {deliveryLocations.map((city) => (
              <FooterTextLink
                key={city}
                href={`/products/all?city=${encodeURIComponent(slugify(city))}`}
              >
                {city}
              </FooterTextLink>
            ))}
          </div>

          {/* =================================================
              ABOUT
          ================================================== */}

          <div className="flex min-w-0 flex-col gap-3">
            <FooterColumnTitle>About</FooterColumnTitle>

            {aboutLinks.map((item) => (
              <FooterTextLink key={item.label} href={item.href}>
                {item.label}
              </FooterTextLink>
            ))}
          </div>
        </div>

        {/* ===================================================
            APP DOWNLOAD CARD
        ==================================================== */}

        <div
          className="
            relative

            mx-auto

            w-full
            max-w-[440px]

            pb-8
            pt-6

            md:mx-0
            md:mt-0
            md:w-[400px]
            md:shrink-0
            md:pb-10
            md:pt-8

            lg:w-[420px]

            xl:w-[440px]
          "
        >
          <div
            className="
              relative

              overflow-visible

              rounded-[22px]

              bg-[#F9DFB2]

              px-5
              py-7

              text-center

              sm:rounded-[24px]
              sm:px-10
              sm:py-8
            "
          >
            {/* ===============================================
                APP TITLE
            ================================================ */}

            <h3
              className="
                text-lg
                font-bold

                text-[#10182C]

                sm:text-xl
              "
            >
              Download our app
            </h3>

            <p
              className="
                mt-1

                text-xs

                text-[#4A5A78]

                sm:text-sm
              "
            >
              For a faster &amp; smoother experience
            </p>

            {/* ===============================================
                APP STORE BUTTONS
            ================================================ */}

            <div
              className="
                mt-4

                flex
                flex-wrap
                justify-center

                gap-3
              "
            >
              {/* APP STORE */}

              <Link
                href="#"
                aria-label="Download on the App Store"
                className="
                  flex

                  h-11
                  min-w-[135px]

                  items-center
                  justify-center

                  gap-2

                  rounded-lg

                  border
                  border-[#10182C]

                  bg-white

                  px-3

                  transition-all
                  duration-200

                  hover:-translate-y-0.5

                  sm:min-w-[140px]
                "
              >
                <svg
                  viewBox="0 0 384 512"
                  className="
                    h-5
                    w-5

                    fill-black
                  "
                  aria-hidden="true"
                >
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 4 184.8 4 273.8q0 39.6 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-92.2zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>

                <span className="text-left leading-[10px]">
                  <span className="block text-[8px]">Download on the</span>

                  <span className="block text-sm font-semibold">App Store</span>
                </span>
              </Link>

              {/* GOOGLE PLAY */}

              <Link
                href="#"
                aria-label="Get it on Google Play"
                className="
                  flex

                  h-11
                  min-w-[135px]

                  items-center
                  justify-center

                  gap-2

                  rounded-lg

                  border
                  border-[#10182C]

                  bg-white

                  px-3

                  transition-all
                  duration-200

                  hover:-translate-y-0.5

                  sm:min-w-[140px]
                "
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

            {/* ===============================================
                QR CODE
            ================================================ */}

            <Image
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fwww.touchofkindness.sa%2Fapp"
              alt="Scan QR code to download the app"
              width={100}
              height={100}
              unoptimized
              className="
                mx-auto
                my-4

                h-[90px]
                w-[90px]

                rounded-md

                border-[4px]
                border-white

                bg-white

                sm:h-[100px]
                sm:w-[100px]
              "
            />

            {/* ===============================================
                FOLLOW US
            ================================================ */}

            <h4
              className="
                text-xs
                font-bold
                uppercase
                tracking-[1.5px]

                text-slate-800
              "
            >
              Follow us on
            </h4>

            <div
              className="
                mt-3

                flex
                items-center
                justify-center

                gap-4
              "
            >
              {socialLinks.map(({ icon: Icon, href, label, bg }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`
                      grid
                      h-8
                      w-8

                      place-items-center

                      rounded-full

                      text-sm
                      text-white

                      transition-transform
                      duration-200

                      hover:scale-110

                      ${bg}
                    `}
                >
                  <Icon />
                </Link>
              ))}
            </div>
          </div>

          {/* =================================================
    DECORATIVE FLOWERS
================================================== */}

          <div
            aria-hidden="true"
            className="
    pointer-events-none
    absolute
    z-20

    hidden

    sm:block
    sm:-right-[6px]
    sm:-top-[38px]
    sm:w-[165px]

    md:-right-[8px]
    md:-top-[42px]
    md:w-[180px]

    lg:-right-[10px]
    lg:-top-[46px]
    lg:w-[190px]

    xl:-right-[12px]
    xl:-top-[50px]
    xl:w-[200px]
  "
          >
            <Image
              src={flowersImage}
              alt=""
              width={420}
              height={420}
              unoptimized
              className="
      h-auto
      w-full
      object-contain
    "
            />
          </div>
          {/* DECORATIVE GIFT BASKET */}
          <div
            aria-hidden="true"
            className="
    pointer-events-none
    absolute
    z-10

    mb-10

    -bottom-[150px]
    -left-[15px]
    w-[165px]

    sm:-bottom-[150px]
    sm:-left-[15px]
    sm:w-[165px]

    md:-bottom-[10px]
    md:-left-[75px]
    md:w-[180px]

    lg:-bottom-[8px]
    lg:-left-[90px]
    lg:w-[190px]

    xl:-bottom-[5px]
    xl:-left-[95px]
    xl:w-[200px]
  "
          >
            <Image
              src={chocoLatesImage}
              alt=""
              width={440}
              height={440}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* =====================================================
          DIVIDER
      ====================================================== */}

      <div
        className="
          px-4

          sm:px-6

          lg:px-8
        "
      >
        <div className="h-px bg-[#E5CEAA]" />
      </div>

      {/* =====================================================
          CONTACT INFORMATION
      ====================================================== */}

      <div
        className="
          flex
          flex-col
          flex-wrap

          gap-3

          px-4
          py-5

          text-[12px]

          sm:flex-row
          sm:items-center
          sm:gap-x-8
          sm:gap-y-3
          sm:px-6
          sm:text-[13px]

          lg:gap-x-10
          lg:px-8
        "
      >
        {/* ADDRESS */}

        <div
          className="
            flex
            items-start
            gap-2

            sm:items-center
          "
        >
          <span
            className="
              flex
              h-6
              w-6
              shrink-0

              items-center
              justify-center

              rounded-md

              bg-[#FFD99E]
            "
          >
            <FiLocation className="h-3.5 w-3.5" />
          </span>

          <p className="leading-5 text-slate-900">
            Address 1: 3813 Muhammad Ali Janah Street - Al Shuhada District -
            Riyadh
          </p>
        </div>

        {/* EMAIL */}

        <Link
          href="mailto:support@fnp.sa"
          className="
            flex
            items-center
            gap-2

            transition-colors
            duration-200

            hover:text-[#B98B4B]
          "
        >
          <span
            className="
              flex
              h-6
              w-6
              shrink-0

              items-center
              justify-center

              rounded-md

              bg-[#FFD99E]
            "
          >
            <FiMail className="h-3.5 w-3.5" />
          </span>

          <span className="leading-5 text-slate-900">
            E-mail: support@fnp.sa
          </span>
        </Link>

        {/* PHONE */}

        <Link
          href="tel:+966115201376"
          className="
            flex
            items-center
            gap-2

            transition-colors
            duration-200

            hover:text-[#B98B4B]
          "
        >
          <span
            className="
              flex
              h-6
              w-6
              shrink-0

              items-center
              justify-center

              rounded-md

              bg-[#FFD99E]
            "
          >
            <FiPhone className="h-3.5 w-3.5" />
          </span>

          <span className="leading-5 text-slate-900">
            Phone number: +966115201376
          </span>
        </Link>
      </div>

      {/* =====================================================
          BOTTOM FOOTER BAR
      ====================================================== */}

      <div
        className="
          flex
          flex-col

          items-center

          gap-4

          px-4
          pb-6
          pt-2

          text-center
          text-[12px]

          text-[#6E6E6E]

          sm:px-6
          sm:text-[13px]

          lg:flex-row
          lg:justify-between
          lg:px-8
          lg:text-left
        "
      >
        {/* COPYRIGHT */}

        <p>Copyright © 2026 www.fnp.sa. All rights reserved.</p>

        {/* TERMS */}

        <div
          className="
            flex
            flex-wrap

            items-center
            justify-center

            gap-1
          "
        >
          <Link
            href="/terms-conditions"
            className="
              transition-colors
              duration-200

              hover:text-[#B98B4B]
            "
          >
            Terms &amp; Conditions
          </Link>

          <span aria-hidden="true">|</span>

          <Link
            href="/privacy-policy"
            className="
              transition-colors
              duration-200

              hover:text-[#B98B4B]
            "
          >
            Privacy Policy
          </Link>
        </div>

        {/* PAYMENT METHODS */}

        <div
          aria-label="Accepted payment methods"
          className="
            flex
            flex-wrap

            items-center
            justify-center

            gap-3
          "
        >
          {paymentIcons.map((payment, index) =>
            payment.text ? (
              <span
                key={`${payment.text}-${index}`}
                className="
                    text-sm
                    font-extrabold

                    text-[#164B94]
                  "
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
                className="
                    h-5
                    w-auto
                  "
              />
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
