"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import brandLogo from "../../public/logo.png.jpeg";
import {
  FiArrowLeft,
  FiCheck,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";

const countryData = [
  {
    name: "Saudi Arabia",
    code: "sa",
    cities: [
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
    ],
  },
  {
    name: "Qatar",
    code: "qa",
    cities: ["Doha", "Al Rayyan", "Al Wakrah", "Al Khor", "Lusail"],
  },
  {
    name: "Philippines",
    code: "ph",
    cities: ["Manila", "Quezon City", "Cebu City", "Davao City", "Makati"],
  },
  {
    name: "Malaysia",
    code: "my",
    cities: [
      "Kuala Lumpur",
      "George Town",
      "Johor Bahru",
      "Shah Alam",
      "Kota Kinabalu",
    ],
  },
];

const currencies = [
  { code: "SAR", symbol: "SAR" },
  { code: "AED", symbol: "AED" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
];

const SEARCH_ASSET = "https://static-assets-prod.fnp.qa/images/";

const bestsellingSearchGifts = [
  {
    name: "Purple Romance Flower Vase",
    price: 255,
    image:
      "products/d8f7668f-ebd2-7e85-1c18-46e0694f4dce.webp?tr=w-300,q-75,f-auto",
  },
  {
    name: "Garden Grace Flower Arrangement",
    price: 99,
    image:
      "products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Birthday Gifts Flower Lantern",
    price: 245,
    image:
      "products/9c4841b1-9521-c957-b76d-6c6f36a5628a.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Red Roses n Cake Gift",
    price: 109,
    image:
      "products/b49969fc-da82-649e-a4fe-a6ee4e5a47e2.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Pink Blooms Gift Set",
    price: 299,
    image:
      "products/1767cf71-f802-cf7c-7cff-9632aad9ffb1.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Elegant White Roses Arrangement",
    price: 319,
    image:
      "products/0f852b2d-f215-e486-cb7c-b2e278d79ffa.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Luxury Chocolate and Flowers",
    price: 449,
    image:
      "products/0c1d5feb-f6cd-2de2-daf3-1c63aa023d85.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Purple Symphony Gift",
    price: 535,
    image:
      "products/ae5b4c83-5c9c-9c04-68fd-5bc2a1029bae.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Premium Pink Flower Box",
    price: 389,
    image:
      "products/2364b53c-26e7-2dd7-3e26-4c6a2db1f900.jpg?tr=w-300,q-75,f-auto",
  },
  {
    name: "Celebration Roses and Chocolates",
    price: 579,
    image:
      "products/ceef8b09-d565-74e7-4db9-4a39f7622d4e.jpg?tr=w-300,q-75,f-auto",
  },
];

const searchSuggestions = [
  "birthday gifts for her",
  "anniversary flowers and cake",
  "graduation gifts",
  "luxury chocolate gifts",
  "premium perfume gifts",
  "eid gift hampers",
];

const searchOccasions = [
  ["🎁", "Birthday"],
  ["🍼", "New Born"],
  ["💐", "Thank You"],
  ["🎉", "Congratulations"],
  ["💍", "Anniversary"],
  ["🎓", "Graduation"],
  ["❤️", "Love"],
  ["🌙", "Eid"],
];

const searchCategories = [
  ["💐", "Flowers"],
  ["🎂", "Cake"],
  ["🖼️", "Personalized"],
  ["🪴", "Plant"],
  ["🍫", "Chocolates"],
  ["🎈", "Balloons"],
  ["⌚", "Watches"],
  ["🌸", "Perfumes"],
];

const searchRelations = [
  ["👨", "Him"],
  ["👩", "Her"],
  ["🧒", "Kids"],
  ["👫", "Couple"],
  ["👩‍👧", "Mother"],
  ["👨‍👦", "Father"],
  ["👭", "Sister"],
  ["👬", "Brother"],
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

const mobileCategories = [
  { name: "All gifts", icon: "🎁" },
  { name: "Birthday", icon: "🎂" },
  { name: "Gift Sets", icon: "💝" },
  { name: "Flowers", icon: "💐" },
  { name: "Cakes", icon: "🍰" },
  { name: "Perfumes", icon: "🌸" },
];

function CountryFlag({ code = "sa", name = "Saudi Arabia", className = "" }) {
  return (
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={name}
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
  const [country, setCountry] = useState(countryData[0]);
  const [city, setCity] = useState("Riyadh");
  const [locationView, setLocationView] = useState("cities");
  const [countrySearch, setCountrySearch] = useState("");
  const [currency, setCurrency] = useState(currencies[0]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [drawer, setDrawer] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const headerRef = useRef(null);
  const bestsellingRef = useRef(null);
  const occasionRef = useRef(null);
  const categoriesRef = useRef(null);
  const relationsRef = useRef(null);

  const filteredCountries = countryData.filter((item) =>
    item.name.toLowerCase().includes(countrySearch.toLowerCase()),
  );

  function selectCountry(item) {
    setCountry(item);
    setCity(item.cities[0]);
    setCountrySearch("");
    setLocationView("cities");
  }

  function scrollSearchSlider(ref, direction) {
    ref.current?.scrollBy({
      left: direction * Math.max(ref.current.clientWidth * 0.72, 260),
      behavior: "smooth",
    });
  }

  function toggleDropdown(name) {
    setDropdown((current) => {
      const next = current === name ? null : name;
      if (name === "city" && next === "city") {
        setLocationView("cities");
        setCountrySearch("");
      }
      return next;
    });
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

  return (
    <>
      <header
        ref={headerRef}
        className="relative z-50 w-full border-b border-slate-200 bg-white lg:fixed lg:inset-x-0 lg:top-0 lg:z-[100] lg:shadow-sm"
      >
        {/* Desktop header */}
        <div className="mx-auto hidden h-[92px] max-w-[1820px] min-w-0 items-center gap-3 px-5 lg:flex xl:gap-4 xl:px-10">
          <BrandLogo />

          {/* Desktop city */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("city")}
              className="flex h-[72px] min-w-[230px] items-center gap-3 rounded-full bg-slate-100 px-5 text-lg font-semibold transition hover:bg-slate-200"
            >
              <CountryFlag
                code={country.code}
                name={country.name}
                className="h-7 w-10"
              />
              <span>{city}</span>

              <FiChevronDown
                className={`transition ${
                  dropdown === "city" ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdown === "city" && (
              <div className="absolute left-0 top-[84px] z-[90] h-[455px] w-[320px] rounded-[18px] border border-slate-200 bg-white px-5 pb-4 pt-5 shadow-[0_16px_35px_rgba(15,23,42,0.22)] before:absolute before:-top-3 before:left-[72px] before:h-6 before:w-6 before:rotate-45 before:border-l before:border-t before:border-slate-200 before:bg-white">
                {locationView === "countries" ? (
                  <>
                    <div className="relative flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setLocationView("cities")}
                        className="grid h-8 w-8 place-items-center rounded-full text-[#173f36] transition hover:bg-slate-100"
                        aria-label="Back to delivery city"
                      >
                        <FiArrowLeft className="text-xl" />
                      </button>
                      <h2 className="text-[17px] font-bold leading-7 text-[#173f36]">
                        Recipient location
                      </h2>
                    </div>

                    <label className="relative mt-3 flex h-[50px] items-center rounded-[12px] border border-[#d7deea] px-4">
                      <FiSearch className="shrink-0 text-[18px] text-[#16443f]" />
                      <input
                        value={countrySearch}
                        onChange={(event) =>
                          setCountrySearch(event.target.value)
                        }
                        placeholder="Search country"
                        className="h-full min-w-0 flex-1 bg-transparent px-3 text-[14px] text-[#173f36] outline-none placeholder:text-[#8ca0bd]"
                      />
                    </label>

                    <div className="relative mt-3 max-h-[320px] overflow-y-auto pr-1 [scrollbar-color:#c6cbd2_transparent] [scrollbar-width:thin]">
                      {filteredCountries.map((item) => (
                        <button
                          type="button"
                          key={item.name}
                          onClick={() => selectCountry(item)}
                          className="flex w-full items-center gap-4 border-b border-[#e6eaf0] py-[13px] text-left text-[14px] text-[#173f36] transition hover:bg-slate-50"
                        >
                          <CountryFlag
                            code={item.code}
                            name={item.name}
                            className="h-[28px] w-[38px] shrink-0 shadow-sm"
                          />
                          <span
                            className={`flex-1 ${country.name === item.name ? "font-medium text-[#16443f]" : ""}`}
                          >
                            {item.name}
                          </span>
                          {country.name === item.name && (
                            <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#16443f] text-white">
                              <FiCheck className="text-sm" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="relative text-[17px] font-bold leading-7 text-[#173f36]">
                      Recipient location
                    </h2>

                    <p className="relative mt-4 text-[15px] leading-6 text-[#173f36]">
                      Delivery in
                    </p>
                    <div className="relative mt-2 flex h-[54px] items-center gap-3 rounded-[12px] border border-[#cfd8e6] px-4">
                      <CountryFlag
                        code={country.code}
                        name={country.name}
                        className="h-7 w-10 shrink-0"
                      />
                      <span className="flex-1 text-[15px] font-medium text-[#173f36]">
                        {country.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setLocationView("countries")}
                        className="grid h-9 w-9 place-items-center rounded-full text-[#173f36] transition hover:bg-slate-100"
                        aria-label="Change country"
                      >
                        <FiEdit2 className="text-[20px]" />
                      </button>
                    </div>

                    <p className="relative mt-4 text-[15px] leading-6 text-[#173f36]">
                      Delivery city
                    </p>
                    <div className="relative mt-1 max-h-[250px] overflow-y-auto pr-1 [scrollbar-color:#c6cbd2_transparent] [scrollbar-width:thin]">
                      {country.cities.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => {
                            setCity(item);
                            setDropdown(null);
                          }}
                          className={`flex w-full items-center border-b border-slate-100 px-3 py-[12px] text-left text-[15px] leading-6 transition hover:bg-slate-50 ${
                            city === item
                              ? "font-semibold text-[#16443f]"
                              : "text-[#173f36]"
                          }`}
                        >
                          <span className="flex-1">{item}</span>
                          {city === item && (
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#16443f] text-sm font-bold text-white">
                              <FiCheck />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Desktop search */}
          <form
            className={`mx-auto flex min-w-0 flex-1 transition-all duration-300 ${searchFocused ? "max-w-[680px]" : "max-w-[500px]"}`}
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="flex h-12 w-full items-center rounded-full border border-[#c89a54] bg-white p-1 transition focus-within:bg-[#fff8df]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#16443f] text-lg text-white">
                <FiSearch />
              </span>

              <input
                type="search"
                onFocus={() => {
                  setSearchFocused(true);
                  setSearchOpen(true);
                }}
                placeholder="Search 'anniversary gifts' 🌺"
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
                className="flex h-12 items-center gap-2 rounded-full border border-slate-200 px-4 font-semibold text-slate-600 transition hover:border-[#c89a54]"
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
                      className={`flex w-full justify-between rounded-xl px-4 py-3 hover:bg-[#fff4d8] ${
                        currency.code === item.code ? "text-[#16443f]" : ""
                      }`}
                    >
                      <span>{item.code}</span>
                      <span>{item.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawer("cart")}
              aria-label="Open cart"
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-[#c89a54] hover:text-[#c89a54]"
            >
              <FiShoppingBag />
            </button>

            <button
              type="button"
              onClick={() => setDrawer("profile")}
              aria-label="Open profile"
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-xl text-slate-600 transition hover:border-[#c89a54] hover:text-[#c89a54]"
            >
              <FiUser />
            </button>
          </div>
        </div>

        {/* Mobile header */}
        <div className="bg-[#fff2cf] lg:hidden">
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
                <CountryFlag
                  code={country.code}
                  name={country.name}
                  className="h-6 w-9 shrink-0"
                />

                <span className="min-w-0 flex-1 text-left leading-tight">
                  <span className="block text-[10px] text-slate-500">
                    Delivery to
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
                  {country.cities.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        setCity(item);
                        setDropdown(null);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left ${
                        city === item
                          ? "bg-[#fff4d8] text-[#16443f]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <CountryFlag
                        code={country.code}
                        name={country.name}
                        className="h-5 w-8"
                      />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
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
                  {item.name}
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
                placeholder="Search 'anniversary gifts' 🌺"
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
                    ? "border-[#16443f] text-[#16443f]"
                    : "border-transparent text-slate-900 hover:text-[#16443f]"
                }`}
              >
                {item}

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
      </header>

      {/* Keeps desktop content below the fixed header. */}
      <div className="hidden h-[140px] lg:block" aria-hidden="true" />

      {searchOpen && (
        <div className="fixed inset-0 z-[105] overflow-y-auto bg-white">
          <div className="mx-auto max-w-[1580px] px-3 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-5 lg:px-10 lg:pb-10">
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
              <BrandLogo compact />
              <label className="flex h-12 flex-1 items-center rounded-full border border-[#c89a54] bg-gradient-to-r from-[#fffdf5] to-[#f5e8a7] p-1">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#16443f] text-lg text-white">
                  <FiSearch />
                </span>
                <input
                  autoFocus
                  type="search"
                  placeholder="Search 'anniversary gifts' 🌺"
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchFocused(false);
                }}
                className="shrink-0 px-3 py-2 text-base font-medium text-[#173f36]"
              >
                Cancel
              </button>
            </div>

            <div className="mt-5 grid min-w-0 gap-8 lg:mt-7 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-12">
              <div className="min-w-0">
                <h3 className="text-xs font-bold tracking-[0.22em] text-[#65758b]">
                  TRENDING SEARCHES
                </h3>
                <div className="mt-4 flex max-h-[92px] flex-wrap gap-3 overflow-hidden">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item}
                      className="rounded-full border border-[#cfd8e6] px-4 py-2 text-sm text-[#173f36] hover:border-[#c89a54] hover:bg-[#fff8df]"
                    >
                      ↗ {item}
                    </button>
                  ))}
                </div>

                <div className="mt-10 flex items-center justify-between">
                  <h3 className="text-xs font-bold tracking-[0.22em] text-[#65758b]">
                    BESTSELLING GIFTS
                  </h3>
                  <Link
                    href="/products/all-gifts"
                    onClick={() => setSearchOpen(false)}
                    className="text-sm font-medium"
                  >
                    View all
                  </Link>
                </div>
                <div className="relative mt-5">
                  <div
                    ref={bestsellingRef}
                    className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {bestsellingSearchGifts.map((product) => (
                      <Link
                        key={product.name}
                        href="/products/all-gifts"
                        onClick={() => setSearchOpen(false)}
                        className="w-[112px] shrink-0 snap-start sm:w-[132px] lg:w-[142px]"
                      >
                        <img
                          src={SEARCH_ASSET + product.image}
                          alt={product.name}
                          className="aspect-square w-full rounded-[18px] bg-[#f7efe2] object-cover"
                        />
                        <p className="mt-2 truncate text-sm font-medium text-[#173f36]">
                          {product.name}
                        </p>
                        <p className="text-sm font-semibold text-[#173f36]">
                          {product.price}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Previous bestselling gifts"
                    onClick={() => scrollSearchSlider(bestsellingRef, -1)}
                    className="absolute left-1 top-[43px] grid h-11 w-11 place-items-center rounded-full border-2 border-[#c89a54] bg-[#16443f] text-[24px] text-[#e4bc73] shadow-xl transition hover:scale-105 hover:bg-[#5b3925] hover:text-[#f0ca83] sm:left-2 sm:h-14 sm:w-14 sm:text-[30px]"
                  >
                    <FiChevronLeft strokeWidth={2.4} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next bestselling gifts"
                    onClick={() => scrollSearchSlider(bestsellingRef, 1)}
                    className="absolute right-1 top-[43px] grid h-11 w-11 place-items-center rounded-full border-2 border-[#c89a54] bg-[#16443f] text-[24px] text-[#e4bc73] shadow-xl transition hover:scale-105 hover:bg-[#5b3925] hover:text-[#f0ca83] sm:right-2 sm:h-14 sm:w-14 sm:text-[30px]"
                  >
                    <FiChevronRight strokeWidth={2.4} />
                  </button>
                </div>
              </div>

              <div className="min-w-0 space-y-7 sm:space-y-9">
                {[
                  ["TRENDING OCCASION", searchOccasions, occasionRef],
                  ["TRENDING CATEGORIES", searchCategories, categoriesRef],
                  ["GIFT FOR RELATION", searchRelations, relationsRef],
                ].map(([title, items, sliderRef]) => (
                  <section key={title} className="min-w-0">
                    <h3 className="text-xs font-bold tracking-[0.22em] text-[#65758b]">
                      {title}
                    </h3>
                    <div className="relative mt-4">
                      <div
                        ref={sliderRef}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {items.map(([icon, label], index) => (
                          <Link
                            key={`${label}-${index}`}
                            href={`/products/${createCategorySlug(label)}`}
                            onClick={() => setSearchOpen(false)}
                            className="w-[104px] shrink-0 snap-start text-center sm:w-[116px] lg:w-[126px]"
                          >
                            <div className="grid h-[88px] w-full place-items-center rounded-2xl bg-transparent text-5xl sm:h-[96px] sm:text-6xl lg:h-[104px]">
                              {icon}
                            </div>
                            <span className="mt-2 block text-base font-medium text-[#173f36]">
                              {label}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        aria-label={`Previous ${title.toLowerCase()}`}
                        onClick={() => scrollSearchSlider(sliderRef, -1)}
                        className="absolute left-0 top-[28px] grid h-11 w-11 place-items-center rounded-full border-2 border-[#c89a54] bg-[#16443f] text-[24px] text-[#e4bc73] shadow-xl transition hover:scale-105 hover:bg-[#5b3925] hover:text-[#f0ca83] sm:left-1 sm:top-[25px] sm:h-14 sm:w-14 sm:text-[30px]"
                      >
                        <FiChevronLeft strokeWidth={2.4} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Next ${title.toLowerCase()}`}
                        onClick={() => scrollSearchSlider(sliderRef, 1)}
                        className="absolute right-0 top-[28px] grid h-11 w-11 place-items-center rounded-full border-2 border-[#c89a54] bg-[#16443f] text-[24px] text-[#e4bc73] shadow-xl transition hover:scale-105 hover:bg-[#5b3925] hover:text-[#f0ca83] sm:right-1 sm:top-[25px] sm:h-14 sm:w-14 sm:text-[30px]"
                      >
                        <FiChevronRight strokeWidth={2.4} />
                      </button>
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-[110] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenu(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="absolute right-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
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
                    setActiveMenu((current) => (current === item ? null : item))
                  }
                  className="flex w-full items-center justify-between py-4 font-semibold"
                >
                  <span>{item}</span>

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
                          className="block rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-white hover:text-[#16443f]"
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

          <aside className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8">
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
                  Your gift box is empty
                </h2>

                <p className="mt-4 text-base text-slate-500 sm:text-lg">
                  Explore amazing gifts and share your feelings
                </p>

                <Link
                  href="/homepage"
                  onClick={() => setDrawer(null)}
                  className="mt-8 w-full rounded-full bg-[#16443f] px-8 py-4 text-lg font-bold text-white transition hover:bg-[#0f3531]"
                >
                  Explore gifts
                </Link>
              </div>
            ) : (
              <div className="pt-10">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Login with mobile
                </h2>

                <p className="mt-3 text-slate-500">
                  We will send an OTP on WhatsApp to verify your mobile number
                </p>

                <div className="mt-8 flex items-center rounded-2xl border border-slate-200 px-4 py-4">
                  <CountryFlag
                    code={country.code}
                    name={country.name}
                    className="mr-2 h-6 w-9"
                  />

                  <span className="border-r border-slate-200 pr-4">+966</span>

                  <input
                    type="tel"
                    placeholder="Mobile number"
                    className="min-w-0 flex-1 px-4 outline-none"
                  />
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-full bg-[#16443f] py-4 font-bold text-white transition hover:bg-[#0f3531]"
                >
                  Continue with mobile
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
