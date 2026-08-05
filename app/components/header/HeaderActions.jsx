"use client";

import { FiShoppingBag, FiUser } from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";

export default function HeaderActions({ mobile = false }) {
  const { cartCount, openCart, openLogin } = useShop();

  const buttonClass = mobile
    ? "relative grid h-9 w-9 place-items-center rounded-full border border-[#ddd3b8] bg-white text-lg text-[#53647d]"
    : "relative grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-[#c89a54] hover:text-[#c89a54]";

  return (
    <>
      <button
        type="button"
        onClick={openCart}
        aria-label={`Open cart with ${cartCount} items`}
        className={buttonClass}
      >
        <FiShoppingBag />
        {cartCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#768600] px-1 text-[10px] font-bold text-white">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </button>

      {!mobile && (
        <button
          type="button"
          onClick={openLogin}
          aria-label="Open login"
          className={buttonClass}
        >
          <FiUser />
        </button>
      )}
    </>
  );
}
