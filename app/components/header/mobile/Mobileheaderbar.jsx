"use client";

import { useEffect, useRef, useState } from "react";

import SearchBar from "../../SearchBar";
import CityDeliveryDropdown from "../Citydeliverydropdown";
import MobileCategoryCards from "./Mobilecategorycards";

export default function MobileHeaderBar({
  mobileCategories,
  menuData,
  onOpenMobileMenu,
  onOpenCategory,
  country,
  city,
  locationView,
  countrySearch,
  filteredCountries,
  dropdown,
  onToggleDropdown,
  onSetLocationView,
  onSetCountrySearch,
  onSelectCountry,
  onSelectCity,
  onSearchFocus,
}) {
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isCategoryFixed, setIsCategoryFixed] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      setIsCategoryFixed(currentScrollY > 80);

      if (currentScrollY <= 20) {
        setIsHeaderHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(scrollDifference) < 5) {
        return;
      }

      if (scrollDifference > 0 && currentScrollY > 80) {
        setIsHeaderHidden(true);
      }

      if (scrollDifference < 0) {
        setIsHeaderHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="
        relative
        bg-[#fff2cf]
        shadow-none
        lg:hidden
      "
    >
      {/* ===============================
          CITY DELIVERY
      ================================ */}

      <div
        className={`
          relative
          z-[100]
          overflow-visible
          transition-transform
          duration-300
          ease-out

          ${isHeaderHidden ? "-translate-y-full" : "translate-y-0"}
        `}
      >
        <div
          className="
            relative
            z-[100]
            flex
            items-center
            overflow-visible
            px-3
            pt-3
          "
        >
          <CityDeliveryDropdown
            variant="mobile"
            isOpen={dropdown === "mobileCity"}
            onToggle={() => onToggleDropdown("mobileCity")}
            country={country}
            city={city}
            locationView={locationView}
            countrySearch={countrySearch}
            filteredCountries={filteredCountries}
            onSetLocationView={onSetLocationView}
            onSetCountrySearch={onSetCountrySearch}
            onSelectCountry={onSelectCountry}
            onSelectCity={onSelectCity}
          />
        </div>
      </div>

      {/* ===============================
          CATEGORIES + SEARCH
      ================================ */}

      <div
        className="
          relative
          z-10
          mt-3
          rounded-b-[28px]
          pb-4
          shadow-none
        "
      >
        {/* Categories */}

        <div
          className={`
            z-30
            bg-[#fff2cf]
            shadow-none
            transition-shadow
            duration-300

            ${isCategoryFixed ? "fixed left-0 right-0 top-0" : "relative"}
          `}
        >
          <MobileCategoryCards
            mobileCategories={mobileCategories}
            menuData={menuData}
            onOpenAllGifts={onOpenMobileMenu}
            onOpenCategory={onOpenCategory}
          />
        </div>

        {/* Spacer */}

        {isCategoryFixed && <div className="h-[170px]" />}

        {/* Search */}

        <div className="relative z-20 px-3 pt-1">
          <SearchBar variant="mobile" onFocus={onSearchFocus} />
        </div>
      </div>
    </div>
  );
}
