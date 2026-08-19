import Image from "next/image";
import Link from "next/link";

import { socialLinks } from "../../data/footerData";

export default function AppDownloadCard() {
  return (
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
        <h3 className="text-lg font-bold text-[#10182C] sm:text-xl">
          Download our app
        </h3>

        <p className="mt-1 text-xs text-[#4A5A78] sm:text-sm">
          For a faster &amp; smoother experience
        </p>

        <AppStoreButtons />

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

        <SocialLinks />
      </div>

      <DecorativeImages />
    </div>
  );
}

function AppStoreButtons() {
  const buttonClassName = `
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
  `;

  return (
    <div className="mt-4 flex flex-wrap justify-center gap-3">
      <Link
        href="#"
        aria-label="Download on the App Store"
        className={buttonClassName}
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
        className={buttonClassName}
      >
        <GooglePlayIcon />

        <span className="text-left leading-[10px]">
          <span className="block text-[8px]">GET IT ON</span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </Link>
    </div>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 512 512" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#00D3FF"
        d="M48.7 15.3C35.2 22.9 26 37.3 26 55.4v401.2c0 18.1 9.2 32.5 22.7 40.1l237.4-240.7L48.7 15.3z"
      />
      <path
        fill="#00F076"
        d="M366.5 174.5l-80.4 81.5 80.4 81.5 91.8-52.9c13.2-7.6 20.8-19.4 20.8-31.8 0-12.4-7.6-24.2-20.8-31.8l-91.8-46.5z"
      />
      <path
        fill="#FF3A44"
        d="M48.7 496.7l237.4-240.7 80.4 81.5-230.1 132.8c-28.7 16.5-62.8 13.9-87.7 26.4z"
      />
      <path
        fill="#FFE047"
        d="M48.7 15.3l237.4 240.7 80.4-81.5L136.4 41.7C111.5 27.4 77.4 31.8 48.7 15.3z"
      />
    </svg>
  );
}

function SocialLinks() {
  return (
    <>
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

      <div className="mt-3 flex items-center justify-center gap-4">
        {socialLinks.map(({ icon: Icon, href, label, className }) => (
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

              ${className}
            `}
          >
            <Icon />
          </Link>
        ))}
      </div>
    </>
  );
}

function DecorativeImages() {
  return (
    <>
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          z-20
          hidden

          sm:-right-[6px]
          sm:-top-[38px]
          sm:block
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
          src="/flowers.png"
          alt=""
          width={420}
          height={420}
          className="h-auto w-full object-contain"
        />
      </div>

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
          src="/chocolates.png"
          alt=""
          width={440}
          height={440}
          className="h-auto w-full object-contain"
        />
      </div>
    </>
  );
}
