"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CountryFlag } from "../HeaderComponents";
import { FiCheck, FiChevronDown, FiMapPin, FiX } from "react-icons/fi";
import { cn, FlagAvatar } from "../Citydeliverydropdown";

function MobileCountryCard({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-pressed={selected}
      className={cn(
        "flex w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-2xl border bg-white px-2 py-2.5 transition xs:w-[84px]",
        selected
          ? "border-[#d9a441] bg-[#fdf8ee]"
          : "border-slate-200 hover:border-slate-300",
      )}
    >
      <FlagAvatar
        code={item.code}
        name={item.name}
        wrapperClassName="h-11 w-11 rounded-full bg-slate-100 xs:h-12 xs:w-12"
      />

      <span className="line-clamp-1 text-center text-[11px] font-semibold leading-tight text-[#1c3d36] xs:text-[12px]">
        {item.name}
      </span>
    </button>
  );
}

function MobileCityRow({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={cn(
        "flex w-full items-center justify-between border-b border-slate-100 px-3.5 py-2.5 text-left text-[14px] last:border-b-0 transition",
        selected
          ? "bg-[#faf6ee] font-semibold text-[#1c3d36]"
          : "text-[#172238] hover:bg-slate-50",
      )}
    >
      <span>{item}</span>
      {selected && <FiCheck className="text-[#b8863f]" />}
    </button>
  );
}

export default function CityDeliveryDropdownMobile({
  isOpen,
  onToggle,
  country,
  city,
  filteredCountries,
  onSelectCountry,
  onSelectCity,
}) {
  const [mounted, setMounted] = useState(false);
  const [cityListOpen, setCityListOpen] = useState(false);
  const [draftCountry, setDraftCountry] = useState(country);
  const [draftCity, setDraftCity] = useState(city);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setCityListOpen(false);
      return;
    }

    setDraftCountry(country);
    setDraftCity(city);
  }, [isOpen, country, city]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function handleDraftCountrySelect(item) {
    setDraftCountry(item);
    setDraftCity(item.cities?.[0] || "");
    setCityListOpen(false);
  }

  function handleConfirm() {
    if (draftCountry?.name !== country?.name) {
      onSelectCountry(draftCountry);
    }

    if (draftCity !== city) {
      onSelectCity(draftCity);
    }

    onToggle();
  }

  const modal =
    isOpen &&
    mounted &&
    createPortal(
      <div
        className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/45 sm:items-center sm:p-4"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onToggle();
          }
        }}
      >
        <div
          data-header-dropdown
          onMouseDown={(event) => event.stopPropagation()}
          className="relative max-h-[75dvh] w-full overflow-y-auto rounded-t-[24px] bg-white p-4 shadow-2xl xs:p-5 sm:max-w-[400px] sm:rounded-[24px]"
        >
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

          <div className="flex items-start justify-between gap-3">
            <h2 className="text-[19px] font-extrabold leading-tight text-[#1c3d36] xs:text-[22px]">
              Delivery preference
            </h2>

            <button
              type="button"
              onClick={onToggle}
              aria-label="Close delivery preferences"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-base text-[#1c3d36] transition hover:bg-slate-200"
            >
              <FiX />
            </button>
          </div>

          <p className="mt-2 text-[13px] leading-snug text-slate-500">
            You can always change these from your account setting
          </p>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1 pr-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filteredCountries.map((item) => (
              <MobileCountryCard
                key={item.name}
                item={item}
                selected={draftCountry?.name === item.name}
                onSelect={handleDraftCountrySelect}
              />
            ))}
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setCityListOpen((current) => !current);
              }}
              className="flex w-full items-center gap-3 rounded-[16px] border border-slate-200 px-3.5 py-3 text-left transition hover:border-slate-300"
            >
              <FiMapPin className="shrink-0 text-lg text-slate-400" />

              <span className="min-w-0 flex-1">
                <span className="block text-[11px] text-slate-400">
                  Delivery city
                </span>

                <strong className="block truncate text-[15px] font-bold text-[#1c3d36]">
                  {draftCity || "Select city"}
                </strong>
              </span>

              <FiChevronDown
                className={cn(
                  "ml-auto shrink-0 text-[18px] text-slate-400 transition-transform duration-200",
                  cityListOpen ? "rotate-180" : "rotate-0",
                )}
              />
            </button>

            {cityListOpen && (
              <div className="mt-2 max-h-[160px] overflow-y-auto rounded-[16px] border border-slate-100 bg-white">
                {draftCountry?.cities?.length ? (
                  draftCountry.cities.map((item) => (
                    <MobileCityRow
                      key={item}
                      item={item}
                      selected={draftCity === item}
                      onSelect={(value) => {
                        setDraftCity(value);
                        setCityListOpen(false);
                      }}
                    />
                  ))
                ) : (
                  <div className="px-4 py-5 text-center text-sm text-slate-500">
                    No cities available
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="sticky bottom-0 -mx-4 -mb-4 mt-4 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 xs:-mx-5 xs:-mb-5 xs:px-5 xs:pb-5">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!draftCountry || !draftCity}
              className="w-full rounded-full bg-[#1c3d36] py-2.5 text-center text-[14px] font-bold text-white transition hover:bg-[#16302b] disabled:cursor-not-allowed disabled:opacity-50 xs:text-[15px]"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>,
      document.body,
    );

  return (
    <div className="relative inline-block shrink-0" data-header-dropdown>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white pl-2 pr-3 text-black shadow-sm xs:h-12 xs:gap-2 xs:pl-2.5 xs:pr-3.5"
      >
        <CountryFlag
          code={country.code}
          name={country.name}
          className="h-5 w-7 shrink-0 rounded-full xs:h-6 xs:w-9"
        />

        <span className="whitespace-nowrap text-left leading-tight">
          <span className="block text-[9px] text-slate-500 xs:text-[10px]">
            Delivery to
          </span>

          <strong className="block text-sm font-bold text-black xs:text-base">
            {city}
          </strong>
        </span>

        <FiChevronDown
          className={cn(
            "shrink-0 text-black transition-transform duration-200 text-base xs:text-lg",
            isOpen ? "rotate-180" : "rotate-0",
          )}
        />
      </button>

      {modal}
    </div>
  );
}
