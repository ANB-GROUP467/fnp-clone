import Link from "next/link";
import { FiUser, FiChevronRight } from "react-icons/fi";

export default function ProfileLink({ isLoggedIn, user, onLogin }) {
  if (isLoggedIn) {
    return (
      <Link
        href="/account/profile"
        className="mb-2 flex items-center justify-between border-b border-[#EFEAE0] py-4"
      >
        <div className="flex items-center gap-3">
          <FiUser className="text-2xl text-[#173F36]" />
          <span className="text-[15px] font-medium text-[#10182c]">
            Hi, {user?.name ?? "there"}
          </span>
        </div>
        <FiChevronRight className="text-lg text-[#10182c]" />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onLogin}
      className="mb-2 flex w-full items-center justify-between border-b border-[#EFEAE0] py-4 text-left"
    >
      <div className="flex items-center gap-3">
        <FiUser className="text-2xl text-[#173F36]" />
        <span className="text-[15px] font-medium text-[#10182c]">
          Login to your account
        </span>
      </div>
      <FiChevronRight className="text-lg text-[#10182c]" />
    </button>
  );
}
