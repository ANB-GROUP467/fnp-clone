"use client";

import { FiArrowLeft, FiChevronDown, FiEdit2, FiSearch } from "react-icons/fi";
import { cn, FlagAvatar, CheckBadge } from "./Citydeliverydropdown";

function DesktopCountryRow({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="flex w-full items-center gap-3 border-b border-[#e6eaf0] py-3 text-left text-sm transition hover:bg-slate-50"
    >
      <FlagAvatar
        code={item.code}
        name={item.name}
        wrapperClassName="h-8 w-11 rounded-md bg-slate-100"
      />

      <span className="flex-1">{item.name}</span>

      {selected && <CheckBadge className="h-6 w-6" />}
    </button>
  );
}

function DesktopCityRow({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-center border-b border-slate-100 px-3 py-3 text-left text-sm font-semibold hover:bg-slate-50",
        selected ? "text-[#1c3d36]" : "text-[#173f36]",
      )}
    >
      <span className="flex-1">{item}</span>
      {selected && <CheckBadge className="h-7 w-7" />}
    </button>
  );
}

export default function CityDeliveryDropdownDesktop({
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
  return (
    <div className="relative" data-header-dropdown>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="flex h-[60px] min-w-[190px] items-center gap-3 rounded-full bg-[#f3f6f9] px-4 text-base font-semibold text-black transition hover:bg-[#edf1f5]"
      >
        <FlagAvatar
          code={country.code}
          name={country.name}
          wrapperClassName="h-9 w-12 rounded-lg bg-[#1c3d36]"
        />

        <span className="min-w-0 flex-1 truncate text-left text-black">
          {city}
        </span>

        <FiChevronDown
          className={cn(
            "shrink-0 text-black transition-transform duration-200 text-xl",
            isOpen ? "rotate-180" : "rotate-0",
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-[72px] z-[90] h-[455px] w-[320px] rounded-[18px] border border-slate-200 bg-white px-5 pb-4 pt-5 shadow-[0_16px_35px_rgba(15,23,42,0.18)] before:absolute before:-top-2 before:left-[78px] before:h-4 before:w-4 before:rotate-45 before:border-l before:border-t before:border-slate-200 before:bg-white">
          {locationView === "countries" ? (
            <>
              <div className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSetLocationView("cities")}
                  className="grid h-8 w-8 place-items-center rounded-full hover:bg-slate-100"
                  aria-label="Back to delivery city"
                >
                  <FiArrowLeft className="text-xl" />
                </button>

                <h2 className="text-[17px] font-bold text-[#1c3d36]">
                  Recipient location
                </h2>
              </div>

              <label className="relative mt-3 flex h-[50px] items-center rounded-xl border border-[#d7deea] px-4">
                <FiSearch className="text-lg text-[#1c3d36]" />

                <input
                  value={countrySearch}
                  onChange={(event) => onSetCountrySearch(event.target.value)}
                  placeholder="Search country"
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
                />
              </label>

              <div className="relative mt-3 max-h-[320px] overflow-y-auto pr-1">
                {filteredCountries.map((item) => (
                  <DesktopCountryRow
                    key={item.name}
                    item={item}
                    selected={country.name === item.name}
                    onSelect={onSelectCountry}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-[17px] font-bold text-[#1c3d36]">
                Recipient location
              </h2>

              <p className="mt-4 text-sm text-[#53647d]">Delivery in</p>

              <div className="mt-2 flex h-[54px] items-center gap-3 rounded-xl border border-[#cfd8e6] px-4">
                <FlagAvatar
                  code={country.code}
                  name={country.name}
                  wrapperClassName="h-8 w-11 rounded-md bg-slate-100"
                />

                <span className="flex-1 text-sm font-medium">
                  {country.name}
                </span>

                <button
                  type="button"
                  onClick={() => onSetLocationView("countries")}
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-slate-100"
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
                  <DesktopCityRow
                    key={item}
                    item={item}
                    selected={city === item}
                    onSelect={() => {
                      onSelectCity(item);
                      onToggle();
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
