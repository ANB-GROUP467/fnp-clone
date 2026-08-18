"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FiGift } from "react-icons/fi";

import MobileBottomNav from "../header/mobile/MobileBottomNav";
import MobileCategoriesHeader from "./MobileCategoriesHeader";

import CategorySidebar from "./CategorySidebar";
import SubcategoryGrid from "./SubcategoryGrid";

import { CATEGORY_META } from "./categoryMeta";
import { prettify } from "./categorySelector";

/* ============================================================
   DELIVERY COUNTRIES

   Codes are lowercase so the same CountryFlag component used
   on the homepage can resolve/render the flags correctly.
============================================================ */

const DELIVERY_COUNTRIES = [
  {
    name: "Saudi Arabia",
    code: "sa",
    cities: [
      "Riyadh",
      "Jeddah",
      "Dammam",
      "Al Khobar",
      "Mecca",
      "Madinah",
      "Jubail",
      "Dhahran",
      "Qatif",
    ],
  },
  {
    name: "Qatar",
    code: "qa",
    cities: ["Doha", "Al Rayyan", "Lusail"],
  },
  {
    name: "Philippines",
    code: "ph",
    cities: ["Manila", "Quezon City", "Makati"],
  },
  {
    name: "Malaysia",
    code: "my",
    cities: ["Kuala Lumpur", "Johor Bahru", "Penang"],
  },
];

/* ============================================================
   CATEGORY BROWSER
============================================================ */

export default function CategoryBrowser({ catalogTree, categorySlugs }) {
  const router = useRouter();

  /* ==========================================================
     CATEGORY STATE
  ========================================================== */

  const [activeCategory, setActiveCategory] = useState(
    categorySlugs?.[0] || "",
  );

  /* ==========================================================
     LOCATION STATE
  ========================================================== */

  const [country, setCountry] = useState(DELIVERY_COUNTRIES[0]);

  const [city, setCity] = useState(
    DELIVERY_COUNTRIES[0]?.cities?.[0] || "Riyadh",
  );

  const [locationView, setLocationView] = useState("cities");

  const [countrySearch, setCountrySearch] = useState("");

  /* ==========================================================
     FILTER COUNTRIES
  ========================================================== */

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();

    if (!query) {
      return DELIVERY_COUNTRIES;
    }

    return DELIVERY_COUNTRIES.filter((item) =>
      item.name.toLowerCase().includes(query),
    );
  }, [countrySearch]);

  /* ==========================================================
     LOCATION HANDLERS
  ========================================================== */

  function handleSelectCountry(selectedCountry) {
    if (!selectedCountry) {
      return;
    }

    setCountry(selectedCountry);

    setCity(selectedCountry?.cities?.[0] || "");

    setCountrySearch("");

    setLocationView("cities");
  }

  function handleSelectCity(selectedCity) {
    if (!selectedCity) {
      return;
    }

    setCity(selectedCity);
  }

  /* ==========================================================
     ACTIVE SUBCATEGORIES
  ========================================================== */

  const activeSubcategories = useMemo(() => {
    if (!activeCategory) {
      return [];
    }

    const category = catalogTree?.[activeCategory];

    if (!category?.subcategories) {
      return [];
    }

    return Object.entries(category.subcategories).map(([slug, data]) => ({
      slug,

      label: prettify(slug, activeCategory),

      image: data?.image,

      count: data?.count,
    }));
  }, [activeCategory, catalogTree]);

  /* ==========================================================
     ACTIVE CATEGORY META
  ========================================================== */

  const activeMeta = CATEGORY_META?.[activeCategory] || {
    label: activeCategory ? prettify(activeCategory, "") : "Gifts",

    icon: FiGift,
  };

  /* ==========================================================
     SUBCATEGORY NAVIGATION
  ========================================================== */

  function handleSelectSubcategory(category, subcategorySlug) {
    if (!category || !subcategorySlug) {
      return;
    }

    router.push(
      `/products/all?category=${encodeURIComponent(
        category,
      )}&subcategory=${encodeURIComponent(subcategorySlug)}`,
    );
  }

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <div
      className="
        min-h-dvh
        bg-[#faf6ee]
        pb-[68px]
      "
    >
      {/* ======================================================
          FIXED MOBILE CATEGORIES HEADER

          Includes:
          - City delivery dropdown
          - Country flags
          - Search button
          - Search overlay
      ====================================================== */}

      <MobileCategoriesHeader
        country={country}
        city={city}
        locationView={locationView}
        countrySearch={countrySearch}
        filteredCountries={filteredCountries}
        onSetLocationView={setLocationView}
        onSetCountrySearch={setCountrySearch}
        onSelectCountry={handleSelectCountry}
        onSelectCity={handleSelectCity}
      />

      {/* ======================================================
          CATEGORY PAGE CONTENT

          MobileCategoriesHeader is fixed, therefore the
          content starts after its 68px height.
      ====================================================== */}

      <div
        className="
          flex
          min-h-[calc(100dvh-68px)]
          pt-[68px]
        "
      >
        {/* ====================================================
            LEFT CATEGORY SIDEBAR
        ==================================================== */}

        <CategorySidebar
          categorySlugs={categorySlugs}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* ====================================================
            RIGHT CATEGORY CONTENT
        ==================================================== */}

        <main
          className="
            min-w-0
            flex-1
            self-stretch

            px-3
            py-4

            xs:px-4
          "
        >
          {/* ==================================================
              CATEGORY TITLE
          ================================================== */}

          <div className="mb-4">
            <h1
              className="
                text-[13px]
                font-bold
                uppercase
                tracking-wide
                text-[#1c3d36]

                xs:text-[15px]
              "
            >
              Fresh {activeMeta.label} Collection
            </h1>
          </div>

          {/* ==================================================
              SUBCATEGORY GRID
          ================================================== */}

          <SubcategoryGrid
            subcategories={activeSubcategories}
            onSelect={(subSlug) =>
              handleSelectSubcategory(activeCategory, subSlug)
            }
          />
        </main>
      </div>

      {/* ======================================================
          MOBILE BOTTOM NAV
      ====================================================== */}

      <MobileBottomNav />
    </div>
  );
}
