"use client";

import { useMemo, useState } from "react";
import MobileBottomSheet from "./MobileBottomSheet";

const COUNTRIES = [
  { name: "Afghanistan", code: "+93", iso: "AF" },
  { name: "Albania", code: "+355", iso: "AL" },
  { name: "Algeria", code: "+213", iso: "DZ" },
  { name: "Andorra", code: "+376", iso: "AD" },
  { name: "Angola", code: "+244", iso: "AO" },
  { name: "Argentina", code: "+54", iso: "AR" },
  { name: "Armenia", code: "+374", iso: "AM" },
  { name: "Australia", code: "+61", iso: "AU" },
  { name: "Austria", code: "+43", iso: "AT" },
  { name: "Azerbaijan", code: "+994", iso: "AZ" },

  { name: "Bahrain", code: "+973", iso: "BH" },
  { name: "Bangladesh", code: "+880", iso: "BD" },
  { name: "Belarus", code: "+375", iso: "BY" },
  { name: "Belgium", code: "+32", iso: "BE" },
  { name: "Bolivia", code: "+591", iso: "BO" },
  { name: "Brazil", code: "+55", iso: "BR" },
  { name: "Brunei", code: "+673", iso: "BN" },
  { name: "Bulgaria", code: "+359", iso: "BG" },

  { name: "Cambodia", code: "+855", iso: "KH" },
  { name: "Cameroon", code: "+237", iso: "CM" },
  { name: "Canada", code: "+1", iso: "CA" },
  { name: "Chile", code: "+56", iso: "CL" },
  { name: "China", code: "+86", iso: "CN" },
  { name: "Colombia", code: "+57", iso: "CO" },
  { name: "Costa Rica", code: "+506", iso: "CR" },
  { name: "Croatia", code: "+385", iso: "HR" },
  { name: "Cyprus", code: "+357", iso: "CY" },
  { name: "Czech Republic", code: "+420", iso: "CZ" },

  { name: "Denmark", code: "+45", iso: "DK" },
  { name: "Dominican Republic", code: "+1", iso: "DO" },

  { name: "Ecuador", code: "+593", iso: "EC" },
  { name: "Egypt", code: "+20", iso: "EG" },
  { name: "Estonia", code: "+372", iso: "EE" },
  { name: "Ethiopia", code: "+251", iso: "ET" },

  { name: "Finland", code: "+358", iso: "FI" },
  { name: "France", code: "+33", iso: "FR" },

  { name: "Georgia", code: "+995", iso: "GE" },
  { name: "Germany", code: "+49", iso: "DE" },
  { name: "Ghana", code: "+233", iso: "GH" },
  { name: "Greece", code: "+30", iso: "GR" },

  { name: "Hong Kong", code: "+852", iso: "HK" },
  { name: "Hungary", code: "+36", iso: "HU" },

  { name: "Iceland", code: "+354", iso: "IS" },
  { name: "India", code: "+91", iso: "IN" },
  { name: "Indonesia", code: "+62", iso: "ID" },
  { name: "Iran", code: "+98", iso: "IR" },
  { name: "Iraq", code: "+964", iso: "IQ" },
  { name: "Ireland", code: "+353", iso: "IE" },
  { name: "Italy", code: "+39", iso: "IT" },

  { name: "Japan", code: "+81", iso: "JP" },
  { name: "Jordan", code: "+962", iso: "JO" },

  { name: "Kazakhstan", code: "+7", iso: "KZ" },
  { name: "Kenya", code: "+254", iso: "KE" },
  { name: "Kuwait", code: "+965", iso: "KW" },
  { name: "Kyrgyzstan", code: "+996", iso: "KG" },

  { name: "Lebanon", code: "+961", iso: "LB" },
  { name: "Libya", code: "+218", iso: "LY" },
  { name: "Lithuania", code: "+370", iso: "LT" },
  { name: "Luxembourg", code: "+352", iso: "LU" },

  { name: "Malaysia", code: "+60", iso: "MY" },
  { name: "Maldives", code: "+960", iso: "MV" },
  { name: "Malta", code: "+356", iso: "MT" },
  { name: "Mexico", code: "+52", iso: "MX" },
  { name: "Morocco", code: "+212", iso: "MA" },

  { name: "Nepal", code: "+977", iso: "NP" },
  { name: "Netherlands", code: "+31", iso: "NL" },
  { name: "New Zealand", code: "+64", iso: "NZ" },
  { name: "Nigeria", code: "+234", iso: "NG" },
  { name: "Norway", code: "+47", iso: "NO" },

  { name: "Oman", code: "+968", iso: "OM" },

  { name: "Pakistan", code: "+92", iso: "PK" },
  { name: "Palestine", code: "+970", iso: "PS" },
  { name: "Philippines", code: "+63", iso: "PH" },
  { name: "Poland", code: "+48", iso: "PL" },
  { name: "Portugal", code: "+351", iso: "PT" },

  { name: "Qatar", code: "+974", iso: "QA" },

  { name: "Romania", code: "+40", iso: "RO" },
  { name: "Russia", code: "+7", iso: "RU" },

  { name: "Saudi Arabia", code: "+966", iso: "SA" },
  { name: "Serbia", code: "+381", iso: "RS" },
  { name: "Singapore", code: "+65", iso: "SG" },
  { name: "Slovakia", code: "+421", iso: "SK" },
  { name: "Slovenia", code: "+386", iso: "SI" },
  { name: "South Africa", code: "+27", iso: "ZA" },
  { name: "South Korea", code: "+82", iso: "KR" },
  { name: "Spain", code: "+34", iso: "ES" },
  { name: "Sri Lanka", code: "+94", iso: "LK" },
  { name: "Sudan", code: "+249", iso: "SD" },
  { name: "Sweden", code: "+46", iso: "SE" },
  { name: "Switzerland", code: "+41", iso: "CH" },
  { name: "Syria", code: "+963", iso: "SY" },

  { name: "Taiwan", code: "+886", iso: "TW" },
  { name: "Thailand", code: "+66", iso: "TH" },
  { name: "Tunisia", code: "+216", iso: "TN" },
  { name: "Turkey", code: "+90", iso: "TR" },

  { name: "Ukraine", code: "+380", iso: "UA" },
  {
    name: "United Arab Emirates",
    code: "+971",
    iso: "AE",
  },
  { name: "United Kingdom", code: "+44", iso: "GB" },
  { name: "United States", code: "+1", iso: "US" },
  { name: "Uzbekistan", code: "+998", iso: "UZ" },

  { name: "Vietnam", code: "+84", iso: "VN" },

  { name: "Yemen", code: "+967", iso: "YE" },

  { name: "Zambia", code: "+260", iso: "ZM" },
  { name: "Zimbabwe", code: "+263", iso: "ZW" },
];

// Real flag image from flagcdn (SVG scales crisply on any mobile screen,
// unlike emoji flags which render as plain ISO letters on many Android devices).
function getFlagUrl(iso) {
  if (!iso) return null;
  return `https://flagcdn.com/w40/${iso.toLowerCase()}.png`;
}

export { COUNTRIES, getFlagUrl };

export default function CountryCodeSheet({
  open,
  onClose,
  selectedCountry,
  onSelect,
}) {
  const [query, setQuery] = useState("");

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;

    return COUNTRIES.filter((country) => {
      return (
        country.name.toLowerCase().includes(q) ||
        country.code.replace("+", "").includes(q.replace("+", "")) ||
        country.iso.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const handleSelect = (country) => {
    onSelect?.(country);
    onClose?.();
  };

  const handleClose = () => {
    setQuery("");
    onClose?.();
  };

  return (
    <MobileBottomSheet
      open={open}
      onClose={handleClose}
      title="Select Country Code"
      maxHeight="50dvh"
      zIndex={350}
      showFooterBorder={false}
      overlayClassName="bg-black/55"
    >
      {/* SEARCH BAR */}
      <div className="sticky top-0 z-10 bg-white px-7 pb-3 pt-1">
        <div className="flex items-center gap-2 rounded-full bg-[#f2f4f5] px-4 py-3">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0 text-[#667085]"
          >
            <path
              d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm10 2-4.35-4.35"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="text"
            inputMode="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search country or code"
            className="w-full bg-transparent text-[16px] text-[#111827] placeholder:text-[#98A2B3] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="shrink-0 text-[#98A2B3]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6 6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="pb-[calc(20px+env(safe-area-inset-bottom))]">
        {filteredCountries.length === 0 ? (
          <div className="px-7 py-10 text-center text-[15px] text-[#667085]">
            No countries found for &ldquo;{query}&rdquo;
          </div>
        ) : (
          filteredCountries.map((country) => {
            const selected = selectedCountry?.iso === country.iso;

            return (
              <button
                key={`${country.iso}-${country.code}`}
                type="button"
                onClick={() => handleSelect(country)}
                className={`flex w-full items-center gap-4 px-7 py-[17px] text-left transition active:bg-black/[0.04] ${
                  selected ? "bg-[#173f36]/5" : ""
                }`}
              >
                {/* FLAG */}
                <span
                  aria-hidden="true"
                  className="flex w-[54px] shrink-0 items-center justify-center"
                >
                  <img
                    src={getFlagUrl(country.iso)}
                    alt=""
                    width={28}
                    height={20}
                    loading="lazy"
                    className="h-[20px] w-[28px] rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.06)]"
                  />
                </span>

                {/* CODE */}
                <span className="w-[100px] shrink-0 text-[20px] font-medium text-[#111827]">
                  {country.code}
                </span>

                {/* COUNTRY NAME */}
                <span
                  className={`min-w-0 flex-1 text-right text-[17px] ${
                    selected ? "font-semibold text-[#173f36]" : "text-[#667085]"
                  }`}
                >
                  {country.name}
                </span>
              </button>
            );
          })
        )}
      </div>
    </MobileBottomSheet>
  );
}
