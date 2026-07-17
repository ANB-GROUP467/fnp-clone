"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import brandLogo from "../../public/logo.png.jpeg";
import {
  FiChevronDown,
  FiGlobe,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";

const cities = [
  "Riyadh",
  "Jeddah",
  "Mecca",
  "Khobar",
  "Dammam",
  "Madinah",
  "Taif",
  "Tabuk",
  "Jubail",
  "Abha",
];

const currencies = [
  { code: "SAR", symbol: "ر.س" },
  { code: "AED", symbol: "د.إ" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
];

const menuData = {
  Graduation: [
    {
      title: "GRADUATION GIFTS",
      links: [
        "All Graduation Gifts",
        "Graduation Flowers",
        "Graduation Cakes",
        "Graduation Gift Sets",
        "Graduation Balloons",
      ],
    },
    {
      title: "GIFTS FOR GRADUATES",
      links: [
        "Gifts For Her",
        "Gifts For Him",
        "Graduation Chocolates",
        "Graduation Perfumes",
      ],
    },
  ],

  "Gift Sets": [
    {
      title: "BY GIFT SETS TYPE",
      links: [
        "All Gift Sets",
        "Flowers & Cakes",
        "Flowers & Chocolates",
        "Flowers & Money",
        "Flowers & Balloons",
      ],
    },
    {
      title: "BRANDED GIFT SETS",
      links: [
        "All Branded Gift Sets",
        "Flowers & Perfumes",
        "Flowers & Jewellery",
        "Flowers & Watches",
      ],
    },
    {
      title: "EDIBLE BRAND SETS",
      links: [
        "With Patchi",
        "With Bostani",
        "With Aani & Dani",
        "With Venchi",
        "With Bateel",
        "Ferrero Rocher",
        "With Feel Good Tea",
      ],
    },
  ],

  Flowers: [
    {
      title: "SHOP FLOWERS",
      links: [
        "All Flowers",
        "Flower Bouquets",
        "Flower Boxes",
        "Luxury Flowers",
        "Same Day Flowers",
      ],
    },
    {
      title: "BY FLOWER",
      links: ["Roses", "Lilies", "Tulips", "Orchids", "Sunflowers"],
    },
    {
      title: "BY COLOUR",
      links: ["Red Flowers", "Pink Flowers", "White Flowers", "Purple Flowers"],
    },
  ],

  Cakes: [
    {
      title: "SHOP CAKES",
      links: [
        "All Cakes",
        "Birthday Cakes",
        "Chocolate Cakes",
        "Photo Cakes",
        "Designer Cakes",
      ],
    },
    {
      title: "KIDS CAKES",
      links: [
        "Dinosaur Cakes",
        "Frozen Cakes",
        "Hello Kitty Cakes",
        "Minecraft Cakes",
      ],
    },
  ],

  Birthday: [
    {
      title: "BIRTHDAY GIFTS",
      links: [
        "All Birthday Gifts",
        "Birthday Flowers",
        "Birthday Cakes",
        "Birthday Gift Sets",
        "Birthday Balloons",
      ],
    },
    {
      title: "GIFTS BY RECIPIENT",
      links: ["For Her", "For Him", "For Mother", "For Father", "For Kids"],
    },
  ],

  Perfumes: [
    {
      title: "PERFUMES",
      links: [
        "All Perfumes",
        "Perfumes For Her",
        "Perfumes For Him",
        "Luxury Perfumes",
        "Perfume Gift Sets",
      ],
    },
  ],

  Brands: [
    {
      title: "CHOCOLATE BRANDS",
      links: ["Patchi", "Bostani", "Aani & Dani", "Venchi", "Bateel"],
    },
    {
      title: "OTHER BRANDS",
      links: ["Feel Good Tea", "Ferrero Rocher", "Titan Watches"],
    },
  ],

  Personalised: [
    {
      title: "PERSONALISED GIFTS",
      links: [
        "Personalised Mugs",
        "Personalised Cushions",
        "Personalised Frames",
        "Personalised Chocolates",
        "Personalised Jewellery",
      ],
    },
  ],

  "More Gifts": [
    {
      title: "MORE GIFTS",
      links: [
        "Chocolates",
        "Jewellery",
        "Watches",
        "Fruit Baskets",
        "Plants",
        "Balloons",
      ],
    },
  ],

  Occasions: [
    {
      title: "SPECIAL OCCASIONS",
      links: [
        "Anniversary",
        "Birthday",
        "Congratulations",
        "Get Well Soon",
        "New Born",
        "Thank You",
      ],
    },
  ],
};

const arabicLabels = {
  Graduation: "التخرج",
  "Gift Sets": "مجموعات الهدايا",
  Flowers: "الزهور",
  Cakes: "الكيك",
  Birthday: "عيد الميلاد",
  Perfumes: "العطور",
  Brands: "العلامات التجارية",
  Personalised: "هدايا مخصصة",
  "More Gifts": "المزيد من الهدايا",
  Occasions: "المناسبات",
};

const arabicNavigationLabels = {
  Graduation: "التخرج",
  "Gift Sets": "مجموعات الهدايا",
  Flowers: "الزهور",
  Cakes: "الكيك",
  Birthday: "عيد الميلاد",
  Perfumes: "العطور",
  Brands: "العلامات التجارية",
  Personalised: "هدايا مخصصة",
  "More Gifts": "المزيد من الهدايا",
  Occasions: "المناسبات",
};

const arabicMobileLabels = {
  "All gifts": "كل الهدايا",
  Birthday: "عيد الميلاد",
  "Gift Sets": "مجموعات الهدايا",
  Flowers: "الزهور",
  Cakes: "الكيك",
  Perfumes: "العطور",
};

const mobileCategories = [
  { name: "All gifts", arabic: "كل الهدايا", icon: "🎁" },
  { name: "Birthday", arabic: "عيد الميلاد", icon: "🎂" },
  { name: "Gift Sets", arabic: "مجموعات", icon: "💝" },
  { name: "Flowers", arabic: "الزهور", icon: "💐" },
  { name: "Cakes", arabic: "الكيك", icon: "🍰" },
  { name: "Perfumes", arabic: "العطور", icon: "🌸" },
];

function SaudiFlag({ className = "" }) {
  return (
    <img
      src="https://flagcdn.com/w80/sa.png"
      alt="Saudi Arabia"
      className={`rounded-md object-cover ${className}`}
    />
  );
}

function BrandLogo({ compact = false }) {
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
        className={`${compact ? "text-xl" : "text-2xl"} whitespace-nowrap font-bold text-[#315b49]`}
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

function CategoryLink({ category, subcategory, className, onClick, children }) {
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

export default function SiteHeader() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [dropdown, setDropdown] = useState(null);
  const [city, setCity] = useState("Riyadh");
  const [currency, setCurrency] = useState(currencies[0]);
  const [language, setLanguage] = useState("ar");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [drawer, setDrawer] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);

  const headerRef = useRef(null);
  const isArabic = language === "ar";

  function toggleDropdown(name) {
    setDropdown((current) => (current === name ? null : name));
  }

  function selectLanguage(value) {
    setLanguage(value);
    setDropdown(null);
  }

  useEffect(() => {
    function closeDropdowns(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setDropdown(null);
        setActiveMenu(null);
      }
    }

    document.addEventListener("mousedown", closeDropdowns);

    return () => {
      document.removeEventListener("mousedown", closeDropdowns);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  return (
    <>
      <header
        ref={headerRef}
        className="relative z-50 border-b border-slate-200 bg-white md:sticky md:top-0"
      >
        {/* Desktop header */}
        <div className="mx-auto hidden h-[92px] max-w-[1820px] items-center gap-4 px-5 md:flex lg:px-10">
          <BrandLogo />

          {/* Desktop city */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("city")}
              className="flex h-[72px] min-w-[230px] items-center gap-3 rounded-full bg-slate-100 px-5 text-lg font-semibold transition hover:bg-slate-200"
            >
              <SaudiFlag className="h-7 w-10" />
              <span>{city}</span>

              <FiChevronDown
                className={`transition ${
                  dropdown === "city" ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdown === "city" && (
              <div className="absolute left-0 top-[84px] z-[90] max-h-[600px] w-[425px] overflow-y-auto rounded-[24px] border border-slate-200 bg-white p-7 shadow-2xl">
                <p className="px-3 py-2 text-xs font-bold uppercase text-slate-400">
                  {isArabic ? "اختر مدينة التوصيل" : "Select delivery city"}
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#172033]">
                  Recipient location
                </h2>
                <p className="mt-5 text-lg">Delivery in</p>
                <div className="mt-2 flex items-center gap-4 rounded-2xl border border-slate-300 p-4">
                  <SaudiFlag className="h-12 w-16" />
                  <span className="flex-1 text-xl font-medium">
                    Saudi Arabia
                  </span>
                  <span className="text-2xl">✎</span>
                </div>
                <p className="mt-5 text-lg">Delivery city</p>
                {cities.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      setCity(item);
                      setDropdown(null);
                    }}
                    className={`flex w-full items-center gap-3 border-b border-slate-100 px-3 py-4 text-left transition ${
                      city === item
                        ? "bg-[#f1f6e8] text-[#667900]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop search */}
          <form
            className={`mx-auto flex w-full transition-all duration-300 ${searchFocused ? "max-w-[760px]" : "max-w-[535px]"}`}
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="flex h-12 w-full items-center rounded-full border border-slate-300 bg-white p-1">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#748000] text-lg text-white">
                <FiSearch />
              </span>

              <input
                type="search"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder={
                  isArabic
                    ? "ابحث عن هدايا عيد الميلاد"
                    : "Search 'anniversary gifts' 🌺"
                }
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-lg outline-none"
              />
            </label>
          </form>

          {/* Desktop actions */}
          <div className="ml-auto flex items-center gap-2">
            {/* Currency */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("currency")}
                className="flex h-12 items-center gap-2 rounded-full border border-slate-200 px-4 font-semibold text-slate-600 transition hover:border-[#78821d]"
              >
                <span>{currency.symbol}</span>
                <span>{currency.code}</span>
                <FiChevronDown />
              </button>

              {dropdown === "currency" && (
                <div className="absolute right-0 top-[58px] z-[90] w-48 rounded-2xl border bg-white p-2 shadow-2xl">
                  {currencies.map((item) => (
                    <button
                      type="button"
                      key={item.code}
                      onClick={() => {
                        setCurrency(item);
                        setDropdown(null);
                      }}
                      className={`flex w-full justify-between rounded-xl px-4 py-3 hover:bg-[#f1f6e8] ${
                        currency.code === item.code ? "text-[#667900]" : ""
                      }`}
                    >
                      <span>{item.code}</span>
                      <span>{item.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("language")}
                className="flex h-12 items-center gap-2 rounded-full border border-slate-200 px-4 text-slate-600 transition hover:border-[#78821d]"
              >
                <FiGlobe />
                <span>{isArabic ? "English" : "العربية"}</span>
              </button>

              {dropdown === "language" && (
                <div className="absolute right-0 top-[58px] z-[90] w-40 rounded-2xl border bg-white p-2 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => selectLanguage("en")}
                    className="w-full rounded-xl px-4 py-3 text-left hover:bg-[#f1f6e8]"
                  >
                    English
                  </button>

                  <button
                    type="button"
                    onClick={() => selectLanguage("ar")}
                    className="w-full rounded-xl px-4 py-3 text-left hover:bg-[#f1f6e8]"
                  >
                    العربية
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawer("cart")}
              aria-label="Open cart"
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-[#78821d] hover:text-[#78821d]"
            >
              <FiShoppingBag />
            </button>

            <button
              type="button"
              onClick={() => setDrawer("profile")}
              aria-label="Open profile"
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-[#78821d] hover:text-[#78821d]"
            >
              <FiUser />
            </button>
          </div>
        </div>

        {/* Mobile header */}
        <div className="bg-[#fff2cf] md:hidden">
          <div className="flex h-[54px] items-center justify-between border-b border-[#eadfbe] px-4">
            <BrandLogo compact />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawer("cart")}
                aria-label="Open cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#ddd3b8] bg-white text-lg text-[#53647d]"
              >
                <FiShoppingBag />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenu(true)}
                aria-label="Open menu"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#ddd3b8] bg-white text-lg text-[#53647d]"
              >
                <FiMenu />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 pt-3">
            <div className="relative min-w-0 flex-1">
              <button
                type="button"
                onClick={() => toggleDropdown("mobileCity")}
                className="flex h-[48px] w-full items-center gap-2 rounded-full bg-white px-3 shadow-sm"
              >
                <SaudiFlag className="h-6 w-9 shrink-0" />

                <span className="min-w-0 flex-1 text-left leading-tight">
                  <span className="block text-[10px] text-slate-500">
                    {isArabic ? "التوصيل إلى" : "Delivery to"}
                  </span>

                  <strong className="block truncate text-base">{city}</strong>
                </span>

                <FiChevronDown
                  className={`shrink-0 text-lg transition ${
                    dropdown === "mobileCity" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdown === "mobileCity" && (
                <div className="absolute left-0 top-[54px] z-[95] max-h-64 w-60 overflow-y-auto rounded-2xl border bg-white p-2 shadow-2xl">
                  {cities.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        setCity(item);
                        setDropdown(null);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left ${
                        city === item
                          ? "bg-[#f1f6e8] text-[#667900]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <SaudiFlag className="h-5 w-8" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setLanguage((current) => (current === "en" ? "ar" : "en"))
              }
              className="flex h-[48px] shrink-0 items-center gap-2 rounded-full bg-white px-3 text-sm text-[#5c6d89] shadow-sm"
            >
              <FiGlobe className="text-lg" />
              <span>{isArabic ? "English" : "العربية"}</span>
            </button>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto px-3 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {mobileCategories.map((item, index) => (
              <button
                type="button"
                key={item.name}
                onClick={() => {
                  if (index === 0) {
                    setMobileMenu(true);
                  } else if (menuData[item.name]) {
                    setActiveMenu(item.name);
                    setMobileMenu(true);
                  }
                }}
                className={`flex h-[96px] w-[84px] shrink-0 flex-col items-center justify-center rounded-[17px] border bg-[#fff8e7] transition active:scale-95 ${
                  index === 0 ? "border-[#8aaa19]" : "border-[#e1d8c3]"
                }`}
              >
                <span className="text-[30px] leading-none">{item.icon}</span>

                <span className="mt-2 whitespace-nowrap text-[11px] font-medium">
                  {isArabic ? arabicMobileLabels[item.name] : item.name}
                </span>
              </button>
            ))}
          </div>

          <form
            className="px-3 pb-3"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="flex h-[48px] items-center rounded-full border border-[#d8dfe8] bg-white px-4">
              <FiSearch className="shrink-0 text-xl text-[#425875]" />

              <input
                type="search"
                placeholder={
                  isArabic
                    ? "ابحث عن هدايا عيد الميلاد"
                    : "Search 'anniversary gifts' 🌺"
                }
                className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
              />
            </label>
          </form>
        </div>

        {/* Desktop categories navigation */}
        <nav className="relative hidden lg:block">
          <div className="mx-auto flex max-w-[1820px] items-center justify-between overflow-x-auto px-8">
            {Object.keys(menuData).map((item) => (
              <button
                type="button"
                key={item}
                onClick={() =>
                  setActiveMenu((current) => (current === item ? null : item))
                }
                onMouseEnter={() => setActiveMenu(item)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-[15px] transition ${
                  activeMenu === item
                    ? "border-[#748000] text-[#748000]"
                    : "border-transparent text-slate-900 hover:text-[#748000]"
                }`}
              >
                {isArabic ? arabicNavigationLabels[item] : item}

                <FiChevronDown
                  className={`transition ${
                    activeMenu === item ? "rotate-180" : ""
                  }`}
                />
              </button>
            ))}
          </div>

          {activeMenu && menuData[activeMenu] && (
            <div
              onMouseLeave={() => setActiveMenu(null)}
              className="absolute left-0 top-full z-[80] w-full border-y border-slate-200 bg-white shadow-2xl"
            >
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
                          onClick={() => setActiveMenu(null)}
                          className="block rounded-lg py-2 text-slate-700 transition hover:translate-x-1 hover:text-[#748000]"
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
      </header>

      {/* Mobile navigation drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-[110] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenu(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside
            className={`absolute top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl ${
              isArabic ? "left-0" : "right-0"
            }`}
          >
            <div className="mb-5 flex items-center justify-between">
              <BrandLogo compact />

              <button
                type="button"
                onClick={() => setMobileMenu(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-xl"
              >
                <FiX />
              </button>
            </div>

            <div className="mb-4 flex items-center gap-2 rounded-xl bg-slate-100 p-3">
              <SaudiFlag className="h-6 w-9" />
              <span className="font-semibold">{city}</span>
            </div>

            {Object.keys(menuData).map((item) => (
              <div key={item} className="border-b border-slate-200">
                <button
                  type="button"
                  onClick={() =>
                    setActiveMenu((current) => (current === item ? null : item))
                  }
                  className="flex w-full items-center justify-between py-4 font-semibold"
                >
                  <span>{isArabic ? arabicNavigationLabels[item] : item}</span>

                  <FiChevronDown
                    className={`transition ${
                      activeMenu === item ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeMenu === item && (
                  <div className="mb-4 rounded-xl bg-slate-50 p-3">
                    {menuData[item].flatMap((column) =>
                      column.links.map((link) => (
                        <CategoryLink
                          key={`${column.title}-${link}`}
                          category={item}
                          subcategory={link}
                          onClick={() => setMobileMenu(false)}
                          className="block rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-white hover:text-[#748000]"
                        >
                          {link}
                        </CategoryLink>
                      )),
                    )}
                  </div>
                )}
              </div>
            ))}
          </aside>
        </div>
      )}

      {/* Cart and profile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[120]">
          <button
            type="button"
            aria-label="Close drawer"
            onClick={() => setDrawer(null)}
            className="absolute inset-0 bg-black/55"
          />

          <aside
            className={`absolute top-0 h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8 ${
              isArabic ? "left-0" : "right-0"
            }`}
          >
            <button
              type="button"
              onClick={() => setDrawer(null)}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-xl text-white"
            >
              <FiX />
            </button>

            {drawer === "cart" ? (
              <div className="flex min-h-[75vh] flex-col items-center justify-center text-center">
                <div className="mb-5 text-7xl">🎁</div>

                <h2 className="text-2xl font-bold sm:text-3xl">
                  {isArabic ? "صندوق الهدايا فارغ" : "Your gift box is empty"}
                </h2>

                <p className="mt-4 text-base text-slate-500 sm:text-lg">
                  {isArabic
                    ? "استكشف الهدايا الرائعة وشارك مشاعرك"
                    : "Explore amazing gifts and share your feelings"}
                </p>

                <Link
                  href="/homepage"
                  onClick={() => setDrawer(null)}
                  className="mt-8 w-full rounded-full bg-[#7d8500] px-8 py-4 text-lg font-bold text-white transition hover:bg-[#687000]"
                >
                  {isArabic ? "استكشف الهدايا" : "Explore gifts"}
                </Link>
              </div>
            ) : (
              <div className="pt-10">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  {isArabic ? "تسجيل الدخول بالجوال" : "Login with mobile"}
                </h2>

                <p className="mt-3 text-slate-500">
                  {isArabic
                    ? "سنرسل رمز التحقق إلى رقم هاتفك عبر واتساب"
                    : "We will send an OTP on WhatsApp to verify your mobile number"}
                </p>

                <div className="mt-8 flex items-center rounded-2xl border border-slate-200 px-4 py-4">
                  <SaudiFlag className="mr-2 h-6 w-9" />

                  <span className="border-r border-slate-200 pr-4">+966</span>

                  <input
                    type="tel"
                    placeholder={isArabic ? "رقم الجوال" : "Mobile number"}
                    className="min-w-0 flex-1 px-4 outline-none"
                  />
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-full bg-[#7d8500] py-4 font-bold text-white transition hover:bg-[#687000]"
                >
                  {isArabic ? "المتابعة برقم الجوال" : "Continue with mobile"}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
