import Link from "next/link";

export default function FooterTextLink({ href, children }) {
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
