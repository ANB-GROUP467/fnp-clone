"use client";

import { useEffect, useRef, useState } from "react";
import SearchOverlay from "../SearchOverlay";
import ShopDrawers from "../shop/ShopDrawers";
import {
  countryData,
  currencies,
  menuData,
  mobileCategories,
} from "../../data/headerData";

import DesktopHeaderBar from "./DesktopHeaderBar";
import DesktopCategoryNav from "./DesktopCategorynav";
import MobileHeaderBar from "./mobile/Mobileheaderbar";
import MobileMenuDrawer from "./mobile/Mobilemenudrawer";
import MobileTopHeader from "../header/mobile/MobileTopHeader";

export default function SiteHeader() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [dropdown, setDropdown] = useState(null);
  const [country, setCountry] = useState(countryData[0]);
  const [city, setCity] = useState("Riyadh");
  const [locationView, setLocationView] = useState("cities");
  const [countrySearch, setCountrySearch] = useState("");
  const [currency, setCurrency] = useState(
    currencies.find((item) => item.code === "SAR") || currencies[0],
  );
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const headerRef = useRef(null);

  const filteredCountries = countryData.filter((item) =>
    item.name.toLowerCase().includes(countrySearch.toLowerCase()),
  );

  function selectCountry(item) {
    setCountry(item);
    setCity(item.cities[0]);
    setCountrySearch("");
    setLocationView("cities");
  }

  function selectCity(item) {
    setCity(item);
    setDropdown(null);
  }

  function toggleDropdown(name) {
    setDropdown((current) => {
      const next = current === name ? null : name;
      if (
        (name === "city" && next === "city") ||
        (name === "mobileCity" && next === "mobileCity")
      ) {
        setLocationView("cities");
        setCountrySearch("");
      }
      return next;
    });
  }

  function openSearch() {
    setSearchFocused(true);
    setSearchOpen(true);
  }

  function openMobileCategory(name) {
    setActiveMenu(name);
    setMobileMenu(true);
  }

  useEffect(() => {
    function closeDropdowns(event) {
      const clickedDropdownSurface = event.target.closest?.(
        "[data-header-dropdown]",
      );
      const clickedMobileMenu = event.target.closest?.("[data-mobile-menu]");

      if (!clickedDropdownSurface) {
        setDropdown(null);
      }

      if (
        headerRef.current &&
        !headerRef.current.contains(event.target) &&
        !clickedMobileMenu
      ) {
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
        <DesktopHeaderBar
          country={country}
          city={city}
          locationView={locationView}
          countrySearch={countrySearch}
          filteredCountries={filteredCountries}
          dropdown={dropdown}
          onToggleDropdown={toggleDropdown}
          onSetLocationView={setLocationView}
          onSetCountrySearch={setCountrySearch}
          onSelectCountry={selectCountry}
          onSelectCity={selectCity}
          currencies={currencies}
          currency={currency}
          onSelectCurrency={(item) => {
            setCurrency(item);
            setDropdown(null);
          }}
          searchFocused={searchFocused}
          onSearchFocus={openSearch}
        />

        <MobileHeaderBar
          mobileCategories={mobileCategories}
          menuData={menuData}
          onOpenMobileMenu={() => setMobileMenu(true)}
          onOpenCategory={openMobileCategory}
          country={country}
          city={city}
          locationView={locationView}
          countrySearch={countrySearch}
          filteredCountries={filteredCountries}
          dropdown={dropdown}
          onToggleDropdown={toggleDropdown}
          onSetLocationView={setLocationView}
          onSetCountrySearch={setCountrySearch}
          onSelectCountry={selectCountry}
          onSelectCity={selectCity}
          onSearchFocus={openSearch}
        />

        <DesktopCategoryNav
          menuData={menuData}
          activeMenu={activeMenu}
          onSetActiveMenu={setActiveMenu}
        />
      </header>

      {/* Keeps desktop content below the fixed header. */}
      <div className="hidden h-[140px] lg:block" aria-hidden="true" />

      <SearchOverlay
        open={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          setSearchFocused(false);
        }}
      />

      <MobileMenuDrawer
        isOpen={mobileMenu}
        onClose={() => setMobileMenu(false)}
        country={country}
        city={city}
        menuData={menuData}
        activeMenu={activeMenu}
        onSetActiveMenu={setActiveMenu}
      />

      <ShopDrawers />
    </>
  );
}
