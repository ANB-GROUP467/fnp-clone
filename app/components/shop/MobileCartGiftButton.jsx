"use client";

import Link from "next/link";
import { FiGift } from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";

export default function MobileCartGiftButton() {
  const { cartCount, hydrated } = useShop();

  if (!hydrated || cartCount <= 0) {
    return null;
  }

  return (
    <Link
      href="/cart"
      aria-label={`Open cart with ${cartCount} ${
        cartCount === 1 ? "item" : "items"
      }`}
      className="fixed bottom-[90px] right-4 z-[100] grid h-[68px] w-[68px] place-items-center rounded-[18px] bg-[#173f36] shadow-[0_5px_16px_rgba(0,0,0,0.25)] active:scale-95 md:hidden"
    >
      <FiGift
        aria-hidden="true"
        className="text-[32px] text-white"
        strokeWidth={2}
      />

      <span className="absolute -right-1 -top-2 grid min-h-[28px] min-w-[28px] place-items-center rounded-full bg-white px-1 text-[13px] font-semibold leading-none text-[#173f36] shadow-sm">
        {cartCount > 99 ? "99+" : cartCount}
      </span>
    </Link>
  );
}
