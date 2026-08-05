"use client";

import Link from "next/link";
import { CategoryLink, createCategorySlug } from "./HeaderComponents";
import { FiChevronDown } from "react-icons/fi";

export default function DesktopCategoryNav({
  menuData,
  activeMenu,
  onSetActiveMenu,
}) {
  return (
    <nav
      className="relative hidden lg:block"
      onMouseLeave={() => onSetActiveMenu(null)}
    >
      <div className="mx-auto flex max-w-[1820px] items-center justify-between overflow-x-auto px-8">
        {Object.keys(menuData).map((item) => (
          <div
            key={item}
            onMouseEnter={() => onSetActiveMenu(item)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-[15px] transition ${
              activeMenu === item
                ? "border-[#16443f] text-[#16443f]"
                : "border-transparent text-slate-900"
            }`}
          >
            <Link
              href={`/products/${createCategorySlug(item)}`}
              className="hover:text-[#16443f]"
            >
              {item}
            </Link>

            <FiChevronDown
              className={`transition ${activeMenu === item ? "rotate-180" : ""}`}
            />
          </div>
        ))}
      </div>

      {activeMenu && menuData[activeMenu] && (
        <div className="absolute left-0 top-full z-[80] w-full border-y border-slate-200 bg-white shadow-[0_18px_30px_rgba(15,23,42,0.12)]">
          <div className="mx-auto grid min-h-64 max-w-[1820px] grid-cols-2 gap-10 px-10 py-7 md:grid-cols-3 lg:grid-cols-4">
            {menuData[activeMenu].map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 text-sm font-bold tracking-widest text-slate-600">
                  {column.title}
                </h3>

                <div className="space-y-1">
                  {column.links.map((link) => (
                    <CategoryLink
                      key={link}
                      category={activeMenu}
                      subcategory={link}
                      onClick={() => onSetActiveMenu(null)}
                      className="block rounded-lg py-2 text-slate-700 transition hover:translate-x-1 hover:text-[#16443f]"
                    >
                      {link}
                    </CategoryLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
