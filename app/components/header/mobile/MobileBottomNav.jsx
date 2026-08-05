"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGrid, FiUser } from "react-icons/fi";
import logo from "../../../../public/logo.png.jpeg";

const navigationItems = [
  {
    label: "Home",
    href: "/homepage",
    type: "home",
    image: logo,
  },
  {
    label: "Categories",
    href: "/mobile-categories",
    type: "categories",
    Icon: FiGrid,
  },
  {
    label: "Account",
    href: "/profile",
    type: "account",
    Icon: FiUser,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  function isActive(item) {
    if (item.type === "home") {
      return pathname === "/" || pathname === "/homepage";
    }

    if (item.type === "categories") {
      return pathname.startsWith("/mobile");
    }

    if (item.type === "account") {
      return pathname.startsWith("/account");
    }

    return false;
  }

  return (
    <nav
      aria-label="Mobile navigation"
      className="
        fixed inset-x-0 bottom-0 z-[140]
        border-t border-[#E4E7EC]
        bg-white/95
        pb-[env(safe-area-inset-bottom)]
        shadow-[0_-4px_18px_rgba(15,23,42,0.08)]
        backdrop-blur-md
        md:hidden
      "
    >
      <div className="mx-auto grid h-[68px] w-full max-w-[520px] grid-cols-3 items-stretch">
        {navigationItems.map((item) => {
          const { label, href, type, Icon, image } = item;
          const active = isActive(item);

          return (
            <Link
              key={type}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`
                relative flex h-full min-w-0 flex-col
                items-center justify-center gap-[3px]
                transition duration-200 active:scale-95
                ${active ? "text-[#78951D]" : "text-[#667085]"}
              `}
            >
              {active && (
                <span
                  className="
                    absolute left-1/2 top-0
                    h-[3px] w-11
                    -translate-x-1/2
                    rounded-b-full
                    bg-[#78951D]
                  "
                />
              )}

              <span className="flex h-8 w-8 shrink-0 items-center justify-center">
                {type === "home" ? (
                  <span
                    className={`
                      relative block h-7 w-7 overflow-hidden rounded-full
                      border bg-black transition
                      ${
                        active
                          ? "border-[#78951D] ring-2 ring-[#78951D]/15"
                          : "border-[#D0D5DD]"
                      }
                    `}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="28px"
                      className="
                        scale-[1.12]
                        object-cover
                        object-[50%_18%]
                      "
                    />
                  </span>
                ) : (
                  <Icon
                    aria-hidden="true"
                    className={`
                      h-[27px] w-[27px]
                      ${active ? "stroke-[2.2]" : "stroke-[1.7]"}
                    `}
                  />
                )}
              </span>

              <span
                className={`
                  truncate text-center text-[11px] leading-none
                  sm:text-[12px]
                  ${active ? "font-semibold" : "font-medium"}
                `}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
