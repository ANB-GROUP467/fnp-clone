import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <Link
      href="#"
      className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#254F46] text-3xl sm:bottom-8 sm:right-7 sm:h-[70px] sm:w-[70px] sm:text-[39px] text-white shadow-xl transition hover:-translate-y-2 hover:scale-105 hover:bg-[#173F36] [&>svg]:fill-white [&>svg]:text-white"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </Link>
  );
}
