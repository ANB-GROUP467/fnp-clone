"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Go back"
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95 sm:hidden"
    >
      <FiArrowLeft aria-hidden="true" className="text-[17px]" />
    </button>
  );
}
