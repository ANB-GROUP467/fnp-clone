"use client";

import { BrandLogo } from "./HeaderComponents";
import SearchBar from "../SearchBar";
import HeaderActions from "./HeaderActions";
import CityDeliveryDropdown from "./Citydeliverydropdown";
import CurrencyDropdown from "./Currencydropdown";

export default function DesktopHeaderBar({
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
  currencies,
  currency,
  onSelectCurrency,
  searchFocused,
  onSearchFocus,
}) {
  return (
    <div className="mx-auto hidden h-[92px] max-w-[1820px] min-w-0 items-center gap-3 px-5 lg:flex xl:gap-4 xl:px-10">
      <BrandLogo />

      <CityDeliveryDropdown
        variant="desktop"
        isOpen={dropdown === "city"}
        onToggle={() => onToggleDropdown("city")}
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

      <SearchBar
        variant="desktop"
        focused={searchFocused}
        onFocus={onSearchFocus}
      />

      <div className="ml-auto flex items-center gap-2">
        <CurrencyDropdown
          currencies={currencies}
          currency={currency}
          isOpen={dropdown === "currency"}
          onToggle={() => onToggleDropdown("currency")}
          onSelect={onSelectCurrency}
        />

        <HeaderActions />
      </div>
    </div>
  );
}
