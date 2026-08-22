import Link from "next/link";
import { FiBookOpen, FiChevronRight } from "react-icons/fi";

export default function AddressBookLink() {
  return (
    <Link
      href="/account/address-book"
      className="mb-2 flex items-center justify-between border-b border-[#EFEAE0] py-4"
    >
      <div className="flex items-center gap-3">
        <FiBookOpen className="text-2xl text-[#173F36]" />
        <span className="text-[15px] font-medium text-[#10182c]">
          Address Book
        </span>
      </div>
      <FiChevronRight className="text-lg text-[#10182c]" />
    </Link>
  );
}
