"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

export default function MobileContactHeader() {
  const router = useRouter();

  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-[54px] items-center gap-2 bg-white px-3 sm:h-[60px] sm:px-5 md:hidden">
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Go back"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95 sm:h-9 sm:w-9"
      >
        <FiArrowLeft
          aria-hidden="true"
          className="text-[17px] sm:text-[18px]"
        />
      </button>

      <span className="text-[16px] font-bold leading-none text-[#10182c] sm:text-[18px]">
        Contact Us
      </span>
    </header>
  );
}
