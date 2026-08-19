"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";
import { createCategorySlug } from "./HeaderComponents";

const SUBCATEGORY_ROUTES = {
  Graduation: {
    "All Graduation Gifts": "/products/graduation",
  },
  "Gift Sets": {
    "All Gift Sets": "/products/gift-sets",
  },
  Flowers: {
    "All Flowers": "/products/flowers",
    Bouquets: "/products/flowers?subcategory=flower-bouquets",
  },
  Cakes: {
    "All Cakes": "/products/cakes",
    Birthday: "/products/cakes?subcategory=birthday-cakes",
    "Picture Cakes": "/products/cakes?subcategory=photo-cakes",
  },
  Birthday: {
    "All Birthday Gifts": "/products/birthday",
  },
  Perfumes: {
    "All Perfumes": "/products/perfumes",
  },
  Personalised: {
    "All Personalised Gifts": "/products/personalised",
  },
};

const VALID_SUBCATEGORIES = {
  graduation: [
    "graduation-flowers",
    "graduation-cakes",
    "graduation-gift-sets",
  ],
  "gift-sets": ["flowers-and-chocolates", "gourmet-hampers", "new-baby-gifts"],
  flowers: ["flower-bouquets", "flower-boxes", "roses"],
  cakes: [
    "birthday-cakes",
    "chocolate-cakes",
    "photo-cakes",
    "red-velvet-cakes",
  ],
  birthday: ["birthday-flowers", "birthday-chocolates"],
  perfumes: ["perfumes-for-her"],
  personalised: ["personalised-mugs"],
  "more-gifts": ["chocolates"],
};

function getLinkLabel(link) {
  if (typeof link === "string") return link;
  return link?.label || link?.name || link?.title || "";
}

function getLinkHref(category, link) {
  if (typeof link === "object" && link?.href) {
    return link.href;
  }

  const label = getLinkLabel(link);
  const categorySlug = createCategorySlug(category);
  const mappedHref = SUBCATEGORY_ROUTES[category]?.[label];

  if (mappedHref) {
    return mappedHref;
  }
  if (/^all\b/i.test(label.trim())) {
    return `/products/${categorySlug}`;
  }

  const subcategorySlug = createCategorySlug(label);
  const validSubcategories = VALID_SUBCATEGORIES[categorySlug];

  if (validSubcategories?.includes(subcategorySlug)) {
    return `/products/${categorySlug}?subcategory=${subcategorySlug}`;
  }
  return `/products/${categorySlug}`;
}

export default function DesktopCategoryNav({
  menuData,
  activeMenu,
  onSetActiveMenu,
}) {
  const router = useRouter();
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [menuTop, setMenuTop] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeMenu) {
      return undefined;
    }

    function updateMenuPosition() {
      if (!navRef.current) {
        return;
      }

      const rect = navRef.current.getBoundingClientRect();

      setMenuTop(rect.bottom);
    }

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition);
    };
  }, [activeMenu]);

  function handleNavMouseLeave(event) {
    const nextElement = event.relatedTarget;
    if (nextElement instanceof Node && menuRef.current?.contains(nextElement)) {
      return;
    }
    onSetActiveMenu(null);
  }

  function handleMenuMouseLeave(event) {
    const nextElement = event.relatedTarget;

    if (nextElement instanceof Node && navRef.current?.contains(nextElement)) {
      return;
    }
    onSetActiveMenu(null);
  }

  function handleSubcategoryClick(event, href) {
    event.preventDefault();
    onSetActiveMenu(null);
    router.push(href);
  }

  return (
    <>
      <nav
        ref={navRef}
        className="relative z-[500] hidden bg-white md:block"
        onMouseLeave={handleNavMouseLeave}
      >
        <div className="mx-auto flex max-w-[1820px] items-center overflow-x-auto px-4 sm:px-6 lg:justify-between lg:px-8 [&::-webkit-scrollbar]:hidden">
          {Object.keys(menuData).map((item) => {
            const isActive = activeMenu === item;

            return (
              <div
                key={item}
                onMouseEnter={() => onSetActiveMenu(item)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-[14px] font-semibold transition-colors sm:text-[15px] ${
                  isActive
                    ? "border-[#16443f] text-[#16443f]"
                    : "border-transparent text-slate-900"
                }`}
              >
                <Link
                  href={`/products/${createCategorySlug(item)}`}
                  className="whitespace-nowrap font-semibold transition-colors hover:text-[#16443f]"
                >
                  {item}
                </Link>

                <FiChevronDown
                  aria-hidden="true"
                  className={`shrink-0 text-[15px] transition-transform duration-200 ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </div>
            );
          })}
        </div>
      </nav>

      {mounted &&
        activeMenu &&
        menuData[activeMenu] &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 bottom-0 z-[9998] hidden bg-black/45 md:block"
              style={{
                top: `${menuTop}px`,
              }}
            />

            <div
              ref={menuRef}
              data-header-dropdown
              onMouseLeave={handleMenuMouseLeave}
              className="fixed inset-x-0 z-[9999] hidden border-y border-slate-200 bg-white shadow-[0_18px_30px_rgba(15,23,42,0.12)] md:block"
              style={{
                top: `${menuTop}px`,
              }}
            >
              <div className="mx-auto grid max-h-[70vh] min-h-64 max-w-[1820px] grid-cols-1 gap-x-10 gap-y-7 overflow-y-auto px-5 py-7 sm:grid-cols-2 sm:px-7 md:grid-cols-3 lg:grid-cols-4 lg:px-10">
                {menuData[activeMenu].map((column) => (
                  <div key={column.title}>
                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-[#43536b]">
                      {column.title}
                    </h3>

                    <div className="space-y-1">
                      {column.links.map((link) => {
                        const label = getLinkLabel(link);
                        const href = getLinkHref(activeMenu, link);

                        return (
                          <Link
                            key={label}
                            href={href}
                            onClick={(event) =>
                              handleSubcategoryClick(event, href)
                            }
                            className="block rounded-lg py-2 font-semibold text-[#173f36] transition hover:translate-x-1 hover:text-[#16443f]"
                          >
                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
