"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { productsUrl } from "../../../utils/links";

const menuItems = [
  {
    label: "All gifts",
    href: productsUrl({ category: "all" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/19487f0c-6d40-45fd-83d2-f7c21b6dd951.jpeg?tr=w-88,q-70,f-webp,c-maintain_ratio",
    match: ["/products/all"],
  },
  {
    label: "Birthday",
    href: productsUrl({ occasion: "birthday" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/e67b39a8-4e1c-49c4-a67f-156c7bf696a1.jpeg?tr=w-88,q-70,f-webp,c-maintain_ratio",
    match: ["birthday"],
  },
  {
    label: "Gift Sets",
    href: productsUrl({ category: "gift-sets" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/48724b18-bdfc-475a-850e-ddd2b6556333.jpeg?tr=w-88,q-70,f-webp,c-maintain_ratio",
    match: ["gift-sets"],
  },
  {
    label: "Flowers",
    href: productsUrl({ category: "flowers" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/48724b18-bdfc-475a-850e-ddd2b6556333.jpeg?tr=w-88,q-70,f-webp,c-maintain_ratio",
    match: ["/products/flowers"],
  },
  {
    label: "Cakes",
    href: productsUrl({ category: "cakes" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/b6277830-bf0e-484f-a6e6-3b64890f4dac.avif",
    match: ["/products/cakes"],
  },
  {
    label: "Chocolates",
    href: productsUrl({ category: "chocolates" }),
    image:
      "https://static-assets-prod.fnp.qa .qa/images/homepage/7c21a21a-b4ad-432a-92ef-28575a09e109.avif",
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
      className="
        border-b
        border-[#E9EAEC]
        bg-white
        py-3
        shadow-[0_3px_8px_rgba(0,0,0,0.06)]
        md:hidden
      "
    >
      <div
        className="
          flex
          w-full
          snap-x
          snap-mandatory
          items-center
          gap-2.5
          overflow-x-auto
          px-4
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {menuItems.map((item) => {
          const { label, href, image } = item;

          const active = isItemActive(item);

          return (
            <Link
              key={label}
              href={href}
              className={`
                flex
                h-[54px]
                shrink-0
                snap-start
                items-center
                gap-2.5
                whitespace-nowrap
                rounded-[25px]
                border
                px-3
                pr-4
                text-[15px]
                font-medium
                text-[#172033]
                transition
                active:scale-[0.98]

                ${
                  active
                    ? "border-[#9CBD45] bg-[#FBFDEA]"
                    : "border-[#E1E4E8] bg-[#F8F9FA]"
                }
              `}
            >
              {/* Category Image */}
              <span
                className={`
                  relative
                  h-9
                  w-9
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border
                  transition

                  ${
                    active
                      ? "border-[#C8DB87] bg-[#EEF5D8]"
                      : "border-[#E7EAED] bg-white"
                  }
                `}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="36px"
                  className="
                    object-cover
                    transition-transform
                    duration-300
                  "
                />
              </span>

              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
