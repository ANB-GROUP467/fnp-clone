"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiChevronRight,
  FiUser,
  FiHeart,
  FiBookOpen,
  FiLock,
  FiFileText,
  FiInfo,
  FiHelpCircle,
  FiMail,
} from "react-icons/fi";
import { FaBox, FaWhatsapp } from "react-icons/fa";
import { SiMeta, SiInstagram, SiTiktok } from "react-icons/si";
import CurrencyDropdown from "../components/header/Currencydropdown";
import { currencies as CURRENCIES } from "../data/headerData";
import CelebrateBanner from "../components/CelebrateBanner";
import MobileBottomNav from "../components/header/mobile/MobileBottomNav";
import { useShop } from "../components/context/ShopContext";

export default function AccountPage() {
  const { openLogin } = useShop();

  const isLoggedIn = false;
  const user = null;

  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const quickActions = [
    {
      label: "Orders",
      icon: FaBox,
      onClick: openLogin,
      iconClass: "text-[#D6A65C]",
    },
    {
      label: "Wishlist",
      icon: FiHeart,
      onClick: openLogin,
      iconClass: "text-red-500",
    },
    {
      label: "Chat support",
      icon: FaWhatsapp,
      href: "https://wa.me/966000000000",
      iconClass: "text-[#173F36]",
    },
  ];

  const legalLinks = [
    { label: "Privacy Policy", icon: FiLock, href: "/privacy-policy" },
    { label: "Terms & Condition", icon: FiFileText, href: "/terms-conditions" },
    { label: "About Us", icon: FiInfo, href: "/about-us" },
    { label: "FAQs", icon: FiHelpCircle, href: "/faqs" },
    { label: "Contact Us", icon: FiMail, href: "/contact-us" },
  ];

  return (
    <div className="min-h-screen bg-white pb-28">
      <div className="bg-[#173F36] px-4 pb-16 pt-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Account</h1>

          <div className="account-currency-dropdown">
            <CurrencyDropdown
              currencies={CURRENCIES}
              currency={currency}
              isOpen={isCurrencyOpen}
              onToggle={() => setIsCurrencyOpen((prev) => !prev)}
              onSelect={(item) => {
                setCurrency(item);
                setIsCurrencyOpen(false);
              }}
              triggerClassName="!text-white !border-white/40"
            />
          </div>
        </div>
      </div>

      <div className="relative -mt-10 rounded-t-[28px] bg-white px-4 pt-4">
        {isLoggedIn ? (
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
        ) : (
          <button
            type="button"
            onClick={openLogin}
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
        )}

        <div className="mb-2 grid grid-cols-3 gap-2 border-b border-[#EFEAE0] py-4">
          {quickActions.map(
            ({ label, icon: Icon, href, onClick, iconClass }) =>
              onClick ? (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  className="flex flex-col items-center justify-center gap-2 text-center"
                >
                  <Icon
                    className={`text-3xl ${iconClass ?? "text-[#173F36]"}`}
                  />

                  <span className="text-xs font-semibold text-[#10182c]">
                    {label}
                  </span>
                </button>
              ) : (
                <Link
                  key={label}
                  href={href}
                  className="flex flex-col items-center justify-center gap-2 text-center"
                >
                  <Icon
                    className={`text-3xl ${iconClass ?? "text-[#173F36]"}`}
                  />

                  <span className="text-xs font-semibold text-[#10182c]">
                    {label}
                  </span>
                </Link>
              ),
          )}
        </div>

        {isLoggedIn && (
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
        )}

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

        <div className="mb-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#E3DED2]" />

          <span className="flex items-center gap-1.5 text-xs font-bold tracking-[0.15em] text-[#62728c]">
            FOLLOW US ON
          </span>

          <span className="h-px flex-1 bg-[#E3DED2]" />
        </div>

        <div className="mb-6 flex items-center justify-center gap-4">
          <Link
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Meta"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#F3F5F7] text-lg text-[#10182c] transition hover:bg-[#173F36] hover:text-white"
          >
            <SiMeta />
          </Link>

          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#F3F5F7] text-lg text-[#10182c] transition hover:bg-[#173F36] hover:text-white"
          >
            <SiInstagram />
          </Link>

          <Link
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on TikTok"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#F3F5F7] text-lg text-[#10182c] transition hover:bg-[#173F36] hover:text-white"
          >
            <SiTiktok />
          </Link>
        </div>

        <CelebrateBanner />
      </div>
      <MobileBottomNav />
    </div>
  );
}
