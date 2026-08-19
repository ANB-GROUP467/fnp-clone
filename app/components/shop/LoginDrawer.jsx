"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaApple, FaGoogle } from "react-icons/fa";
import { FiChevronDown, FiMail, FiSmartphone } from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";
import DrawerShell from "./DrawerShell";

const CALLING_CODES = [
  {
    code: "AE",
    name: "United Arab Emirates",
    dialCode: "+971",
    flag: "https://flagcdn.com/w80/ae.png",
  },
  {
    code: "QA",
    name: "Qatar",
    dialCode: "+974",
    flag: "https://flagcdn.com/w80/qa.png",
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    dialCode: "+966",
    flag: "https://flagcdn.com/w80/sa.png",
  },
  {
    code: "MY",
    name: "Malaysia",
    dialCode: "+60",
    flag: "https://flagcdn.com/w80/my.png",
  },
  {
    code: "PH",
    name: "Philippines",
    dialCode: "+63",
    flag: "https://flagcdn.com/w80/ph.png",
  },
];

function LoginOption({ icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-[#dce3ec] bg-white text-sm font-semibold text-[#081329] transition hover:border-[#768600] hover:bg-[#f8fae7] sm:h-14 sm:gap-3 sm:text-base"
    >
      <span className="text-lg sm:text-2xl">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

export default function LoginDrawer() {
  const { activeDrawer, closeDrawer } = useShop();

  const [loginMethod, setLoginMethod] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(CALLING_CODES[2]);
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);

  const countryPickerRef = useRef(null);

  const validMobile = /^[0-9]{7,12}$/.test(mobile);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validForm = loginMethod === "mobile" ? validMobile : validEmail;

  useEffect(() => {
    const closeCountryMenu = (event) => {
      if (
        countryPickerRef.current &&
        !countryPickerRef.current.contains(event.target)
      ) {
        setCountryMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeCountryMenu);
    return () => document.removeEventListener("pointerdown", closeCountryMenu);
  }, []);

  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    setCountryMenuOpen(false);
    setMobile("");
  };

  const handleMethodChange = (method) => {
    setLoginMethod(method);
    setCountryMenuOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validForm) return;

    if (loginMethod === "mobile") {
      console.log("Send OTP to:", `${selectedCountry.dialCode}${mobile}`);
      return;
    }

    console.log("Send verification to:", email);
  };

  const handleClose = () => {
    setCountryMenuOpen(false);
    closeDrawer();
  };

  return (
    <DrawerShell
      open={activeDrawer === "login"}
      onClose={handleClose}
      ariaLabel="Login"
    >
      <div className="flex min-h-full flex-col px-4 pb-4 pt-4 sm:px-8 sm:pb-7 sm:pt-7">
        <h2 className="text-xl font-bold leading-none text-[#081329] sm:hidden">
          Login
        </h2>

        <div
          role="tablist"
          aria-label="Choose login method"
          className="mt-4 grid grid-cols-2 gap-2 sm:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={loginMethod === "mobile"}
            onClick={() => handleMethodChange("mobile")}
            className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold transition ${
              loginMethod === "mobile"
                ? "bg-[#768600] text-white"
                : "border border-[#dce3ec] bg-white text-[#607394]"
            }`}
          >
            <FiSmartphone className="text-base" />
            Mobile
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={loginMethod === "email"}
            onClick={() => handleMethodChange("email")}
            className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold transition ${
              loginMethod === "email"
                ? "bg-[#768600] text-white"
                : "border border-[#dce3ec] bg-white text-[#607394]"
            }`}
          >
            <FiMail className="text-base" />
            Email
          </button>
        </div>

        <h2 className="hidden text-2xl font-bold leading-tight text-[#081329] sm:block">
          {loginMethod === "mobile" ? "Login with mobile" : "Login with email"}
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-[#607394] sm:text-base">
          {loginMethod === "mobile"
            ? "We will send an OTP on your WhatsApp to verify your mobile number"
            : "We will send a verification code to your email address"}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 sm:mt-7" noValidate>
          {loginMethod === "mobile" ? (
            <div className="flex h-12 items-center rounded-2xl border border-[#dce3ec] bg-white px-3 transition focus-within:border-[#768600] sm:h-16 sm:px-4">
              <div
                ref={countryPickerRef}
                className="relative flex h-full shrink-0 items-center"
              >
                <button
                  type="button"
                  onClick={() => setCountryMenuOpen((prev) => !prev)}
                  aria-expanded={countryMenuOpen}
                  aria-haspopup="listbox"
                  aria-label="Choose country calling code"
                  className="flex h-full items-center text-[#081329]"
                >
                  <span className="h-5 w-7 overflow-hidden rounded sm:h-7 sm:w-9">
                    <img
                      src={selectedCountry.flag}
                      alt={`${selectedCountry.name} flag`}
                      width="36"
                      height="28"
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="ml-2 text-xs font-semibold sm:text-base">
                    {selectedCountry.dialCode}
                  </span>

                  <FiChevronDown
                    className={`ml-1 text-sm transition-transform sm:text-lg ${
                      countryMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {countryMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Country calling codes"
                    className="absolute left-0 top-full z-30 mt-1.5 max-h-56 w-56 overflow-y-auto rounded-2xl border border-[#dce3ec] bg-white py-1 shadow-xl"
                  >
                    {CALLING_CODES.map((country) => {
                      const selected = country.code === selectedCountry.code;

                      return (
                        <button
                          key={country.code}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => handleSelectCountry(country)}
                          className={`flex h-11 w-full items-center gap-2.5 px-3 text-left transition hover:bg-slate-50 ${
                            selected ? "bg-[#f7f8e8]" : "bg-white"
                          }`}
                        >
                          <span className="h-5 w-7 shrink-0 overflow-hidden rounded">
                            <img
                              src={country.flag}
                              alt={`${country.name} flag`}
                              width="28"
                              height="20"
                              className="h-full w-full object-cover"
                            />
                          </span>

                          <span className="text-xs font-semibold text-[#050b16] sm:text-sm">
                            {country.dialCode}
                          </span>

                          <span className="min-w-0 flex-1 truncate text-xs text-[#607394]">
                            {country.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <span className="mx-2.5 h-6 w-px bg-[#dce3ec]" />

              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={mobile}
                onChange={(event) =>
                  setMobile(event.target.value.replace(/\D/g, ""))
                }
                placeholder="Mobile number"
                aria-label="Mobile number"
                className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#081329] outline-none placeholder:text-[#92a0bb] sm:text-base"
              />

              <span className="text-sm font-bold text-red-500">*</span>
            </div>
          ) : (
            <div className="flex h-12 items-center rounded-2xl border border-[#dce3ec] bg-white px-3 transition focus-within:border-[#768600] sm:h-16 sm:px-4">
              <FiMail className="mr-2.5 shrink-0 text-lg text-[#607394] sm:mr-3 sm:text-xl" />

              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#081329] outline-none placeholder:text-[#92a0bb] sm:text-base"
              />

              <span className="text-sm font-bold text-red-500">*</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!validForm}
            className="mt-4 h-11 w-full rounded-full bg-[#768600] text-sm font-bold text-white shadow-[0_3px_0_#526000] transition active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:bg-[#dfe5ee] disabled:shadow-none sm:mt-6 sm:h-14 sm:text-base"
          >
            {loginMethod === "mobile"
              ? "Continue with mobile"
              : "Continue with email"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-4 text-xs text-[#607394] sm:my-7 sm:text-sm">
          <span className="h-px flex-1 bg-[#dce3ec]" />
          <span>or login with</span>
          <span className="h-px flex-1 bg-[#dce3ec]" />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <LoginOption icon={<FaGoogle />} label="Google" />
          <LoginOption icon={<FaApple />} label="Apple" />
        </div>

        <p className="mt-auto pt-8 text-center text-[11px] leading-relaxed text-[#8a9ab4] sm:pt-10 sm:text-xs">
          By clicking &apos;Continue&apos;, you agree to our{" "}
          <Link
            href="/terms-conditions"
            onClick={handleClose}
            className="font-bold text-[#607394] underline underline-offset-2 transition hover:text-[#768600]"
          >
            T&amp;C
          </Link>
        </p>
      </div>
    </DrawerShell>
  );
}
