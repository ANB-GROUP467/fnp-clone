"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { CountryFlag } from "./HeaderComponents";

import {
  FiArrowLeft,
  FiCheck,
  FiChevronDown,
  FiEdit2,
  FiMapPin,
  FiSearch,
  FiX,
} from "react-icons/fi";

export default function CityDeliveryDropdown({
  variant = "desktop",
  isOpen,
  onToggle,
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
  const isMobile = variant === "mobile";

  const [mounted, setMounted] = useState(false);
  const [cityListOpen, setCityListOpen] = useState(false);

  const [draftCountry, setDraftCountry] = useState(country);
  const [draftCity, setDraftCity] = useState(city);

  /* ============================================================
     MOUNT CHECK FOR PORTAL
  ============================================================ */

  useEffect(() => {
    setMounted(true);
  }, []);

  /* ============================================================
     SYNC MOBILE DRAFT VALUES
  ============================================================ */

  useEffect(() => {
    if (!isOpen) {
      setCityListOpen(false);
      return;
    }

    setDraftCountry(country);
    setDraftCity(city);
  }, [isOpen, country, city]);

  /* ============================================================
     LOCK BODY SCROLL WHEN MOBILE MODAL IS OPEN
  ============================================================ */

  useEffect(() => {
    if (!isMobile || !isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobile, isOpen]);

  /* ============================================================
     MOBILE COUNTRY SELECTION
  ============================================================ */

  function handleDraftCountrySelect(item) {
    setDraftCountry(item);
    setDraftCity(item.cities?.[0] || "");
    setCityListOpen(false);
  }

  /* ============================================================
     MOBILE CONFIRM
  ============================================================ */

  function handleConfirm() {
    if (draftCountry?.name !== country?.name) {
      onSelectCountry(draftCountry);
    }

    if (draftCity !== city) {
      onSelectCity(draftCity);
    }

    onToggle();
  }

  /* ============================================================
     MOBILE MODAL
  ============================================================ */

  const mobileModal =
    isMobile &&
    isOpen &&
    mounted &&
    createPortal(
      <div
        className="
    fixed
    inset-x-0
    top-0
    bottom-[68px]
    z-[9999]

    flex
    items-end
    justify-center

    bg-black/45

    sm:bottom-0
    sm:items-center
    sm:p-4
  "
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onToggle();
          }
        }}
      >
        <div
          data-header-dropdown
          onMouseDown={(event) => event.stopPropagation()}
          className="
          relative
          max-h-[75dvh]
          w-full
          overflow-y-auto
          rounded-t-[24px]
          bg-white
          p-4
          pb-[calc(1rem+env(safe-area-inset-bottom))]

          shadow-2xl
          xs:p-5
          sm:max-w-[400px]
          sm:rounded-[24px]
          sm:pb-5
        "
        >
          <div
            className="
              mx-auto
              mb-3
              h-1.5
              w-10
              rounded-full
              bg-slate-200
              sm:hidden
            "
          />

          <div className="flex items-start justify-between gap-3">
            <h2
              className="
                text-[19px]
                font-extrabold
                leading-tight
                text-[#1c3d36]

                xs:text-[22px]
              "
            >
              Delivery preference
            </h2>

            <button
              type="button"
              onClick={onToggle}
              aria-label="Close delivery preferences"
              className="
                grid
                h-8
                w-8
                shrink-0
                place-items-center

                rounded-full

                bg-slate-100

                text-base
                text-[#1c3d36]

                transition

                hover:bg-slate-200
              "
            >
              <FiX />
            </button>
          </div>

          <p
            className="
              mt-2
              text-[13px]
              leading-snug
              text-slate-500
            "
          >
            You can always change these from your account setting
          </p>

          {/* ============================================================
              COUNTRY CARD LIST — visual only: switched from a
              horizontal pill (flag + name side by side) to a stacked
              square card (round flag on top, name centered below),
              with a gold ring around the selected card — matching the
              reference design. Data/logic unchanged: each card still
              renders its OWN flag/name (item.code / item.name) and
              selecting still calls handleDraftCountrySelect(item).
          ============================================================ */}
          <div
            className="
              mt-4
              flex
              gap-3
              overflow-x-auto
              pb-1
              pr-3
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {filteredCountries.map((item) => {
              const selected = draftCountry?.name === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleDraftCountrySelect(item)}
                  aria-pressed={selected}
                  className={`
                    flex
                    w-[76px]
                    shrink-0
                    flex-col
                    items-center
                    gap-1.5
                    rounded-2xl
                    border
                    bg-white
                    px-2
                    py-2.5
                    transition
                    xs:w-[84px]
                    ${
                      selected
                        ? "border-[#d9a441] bg-[#fdf8ee]"
                        : "border-slate-200 hover:border-slate-300"
                    }
                  `}
                >
                  <span
                    className="
                      grid
                      h-11
                      w-11
                      shrink-0
                      place-items-center
                      overflow-hidden
                      rounded-full
                      bg-slate-100
                      xs:h-12
                      xs:w-12
                    "
                  >
                    <CountryFlag
                      code={item.code}
                      name={item.name}
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span
                    className="
                      line-clamp-1
                      text-center
                      text-[11px]
                      font-semibold
                      leading-tight
                      text-[#1c3d36]

                      xs:text-[12px]
                    "
                  >
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setCityListOpen((current) => !current);
              }}
              className="
    flex
    w-full
    items-center
    gap-3
    rounded-[16px]
    border
    border-slate-200
    px-3.5
    py-3
    text-left
    transition
    hover:border-slate-300
  "
            >
              <FiMapPin
                className="
      shrink-0
      text-lg
      text-slate-400
    "
              />

              <span className="min-w-0 flex-1">
                <span
                  className="
        block
        text-[11px]
        text-slate-400
      "
                >
                  Delivery city
                </span>

                <strong
                  className="
        block
        truncate
        text-[15px]
        font-bold
        text-[#1c3d36]
      "
                >
                  {draftCity || "Select city"}
                </strong>
              </span>

              <FiChevronDown
                className={`
      ml-auto
      shrink-0
      text-[18px]
      text-slate-400
      transition-transform
      duration-200
      ${cityListOpen ? "rotate-180" : "rotate-0"}
    `}
              />
            </button>
            {cityListOpen && (
              <div
                className="
                  mt-2
                  max-h-[160px]
                  overflow-y-auto
                  rounded-[16px]
                  border
                  border-slate-100
                  bg-white
                "
              >
                {draftCountry?.cities?.length ? (
                  draftCountry.cities.map((item) => {
                    const selected = draftCity === item;

                    return (
                      <button
                        type="button"
                        key={item}
                        onClick={() => {
                          setDraftCity(item);
                          setCityListOpen(false);
                        }}
                        className={`
                          flex
                          w-full
                          items-center
                          justify-between
                          border-b
                         border-slate-100
                          px-3.5
                          py-2.5
                          text-left
                          text-[14px]
                          last:border-b-0
                          transition
                          ${
                            selected
                              ? "bg-[#faf6ee] font-semibold text-[#1c3d36]"
                              : "text-[#172238] hover:bg-slate-50"
                          }
                        `}
                      >
                        <span>{item}</span>

                        {selected && <FiCheck className="text-[#b8863f]" />}
                      </button>
                    );
                  })
                ) : (
                  <div
                    className="
                      px-4
                      py-5
                      text-center
                      text-sm
                      text-slate-500
                    "
                  >
                    No cities available
                  </div>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!draftCountry || !draftCity}
            className="
              mt-4
              w-full
              rounded-full
              bg-[#1c3d36]
              py-2.5
              text-center
              text-[14px]
              font-bold
              text-white
              transition
              hover:bg-[#16302b]
              disabled:cursor-not-allowed
              disabled:opacity-50
              xs:text-[15px]
            "
          >
            Confirm
          </button>
        </div>
      </div>,
      document.body,
    );

  return (
    <>
      <div
        className={isMobile ? "relative inline-block shrink-0" : "relative"}
        data-header-dropdown
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          className={
            isMobile
              ? `
                inline-flex
                h-11
                items-center
                gap-1.5
                rounded-full
                bg-white
                pl-2
                pr-3
                text-black
                shadow-sm
                xs:h-12
                xs:gap-2
                xs:pl-2.5
                xs:pr-3.5
              `
              : `
                flex
                h-[60px]
                min-w-[190px]
                items-center
                gap-3
                rounded-full
                bg-[#f3f6f9]
                px-4
                text-base
                font-semibold
                text-black
                transition
                hover:bg-[#edf1f5]
              `
          }
        >
          {isMobile ? (
            <CountryFlag
              code={country.code}
              name={country.name}
              className="
                h-5
                w-7
                shrink-0
                rounded-full
                xs:h-6
                xs:w-9
              "
            />
          ) : (
            <span
              className="
                grid
                h-9
                w-12
                shrink-0
                place-items-center
                overflow-hidden
                rounded-lg
                bg-[#1c3d36]
              "
            >
              <CountryFlag
                code={country.code}
                name={country.name}
                className="h-full w-full object-cover"
              />
            </span>
          )}
          {isMobile ? (
            <span className="whitespace-nowrap text-left leading-tight">
              <span
                className="
                  block
                  text-[9px]
                  text-slate-500
                  xs:text-[10px]
                "
              >
                Delivery to
              </span>

              <strong
                className="
    block
    text-sm
    font-bold
    text-black
    xs:text-base
  "
              >
                {city}
              </strong>
            </span>
          ) : (
            <span className="min-w-0 flex-1 truncate text-left text-black">
              {city}
            </span>
          )}

          <FiChevronDown
            className={`
              shrink-0
              text-black
              transition-transform
              duration-200
              ${isMobile ? "text-base xs:text-lg" : "text-xl"}
              ${isOpen ? "rotate-180" : "rotate-0"}
            `}
          />
        </button>
        {!isMobile && isOpen && (
          <div
            className="
              absolute
              left-0
              top-[72px]
              z-[90]
              h-[455px]
              w-[320px]
              rounded-[18px]
              border
              border-slate-200
              bg-white
              px-5
              pb-4
              pt-5
              shadow-[0_16px_35px_rgba(15,23,42,0.18)]
              before:absolute
              before:-top-2
              before:left-[78px]
              before:h-4
              before:w-4
              before:rotate-45
              before:border-l
              before:border-t
              before:border-slate-200
              before:bg-white
            "
          >
            {locationView === "countries" ? (
              <>
                <div className="relative flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSetLocationView("cities")}
                    className="
                      grid
                      h-8
                      w-8
                      place-items-center
                      rounded-full
                      hover:bg-slate-100
                    "
                    aria-label="Back to delivery city"
                  >
                    <FiArrowLeft className="text-xl" />
                  </button>

                  <h2 className="text-[17px] font-bold text-[#1c3d36]">
                    Recipient location
                  </h2>
                </div>
                <label
                  className="
                    relative
                    mt-3
                    flex
                    h-[50px]
                    items-center
                    rounded-xl
                    border
                    border-[#d7deea]
                    px-4
                  "
                >
                  <FiSearch className="text-lg text-[#1c3d36]" />

                  <input
                    value={countrySearch}
                    onChange={(event) => onSetCountrySearch(event.target.value)}
                    placeholder="Search country"
                    className="
                      h-full
                      min-w-0
                      flex-1
                      bg-transparent
                      px-3
                      text-sm
                      outline-none
                    "
                  />
                </label>
                <div
                  className="
                    relative
                    mt-3
                    max-h-[320px]
                    overflow-y-auto

                    pr-1
                  "
                >
                  {filteredCountries.map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => onSelectCountry(item)}
                      className="
                        flex
                        w-full
                        items-center
                        gap-3
                        border-b
                        border-[#e6eaf0]
                        py-3
                        text-left
                        text-sm
                        transition
                        hover:bg-slate-50
                      "
                    >
                      <span
                        className="
                          grid
                          h-8
                          w-11
                          shrink-0
                          place-items-center
                          overflow-hidden
                          rounded-md
                          bg-slate-100
                        "
                      >
                        <CountryFlag
                          code={item.code}
                          name={item.name}
                          className="h-full w-full object-cover"
                        />
                      </span>

                      <span className="flex-1">{item.name}</span>

                      {country.name === item.name && (
                        <span
                          className="
                            grid
                            h-6
                            w-6
                            place-items-center
                            rounded-full
                            bg-[#1c3d36]
                            text-white
                          "
                        >
                          <FiCheck />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2 className="text-[17px] font-bold text-[#1c3d36]">
                  Recipient location
                </h2>

                <p className="mt-4 text-sm text-[#53647d]">Delivery in</p>
                <div
                  className="
                    mt-2

                    flex
                    h-[54px]
                    items-center

                    gap-3

                    rounded-xl

                    border
                    border-[#cfd8e6]

                    px-4
                  "
                >
                  <span
                    className="
                      grid
                      h-8
                      w-11
                      shrink-0
                      place-items-center

                      overflow-hidden

                      rounded-md

                      bg-slate-100
                    "
                  >
                    <CountryFlag
                      code={country.code}
                      name={country.name}
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="flex-1 text-sm font-medium">
                    {country.name}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSetLocationView("countries")}
                    className="
                      grid
                      h-9
                      w-9
                      place-items-center

                      rounded-full

                      hover:bg-slate-100
                    "
                    aria-label="Change country"
                  >
                    <FiEdit2 />
                  </button>
                </div>

                <p className="mt-4 text-sm font-semibold text-[#53647d]">
                  Delivery city
                </p>

                <div className="mt-1 max-h-[250px] overflow-y-auto">
                  {country.cities?.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        onSelectCity(item);
                        onToggle();
                      }}
                      className={`
                        flex
                        w-full
                        items-center

                        border-b
                        border-slate-100

                        px-3
                        py-3

                        text-left
                        text-sm
                        font-semibold

                        hover:bg-slate-50

                        ${city === item ? "text-[#1c3d36]" : "text-[#173f36]"}
                      `}
                    >
                      <span className="flex-1">{item}</span>

                      {city === item && (
                        <span
                          className="
                            grid
                            h-7
                            w-7
                            place-items-center

                            rounded-full

                            bg-[#1c3d36]

                            text-white
                          "
                        >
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

      {mobileModal}
    </>
  );
}
