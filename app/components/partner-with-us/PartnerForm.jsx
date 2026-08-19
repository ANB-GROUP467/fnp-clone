"use client";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { FormInput, CustomFileInput } from "./PartnerFormFields";
import {
  productCategories,
  countries,
  phoneCountries,
  associationTypes,
} from "../../data/partnerData";

export default function PartnerForm() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState(
    phoneCountries[0],
  );
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);
  const [selectedAssociationType, setSelectedAssociationType] = useState("");
  const [associationOpen, setAssociationOpen] = useState(false);

  const phoneDropdownRef = useRef(null);
  const associationDropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        phoneDropdownRef.current &&
        !phoneDropdownRef.current.contains(event.target)
      ) {
        setPhoneCountryOpen(false);
      }
      if (
        associationDropdownRef.current &&
        !associationDropdownRef.current.contains(event.target)
      ) {
        setAssociationOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const toggleCategory = (category) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  };

  const toggleCountry = (country) => {
    setSelectedCountries((current) =>
      current.includes(country)
        ? current.filter((item) => item !== country)
        : [...current, country],
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    console.log({
      name: formData.get("name"),
      designation: formData.get("designation"),
      phoneCountryCode: selectedPhoneCountry.dialCode,
      phone: formData.get("phone"),
      email: formData.get("email"),
      companyName: formData.get("companyName"),
      companyProducts: formData.get("companyProducts"),
      companyLocation: formData.get("companyLocation"),
      website: formData.get("website"),
      associationType: selectedAssociationType,
      selectedCategories,
      selectedCountries,
      companyProfile: formData.get("companyProfile"),
      companyCatalogue: formData.get("companyCatalogue"),
      comments: formData.get("comments"),
    });
  };

  return (
    <div className="rounded-[14px] border border-[#DED8CC] bg-white p-4 shadow-[0_5px_20px_rgba(43,58,53,0.04)] sm:p-6">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <FormInput
            name="name"
            label="Enter your name"
            placeholder="Your Name *"
            required
          />

          <FormInput
            name="designation"
            label="Enter your designation"
            placeholder="Your Designation / Role *"
            required
          />
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
            >
              Enter Your Phone with country code
            </label>

            <div className="flex h-[46px] items-center rounded-[10px] border border-[#D9D3C7] bg-white transition focus-within:border-[#E0B87B] focus-within:ring-2 focus-within:ring-[#E0B87B]/20">
              <div
                ref={phoneDropdownRef}
                className="relative h-full shrink-0 border-r border-[#E8E3DA]"
              >
                <button
                  type="button"
                  onClick={() => setPhoneCountryOpen((prev) => !prev)}
                  className="flex h-full items-center gap-1.5 px-3 text-[11px] font-semibold text-[#2B3A35]"
                >
                  <span
                    className="h-[16px] w-[22px] shrink-0 rounded-[2px] bg-cover bg-center shadow-sm"
                    style={{
                      backgroundImage: `url(${selectedPhoneCountry.flag})`,
                    }}
                    aria-label={`${selectedPhoneCountry.code} flag`}
                  />
                  <span>{selectedPhoneCountry.dialCode}</span>
                  <FaChevronDown
                    className={`text-[8px] text-[#8F6B44] transition-transform duration-200 ${
                      phoneCountryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {phoneCountryOpen && (
                  <div className="absolute left-0 top-full z-20 mt-1 max-h-56 min-w-[160px] overflow-y-auto rounded-[8px] border border-[#D9D3C7] bg-white py-1 shadow-lg">
                    {phoneCountries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => {
                          setSelectedPhoneCountry(country);
                          setPhoneCountryOpen(false);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-[11px] font-semibold text-[#2B3A35] transition hover:bg-[#F8F6F1]"
                      >
                        <span
                          className="h-[16px] w-[22px] shrink-0 rounded-[2px] bg-cover bg-center shadow-sm"
                          style={{ backgroundImage: `url(${country.flag})` }}
                          aria-label={`${country.code} flag`}
                        />
                        <span className="min-w-[36px]">{country.code}</span>
                        <span>{country.dialCode}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number *"
                required
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-[12px] text-[#2B3A35] outline-none placeholder:text-[#9A978F]"
              />
            </div>
          </div>

          <FormInput
            name="email"
            label="Enter your email"
            type="email"
            placeholder="Your Email *"
            required
          />

          <FormInput
            name="companyName"
            label="Enter company name"
            placeholder="Your Company Name *"
            required
          />

          <FormInput
            name="companyProducts"
            label="Enter company products"
            placeholder="Your Company Products *"
            required
          />
        </div>

        {/* Product Category Checkboxes */}
        <div className="mt-6">
          <p className="mb-3 text-[11px] font-semibold text-[#2B3A35] sm:text-xs">
            Product Category
          </p>

          <div className="grid grid-cols-1 gap-x-7 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
            {productCategories.map((category) => {
              const checked = selectedCategories.includes(category);

              return (
                <label
                  key={category}
                  className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[15px] text-[#4D514D]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(category)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-[1px] flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[3px] border transition-all ${
                      checked
                        ? "border-[#2B3A35] bg-[#2B3A35]"
                        : "border-[#CFC8BB] bg-white"
                    }`}
                  >
                    {checked && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-2.5 w-2.5 fill-none stroke-[#F8DEA4]"
                      >
                        <path
                          d="M2.3 6.1 4.8 8.4 9.8 3.2"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span>{category}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <FormInput
            name="companyLocation"
            label="Enter company location(s)"
            placeholder="Your Company Location(s) *"
            required
          />

          <FormInput
            name="website"
            label="Enter company website"
            placeholder="Your Company Website *"
            required
          />

          <div>
            <label
              htmlFor="associationType"
              className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
            >
              Select Association Type
            </label>

            <div ref={associationDropdownRef} className="relative">
              <input
                type="hidden"
                id="associationType"
                name="associationType"
                value={selectedAssociationType}
              />

              <button
                type="button"
                onClick={() => setAssociationOpen((prev) => !prev)}
                className="flex h-[46px] w-full items-center justify-between rounded-[10px] border border-[#D9D3C7] bg-white px-4 text-left text-[11px] outline-none transition hover:border-[#B9915F] focus:border-[#E0B87B] focus:ring-2 focus:ring-[#E0B87B]/20"
              >
                <span
                  className={
                    selectedAssociationType
                      ? "text-[#2B3A35]"
                      : "text-[#8F6B44]"
                  }
                >
                  {selectedAssociationType || "Association Type *"}
                </span>
                <FaChevronDown
                  className={`text-[10px] text-[#8F6B44] transition-transform duration-200 ${
                    associationOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {associationOpen && (
                <div className="absolute left-0 top-full z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-[10px] border border-[#E0B87B] bg-[#F8F6F1] shadow-lg">
                  {associationTypes.map((type) => {
                    const selected = selectedAssociationType === type;

                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setSelectedAssociationType(type);
                          setAssociationOpen(false);
                        }}
                        className={`flex w-full items-center px-4 py-2.5 text-left text-[11px] font-medium transition ${
                          selected
                            ? "bg-[#2B3A35] text-[#F8DEA4]"
                            : "text-[#2B3A35] hover:bg-[#F8DEA4]/45"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-6">
          <p className="mb-3 text-[11px] font-semibold text-[#2B3A35] sm:text-xs">
            Interested in Association at
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {countries.map((country) => {
              const checked = selectedCountries.includes(country);

              return (
                <label
                  key={country}
                  className="flex cursor-pointer items-center gap-2 text-[10px] text-[#4D514D]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCountry(country)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-[14px] w-[14px] items-center justify-center rounded-[3px] border transition-all ${
                      checked
                        ? "border-[#2B3A35] bg-[#2B3A35]"
                        : "border-[#CFC8BB] bg-white"
                    }`}
                  >
                    {checked && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-2.5 w-2.5 fill-none stroke-[#F8DEA4]"
                      >
                        <path
                          d="M2.3 6.1 4.8 8.4 9.8 3.2"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span>{country}</span>
                </label>
              );
            })}
          </div>
        </div>
        <div className="mt-6 space-y-5">
          <CustomFileInput
            name="companyProfile"
            label="Upload Your Company Profile"
          />

          <CustomFileInput
            name="companyCatalogue"
            label="Upload Your Company Products / Catalogue"
          />
        </div>

        <div className="mt-6">
          <label
            htmlFor="comments"
            className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
          >
            Enter general comments
          </label>

          <textarea
            id="comments"
            name="comments"
            rows={5}
            placeholder="General Comments"
            className="min-h-[100px] w-full resize-y rounded-[10px] border border-[#D9D3C7] bg-white px-4 py-3 text-[12px] text-[#2B3A35] outline-none transition placeholder:text-[#9A978F] hover:border-[#B9915F] focus:border-[#E0B87B] focus:ring-2 focus:ring-[#E0B87B]/20"
          />
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className="min-w-[94px] rounded-full bg-[#2B3A35] px-6 py-3 text-[11px] font-bold text-[#F8DEA4] shadow-[0_6px_15px_rgba(43,58,53,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3C2211] hover:shadow-[0_8px_18px_rgba(60,34,17,0.22)] active:translate-y-0"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
