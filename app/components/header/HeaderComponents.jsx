"use client";

import Image from "next/image";
import Link from "next/link";
import brandLogo from "../../../public/logo.png.jpeg";

export function CountryFlag({
  code = "sa",
  name = "Saudi Arabia",
  className = "",
}) {
  return (
    <Image
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={name}
      width={80}
      height={54}
      unoptimized
      className={`rounded-md object-cover ${className}`}
    />
  );
}

export function BrandLogo({ compact = false }) {
  return (
    <Link
      href="/"
      aria-label="لمسة لطف - الصفحة الرئيسية"
      className="flex shrink-0 items-center gap-3"
    >
      <Image
        src={brandLogo}
        alt="شعار لمسة لطف"
        priority
        sizes={compact ? "48px" : "64px"}
        className={`${compact ? "h-11 w-11" : "h-16 w-16"} rounded-full object-cover`}
      />
      <span
        dir="rtl"
        className={`${compact ? "text-xl" : "text-2xl"} whitespace-nowrap font-bold text-[#16443f]`}
      >
        لمسة لطف
      </span>
    </Link>
  );
}

export function createCategorySlug(value = "") {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function CategoryLink({
  category,
  subcategory,
  className,
  onClick,
  children,
}) {
  return (
    <Link
      href={`/products/${createCategorySlug(category)}?subcategory=${createCategorySlug(
        subcategory,
      )}`}
      onClick={onClick}
      className={className}
    >
      {children}
    </Link>
  );
}
