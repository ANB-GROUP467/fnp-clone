import Link from "next/link";

import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const iconWrapperClassName = `
  flex
  h-6
  w-6
  shrink-0
  items-center
  justify-center
  rounded-md
  bg-[#FFD99E]
`;

export default function ContactInfo() {
  return (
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
      <Address />

      <ContactLink href="mailto:support@Touch of kindness .sa" icon={FiMail}>
        E-mail: support@Touch of kindness .sa
      </ContactLink>

      <ContactLink href="tel:+966115201376" icon={FiPhone}>
        Phone number: +966115201376
      </ContactLink>
    </div>
  );
}

function Address() {
  return (
    <div className="flex items-start gap-2 sm:items-center">
      <span className={iconWrapperClassName}>
        <FiMapPin className="h-3.5 w-3.5" />
      </span>

      <p className="leading-5 text-slate-900">
        Address 1: 3813 Muhammad Ali Janah Street - Al Shuhada District - Riyadh
      </p>
    </div>
  );
}

function ContactLink({ href, icon: Icon, children }) {
  return (
    <Link
      href={href}
      className="
        flex
        items-center
        gap-2
        transition-colors
        duration-200
        hover:text-[#B98B4B]
      "
    >
      <span className={iconWrapperClassName}>
        <Icon className="h-3.5 w-3.5" />
      </span>

      <span className="leading-5 text-slate-900">{children}</span>
    </Link>
  );
}
