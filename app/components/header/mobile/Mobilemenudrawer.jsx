"use client";

import Link from "next/link";
import {
  BrandLogo,
  CountryFlag,
  createCategorySlug,
} from "../HeaderComponents";
import { FiChevronDown, FiX } from "react-icons/fi";

export default function MobileMenuDrawer({
  isOpen,
  onClose,
  country,
  city,
  menuData,
  activeMenu,
  onSetActiveMenu,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] lg:hidden">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      <aside
        data-mobile-menu
        className="absolute right-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <BrandLogo compact />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-xl"
          >
            <FiX />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-2 rounded-xl bg-slate-100 p-3">
          <CountryFlag
            code={country.code}
            name={country.name}
            className="h-6 w-9"
          />
          <span className="font-semibold">{city}</span>
        </div>

        {Object.keys(menuData).map((item) => (
          <div key={item} className="border-b border-slate-200">
            <button
              type="button"
              onClick={() =>
                onSetActiveMenu((current) => (current === item ? null : item))
              }
              className="flex w-full items-center justify-between py-4 font-semibold"
            >
              <span>{item}</span>

              <FiChevronDown
                className={`transition ${activeMenu === item ? "rotate-180" : ""}`}
              />
            </button>

            {activeMenu === item && (
              <div className="mb-4 rounded-xl bg-slate-50 p-3">
                {menuData[item].flatMap((column) =>
                  column.links.map((link) => (
                    <Link
                      key={`${column.title}-${link}`}
                      href={`/products/${createCategorySlug(
                        item,
                      )}?subcategory=${encodeURIComponent(
                        createCategorySlug(link),
                      )}`}
                      onClick={() => {
                        onSetActiveMenu(null);
                        onClose();
                      }}
                      className="block rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-white hover:text-[#16443f]"
                    >
                      {link}
                    </Link>
                  )),
                )}
              </div>
            )}
          </div>
        ))}
      </aside>
    </div>
  );
}
