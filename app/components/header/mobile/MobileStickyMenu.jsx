"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGift, FiHeart, FiPackage, FiShoppingBag } from "react-icons/fi";
import { FaBirthdayCake } from "react-icons/fa";
import { productsUrl } from "../../../utils/links";

const menuItems = [
  {
    label: "All gifts",
    href: productsUrl({ category: "all" }),
    Icon: FiGift,
    match: ["/products/all"],
  },
  {
    label: "Birthday",
    href: productsUrl({ occasion: "birthday" }),
    Icon: FaBirthdayCake,
    match: ["birthday"],
  },
  {
    label: "Gift Sets",
    href: productsUrl({ category: "gift-sets" }),
    Icon: FiHeart,
    match: ["gift-sets"],
  },
  {
    label: "Flowers",
    href: productsUrl({ category: "flowers" }),
    Icon: FiShoppingBag,
    match: ["/products/flowers"],
  },
  {
    label: "Cakes",
    href: productsUrl({ category: "cakes" }),
    Icon: FaBirthdayCake,
    match: ["/products/cakes"],
  },
  {
    label: "Chocolates",
    href: productsUrl({ category: "chocolates" }),
    Icon: FiPackage,
    match: ["/products/chocolates"],
  },
];

export default function MobileStickyMenu() {
  const pathname = usePathname();

  function isItemActive(item) {
    if (
      item.label === "All gifts" &&
      (pathname === "/" || pathname === "/homepage")
    ) {
      return true;
    }

    return item.match.some((value) => pathname.includes(value));
  }

  return (
    <nav
      aria-label="Mobile gift categories"
      className="border-b border-[#E9EAEC] bg-white py-3 shadow-[0_3px_8px_rgba(0,0,0,0.06)] md:hidden"
    >
      <div
        className="
          flex w-full snap-x snap-mandatory items-center gap-2.5
          overflow-x-auto px-4
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {menuItems.map(({ label, href, Icon, ...item }) => {
          const active = isItemActive({
            label,
            href,
            Icon,
            ...item,
          });

          return (
            <Link
              key={label}
              href={href}
              className={`
                flex h-[54px] shrink-0 snap-start items-center gap-2.5
                rounded-[25px] border px-4 text-[15px] font-medium
                whitespace-nowrap transition active:scale-[0.98]
                ${
                  active
                    ? "border-[#9CBD45] bg-[#FBFDEA] text-[#172033]"
                    : "border-[#E1E4E8] bg-[#F8F9FA] text-[#172033]"
                }
              `}
            >
              <span
                className={`
                  grid h-8 w-8 shrink-0 place-items-center rounded-full
                  ${
                    active
                      ? "bg-[#EEF5D8] text-[#78951D]"
                      : "bg-white text-[#7B8794]"
                  }
                `}
              >
                <Icon className="text-[18px]" aria-hidden="true" />
              </span>

              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
