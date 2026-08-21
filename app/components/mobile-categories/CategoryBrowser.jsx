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
import MobileCartGiftButton from "../shop/MobileCartGiftButton";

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

export default function CategoryBrowser({ catalogTree, categorySlugs = [] }) {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState(categorySlugs[0] || "");
  const [country, setCountry] = useState(DELIVERY_COUNTRIES[0]);
  const [city, setCity] = useState(
    DELIVERY_COUNTRIES[0]?.cities?.[0] || "Riyadh",
  );
  const [locationView, setLocationView] = useState("cities");
  const [countrySearch, setCountrySearch] = useState("");

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();
    if (!query) return DELIVERY_COUNTRIES;

    return DELIVERY_COUNTRIES.filter((item) =>
      item.name.toLowerCase().includes(query),
    );
  }, [countrySearch]);

  const activeSubcategories = useMemo(() => {
    if (!activeCategory || !catalogTree?.[activeCategory]?.subcategories) {
      return [];
    }

    return Object.entries(catalogTree[activeCategory].subcategories).map(
      ([slug, data]) => ({
        slug,
        label: prettify(slug, activeCategory),
        image: data?.image,
        count: data?.count,
      }),
    );
  }, [activeCategory, catalogTree]);

  const activeMeta = CATEGORY_META?.[activeCategory] || {
    label: activeCategory ? prettify(activeCategory, "") : "Gifts",
    icon: FiGift,
  };

  const handleSelectCountry = (selectedCountry) => {
    if (!selectedCountry) return;
    setCountry(selectedCountry);
    setCity(selectedCountry.cities?.[0] || "");
    setCountrySearch("");
    setLocationView("cities");
  };

  const handleSelectCity = (selectedCity) => {
    if (selectedCity) setCity(selectedCity);
  };

  const handleSelectSubcategory = (category, subcategorySlug) => {
    if (!category || !subcategorySlug) return;
    const cat = encodeURIComponent(category);
    const sub = encodeURIComponent(subcategorySlug);
    router.push(`/products/all?category=${cat}&subcategory=${sub}`);
  };

  return (
    <div className="min-h-dvh bg-[#faf6ee] pb-[68px]">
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

      <div className="flex min-h-[calc(100dvh-68px)] pt-[68px]">
        <CategorySidebar
          categorySlugs={categorySlugs}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <main className="min-w-0 flex-1 self-stretch px-3 py-4 xs:px-4">
          <div className="mb-4">
            <h1 className="text-[13px] font-bold uppercase tracking-wide text-[#1c3d36] xs:text-[15px]">
              Fresh {activeMeta.label} Collection
            </h1>
          </div>

          <SubcategoryGrid
            subcategories={activeSubcategories}
            onSelect={(subSlug) =>
              handleSelectSubcategory(activeCategory, subSlug)
            }
          />
        </main>
      </div>
      <MobileCartGiftButton />
      <MobileBottomNav />
    </div>
  );
}
