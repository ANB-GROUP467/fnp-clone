"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";

import CityDeliveryDropdown from "../header/Citydeliverydropdown";
import SearchOverlay from "../SearchOverlay";

export default function MobileCategoriesHeader({
  country,
  city,
  locationView,
  countrySearch,
  filteredCountries,
  onSetLocationView,
  onSetCountrySearch,
  onSelectCountry,
  onSelectCity,
}) {
  const [dropdown, setDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  function handleToggleCityDropdown() {
    setDropdown((current) =>
      current === "categoriesCity" ? null : "categoriesCity",
    );
  }

  function handleOpenSearch() {
    setDropdown(null);
    setSearchOpen(true);
  }

  function handleCloseSearch() {
    setSearchOpen(false);
  }

  return (
    <>
      <header
        className="
          fixed
          inset-x-0
          top-0
          z-[150]
          border-b
          border-[#E4E8C8]
          bg-[#F5F7E8]
          lg:hidden
        "
      >
        <div
          className="
            flex
            h-[68px]
            w-full
            items-center
            justify-between
            gap-3
            px-4
          "
        >
          <div className="min-w-0 flex-1">
            <CityDeliveryDropdown
              variant="mobile"
              isOpen={dropdown === "categoriesCity"}
              onToggle={handleToggleCityDropdown}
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

          <button
            type="button"
            onClick={handleOpenSearch}
            aria-label="Search gifts"
            className="
              grid
              h-11
              w-11
              shrink-0
              place-items-center
              rounded-full
              border
              border-[#DDE3B5]
              bg-white
              text-[#172238]
              shadow-sm
              transition-all
              duration-200
              hover:border-[#A5B437]
              hover:bg-[#FBFDEA]
              active:scale-95
            "
          >
            <FiSearch className="text-[21px]" />
          </button>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={handleCloseSearch} />
    </>
  );
}
