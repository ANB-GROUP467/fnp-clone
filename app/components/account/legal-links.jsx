import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { legalLinks } from "../../data/account-page-data";

export default function LegalLinks() {
  return (
    <div className="mb-6">
      {legalLinks.map(({ label, icon: Icon, href }) => (
        <Link
          key={label}
          href={href}
          className="flex items-center justify-between border-b border-[#EFEAE0] py-4"
        >
          <div className="flex items-center gap-3">
            <Icon className="text-2xl text-[#173F36]" />
            <span className="text-[15px] font-medium text-[#10182c]">
              {label}
            </span>
          </div>
          <FiChevronRight className="text-lg text-[#10182c]" />
        </Link>
      ))}
    </div>
  );
}
