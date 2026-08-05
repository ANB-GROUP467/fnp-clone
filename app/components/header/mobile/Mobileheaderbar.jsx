"use client";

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
  return (
    <div className="bg-white shadow-none lg:hidden">
      <div className="flex items-center px-3 pt-3">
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

      <div className="mt-3 rounded-b-[28px] bg-[#fff2cf] pb-4 shadow-none">
        <div className="sticky top-0 z-40 bg-[#fff2cf] shadow-none">
          <MobileCategoryCards
            mobileCategories={mobileCategories}
            menuData={menuData}
            onOpenAllGifts={onOpenMobileMenu}
            onOpenCategory={onOpenCategory}
          />
        </div>

        <div className="px-3 pt-1">
          <SearchBar variant="mobile" onFocus={onSearchFocus} />
        </div>
      </div>
    </div>
  );
}
