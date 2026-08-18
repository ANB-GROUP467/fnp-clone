import Image from "next/image";
import Link from "next/link";

import { paymentIcons } from "../../data/footerData";

export default function FooterBottom() {
  return (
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
      <Copyright />

      <LegalLinks />

      <PaymentMethods />
    </div>
  );
}

function Copyright() {
  return (
    <p>Copyright © 2026 www.Touch of kindness .sa. All rights reserved.</p>
  );
}

function LegalLinks() {
  const linkClassName = `
    transition-colors
    duration-200
    hover:text-[#B98B4B]
  `;

  return (
    <div className="flex flex-wrap items-center justify-center gap-1">
      <Link href="/terms-conditions" className={linkClassName}>
        Terms &amp; Conditions
      </Link>

      <span aria-hidden="true">|</span>

      <Link href="/privacy-policy" className={linkClassName}>
        Privacy Policy
      </Link>
    </div>
  );
}

function PaymentMethods() {
  return (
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
      {paymentIcons.map((payment, index) => {
        if (payment.text) {
          return (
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
          );
        }

        return (
          <Image
            key={`${payment.alt}-${index}`}
            src={payment.src}
            alt={payment.alt}
            width={36}
            height={24}
            unoptimized
            className="h-5 w-auto"
          />
        );
      })}
    </div>
  );
}
