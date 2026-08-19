"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

export default function MobileBackHeader() {
  const router = useRouter();

  return (
    <header className="md:hidden items-center gap-2 px-3 sm:flex sm:h-[60px] sm:px-5 fixed">
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="Go back"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95"
      >
        <FiArrowLeft aria-hidden="true" className="text-[18px]" />
      </button>
    </header>
  );
}
