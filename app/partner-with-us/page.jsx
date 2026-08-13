"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  FaHeadset,
  FaScrewdriverWrench,
  FaMoneyCheckDollar,
  FaUpload,
  FaChevronDown,
} from "react-icons/fa6";
import SiteHeader from "../components/header/SitHeader";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import logo from "../../public/logo.png.jpeg";

const productCategories = [
  "Cakes & Desserts",
  "Coffee & Beverages",
  "Flowers & Gift Accessories",
  "Bakery & Patisserie Products",
  "Packaging",
  "Home & Personal Care",
  "Services & Logistics",
  "IT & Automation",
  "Décor & Gift Items",
  "Beauty & Wellbeing Products",
  "Personalised Gift Items",
  "Any other type",
];

const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "Bahrain"];

const phoneCountries = [
  { code: "KSA", dialCode: "+966", flag: "https://flagcdn.com/w40/sa.png" },
  { code: "QATAR", dialCode: "+974", flag: "https://flagcdn.com/w40/qa.png" },
  { code: "PH", dialCode: "+63", flag: "https://flagcdn.com/w40/ph.png" },
  { code: "UAE", dialCode: "+971", flag: "https://flagcdn.com/w40/ae.png" },
];

const associationTypes = [
  "Supplier / Vendor",
  "Corporate Partner",
  "Strategic Partner",
  "Logistics Partner",
  "Service Provider",
  "Other",
];

const benefits = [
  {
    id: 1,
    type: "logo",
    title: "Use of brand name",
  },
  {
    id: 2,
    icon: FaHeadset,
    title: "Partner Support",
  },
  {
    id: 3,
    icon: FaScrewdriverWrench,
    title: "Dedicated partner support team",
  },
  {
    id: 4,
    icon: FaMoneyCheckDollar,
    title: "Timely payments",
  },
];

function FormInput({
  label,
  required = false,
  placeholder,
  name,
  type = "text",
}) {
  return (
    <div className="w-full">
      <label
        htmlFor={name}
        className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="
          h-[46px] w-full rounded-[10px]
          border border-[#D9D3C7]
          bg-white px-4
          text-[12px] text-[#2B3A35]
          outline-none transition-all duration-200
          placeholder:text-[#9A978F]
          hover:border-[#B9915F]
          focus:border-[#E0B87B]
          focus:ring-2 focus:ring-[#E0B87B]/20
        "
      />
    </div>
  );
}

function CustomFileInput({ label, name }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  return (
    <div className="w-full">
      <label
        htmlFor={name}
        className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
      >
        {label}
      </label>

      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          setFileName(file?.name || "");
        }}
      />

      <div
        className="
          flex min-h-[56px] items-center justify-between gap-3
          rounded-[10px] border border-[#D9D3C7]
          bg-white px-4 py-2
          transition-colors
          hover:border-[#B9915F]
        "
      >
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-[#2B3A35]">
            {fileName || "No file chosen"}
          </p>

          <p className="mt-1 text-[9px] text-[#949089]">
            Max size allowed – 6 MB
          </p>
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="
            flex shrink-0 items-center gap-2 rounded-full
            border border-[#8F6B44]
            bg-[#F8DEA4]/35
            px-4 py-2
            text-[10px] font-semibold text-[#3C2211]
            transition-all duration-200
            hover:bg-[#E0B87B]
          "
        >
          <FaUpload className="text-[10px]" />
          Choose File
        </button>
      </div>
    </div>
  );
}

function BenefitCard({ benefit }) {
  const Icon = benefit.icon;

  return (
    <div
      className="
        flex min-h-[150px] flex-col items-center justify-center
        rounded-[12px] border border-[#DED8CC]
        bg-white p-5 text-center
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#E0B87B]
        hover:shadow-[0_12px_30px_rgba(60,34,17,0.08)]
      "
    >
      {benefit.type === "logo" ? (
        <div className="relative mb-4 h-11 w-11 overflow-hidden rounded-full">
          <Image
            src={logo}
            alt="لمسة لطف"
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          className="
            mb-4 flex h-11 w-11 items-center justify-center
            rounded-full bg-[#2B3A35]
            text-[#F8DEA4]
            shadow-sm
          "
        >
          <Icon className="text-[18px]" />
        </div>
      )}

      <p className="max-w-[120px] text-[11px] font-medium leading-4 text-[#2B3A35]">
        {benefit.title}
      </p>
    </div>
  );
}

export default function PartnerWithUsPage() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState(
    phoneCountries[0],
  );
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);
  const [selectedAssociationType, setSelectedAssociationType] = useState("");
  const [associationOpen, setAssociationOpen] = useState(false);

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
      phone: formData.get("phone"),
      email: formData.get("email"),
      companyName: formData.get("companyName"),
      companyProducts: formData.get("companyProducts"),
      companyLocation: formData.get("companyLocation"),
      website: formData.get("website"),
      associationType: formData.get("associationType"),
      comments: formData.get("comments"),
      selectedCategories,
      selectedCountries,
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1]">
      <SiteHeader />
      <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="mx-auto w-full max-w-[1120px]">
          <div className="mb-5">
            <p className="mb-1 text-sm font-semibold uppercase tracking-[0.22em] text-[#8F6B44] sm:text-base">
              لمسة لطف
            </p>

            <h1
              className="
                text-[27px] font-extrabold uppercase
                leading-tight tracking-[-0.025em]
                text-[#2B3A35]
                sm:text-[32px]
                lg:text-[35px]
              "
            >
              Become a Partner Today!
            </h1>

            <div className="mt-3 h-[3px] w-16 rounded-full bg-[#E0B87B]" />
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_292px]">
            <div
              className="
                rounded-[14px]
                border border-[#DED8CC]
                bg-white
                p-4
                shadow-[0_5px_20px_rgba(43,58,53,0.04)]
                sm:p-6
              "
            >
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
                  <FormInput
                    name="name"
                    label="Enter your name"
                    placeholder="Your Name *"
                  />

                  <FormInput
                    name="designation"
                    label="Enter your designation"
                    placeholder="Your Designation / Role *"
                  />

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
                    >
                      Enter Your Phone with country code
                    </label>

                    <div
                      className="
                        flex h-[46px] items-center
                        rounded-[10px]
                        border border-[#D9D3C7]
                        bg-white
                        transition
                        focus-within:border-[#E0B87B]
                        focus-within:ring-2
                        focus-within:ring-[#E0B87B]/20
                      "
                    >
                      <div className="relative h-full shrink-0 border-r border-[#E8E3DA]">
                        <button
                          type="button"
                          onClick={() =>
                            setPhoneCountryOpen((current) => !current)
                          }
                          className="
                            flex h-full items-center gap-1.5
                            px-3 text-[11px] font-semibold
                            text-[#2B3A35]
                          "
                        >
                          <span
                            className="h-[16px] w-[22px] shrink-0 rounded-[2px] bg-cover bg-center shadow-sm"
                            style={{
                              backgroundImage: `url(${selectedPhoneCountry.flag})`,
                            }}
                            aria-label={`${selectedPhoneCountry.code} flag`}
                          />

                          <span>{selectedPhoneCountry.dialCode}</span>

                          <FaChevronDown className="text-[8px] text-[#8F6B44]" />
                        </button>

                        {phoneCountryOpen && (
                          <div className="absolute left-0 top-full z-20 mt-1 min-w-[150px] overflow-hidden rounded-[8px] border border-[#D9D3C7] bg-white shadow-lg">
                            {phoneCountries.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => {
                                  setSelectedPhoneCountry(country);
                                  setPhoneCountryOpen(false);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-2 text-left text-[11px] font-semibold text-[#2B3A35] hover:bg-[#F8F6F1]"
                              >
                                <span
                                  className="h-[16px] w-[22px] shrink-0 rounded-[2px] bg-cover bg-center shadow-sm"
                                  style={{
                                    backgroundImage: `url(${country.flag})`,
                                  }}
                                  aria-label={`${country.code} flag`}
                                />
                                <span className="min-w-[42px]">
                                  {country.code}
                                </span>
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
                        className="
                          h-full min-w-0 flex-1 bg-transparent
                          px-3 text-[12px] text-[#2B3A35]
                          outline-none
                          placeholder:text-[#9A978F]
                        "
                      />
                    </div>
                  </div>

                  <FormInput
                    name="email"
                    label="Enter your email"
                    type="email"
                    placeholder="Your Email"
                  />

                  <FormInput
                    name="companyName"
                    label="Enter company name"
                    placeholder="Your Company Name *"
                  />

                  <FormInput
                    name="companyProducts"
                    label="Enter company products"
                    placeholder="Your Company Products *"
                  />
                </div>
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
                          className="
                            flex cursor-pointer items-start gap-2.5
                            text-[10px] leading-[15px]
                            text-[#4D514D]
                          "
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCategory(category)}
                            className="peer sr-only"
                          />

                          <span
                            className={`
                              mt-[1px] flex h-[14px] w-[14px] shrink-0
                              items-center justify-center rounded-[3px]
                              border transition-all
                              ${
                                checked
                                  ? "border-[#2B3A35] bg-[#2B3A35]"
                                  : "border-[#CFC8BB] bg-white"
                              }
                            `}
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

                <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
                  <FormInput
                    name="companyLocation"
                    label="Enter company location(s)"
                    placeholder="Your Company Location(s) *"
                  />

                  <FormInput
                    name="website"
                    label="Enter company website"
                    placeholder="Your Company Website *"
                  />

                  <div>
                    <label
                      htmlFor="associationType"
                      className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
                    >
                      Select Association Type
                    </label>

                    <div className="relative">
                      <input
                        type="hidden"
                        id="associationType"
                        name="associationType"
                        value={selectedAssociationType}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setAssociationOpen((current) => !current)
                        }
                        className="
                          flex h-[46px] w-full items-center justify-between
                          rounded-[10px]
                          border border-[#D9D3C7]
                          bg-white px-4
                          text-left text-[11px]
                          outline-none transition
                          hover:border-[#B9915F]
                          focus:border-[#E0B87B]
                          focus:ring-2 focus:ring-[#E0B87B]/20
                        "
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

                        <FaChevronDown className="text-[10px] text-[#8F6B44]" />
                      </button>

                      {associationOpen && (
                        <div className="absolute left-0 top-full z-20 mt-1 w-full overflow-hidden rounded-[10px] border border-[#E0B87B] bg-[#F8F6F1] shadow-lg">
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
                            className={`
                              flex h-[14px] w-[14px]
                              items-center justify-center rounded-[3px]
                              border transition-all
                              ${
                                checked
                                  ? "border-[#2B3A35] bg-[#2B3A35]"
                                  : "border-[#CFC8BB] bg-white"
                              }
                            `}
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
                    className="
                      min-h-[100px] w-full resize-y
                      rounded-[10px]
                      border border-[#D9D3C7]
                      bg-white px-4 py-3
                      text-[12px] text-[#2B3A35]
                      outline-none transition
                      placeholder:text-[#9A978F]
                      hover:border-[#B9915F]
                      focus:border-[#E0B87B]
                      focus:ring-2 focus:ring-[#E0B87B]/20
                    "
                  />
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="submit"
                    className="
                      min-w-[94px] rounded-full
                      bg-[#2B3A35]
                      px-6 py-3
                      text-[11px] font-bold text-[#F8DEA4]
                      shadow-[0_6px_15px_rgba(43,58,53,0.18)]
                      transition-all duration-200
                      hover:-translate-y-0.5
                      hover:bg-[#3C2211]
                      hover:shadow-[0_8px_18px_rgba(60,34,17,0.22)]
                      active:translate-y-0
                    "
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>

            <aside className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-2">
              {benefits.map((benefit) => (
                <BenefitCard key={benefit.id} benefit={benefit} />
              ))}
            </aside>
          </div>
        </div>
      </section>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
