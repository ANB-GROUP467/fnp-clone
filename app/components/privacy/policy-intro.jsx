import Link from "next/link";
import { SUPPORT_EMAIL } from "../../data/privacy-policy-content";

export default function PolicyIntro() {
  return (
    <>
      <p className="mb-10 text-[13px] font-medium leading-6 text-[#40516b] sm:mb-11 sm:text-[14px]">
        Your Trust Matters – Our Commitment to Protecting Your Information
      </p>

      <div className="space-y-3 text-[12px] font-normal leading-[1.58] text-[#33445f] sm:text-[13px]">
        <p>
          Please read this Privacy Policy carefully to understand how we use and
          protect your delivery information. We will not share your delivery
          information with anyone except as described in this policy. This
          Privacy Policy may change at any time without prior notice. Please
          review this policy regularly to ensure you are aware of any changes.
        </p>

        <p>
          By using the Website, you agree to be bound by the terms and
          conditions of this Privacy Policy. If you do not agree, please do not
          use or access our site.
        </p>

        <p>
          By using the Website, you expressly consent to our use and disclosure
          of your delivery information in accordance with this Privacy Policy.
        </p>

        <p>
          This policy is incorporated into the terms and conditions that govern
          your use of the website. Please direct any questions regarding this
          policy to{" "}
          <Link
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-medium text-[#17233c] underline underline-offset-2 hover:text-[#16443f]"
          >
            {SUPPORT_EMAIL}
          </Link>
          .
        </p>
      </div>
    </>
  );
}
