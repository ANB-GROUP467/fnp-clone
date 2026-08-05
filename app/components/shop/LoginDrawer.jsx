"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaApple, FaGoogle } from "react-icons/fa";
import { FiChevronDown, FiMail, FiSmartphone } from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";
import DrawerShell from "./DrawerShell";

const callingCodes = [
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

export default function LoginDrawer() {
  const { activeDrawer, closeDrawer } = useShop();

  const [loginMethod, setLoginMethod] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(callingCodes[2]);
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);

  const countryPickerRef = useRef(null);

  const validMobile = /^[0-9]{7,12}$/.test(mobile);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validForm = loginMethod === "mobile" ? validMobile : validEmail;

  useEffect(() => {
    function closeCountryMenu(event) {
      if (
        countryPickerRef.current &&
        !countryPickerRef.current.contains(event.target)
      ) {
        setCountryMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeCountryMenu);

    return () => {
      document.removeEventListener("pointerdown", closeCountryMenu);
    };
  }, []);

  function selectCountry(country) {
    setSelectedCountry(country);
    setCountryMenuOpen(false);
    setMobile("");
  }

  function changeLoginMethod(method) {
    setLoginMethod(method);
    setCountryMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validForm) return;

    if (loginMethod === "mobile") {
      const completeNumber = `${selectedCountry.dialCode}${mobile}`;

      // Connect mobile OTP API here.
      console.log("Send mobile OTP to:", completeNumber);
      return;
    }

    // Connect email OTP or login API here.
    console.log("Send email verification to:", email);
  }

  function handleClose() {
    setCountryMenuOpen(false);
    closeDrawer();
  }

  return (
    <DrawerShell
      open={activeDrawer === "login"}
      onClose={handleClose}
      ariaLabel="Login"
    >
      <div className="flex min-h-full flex-col px-4 pb-3 pt-4 sm:px-[30px] sm:pb-7 sm:pt-[28px]">
        {/* Mobile heading */}
        <div className="flex items-center justify-between pr-8 sm:hidden">
          <h2 className="text-[20px] font-bold leading-none text-[#081329]">
            Login
          </h2>
        </div>

        {/* Mobile method toggle — full-width pills */}
        <div
          role="tablist"
          aria-label="Choose login method"
          className="mt-4 grid grid-cols-2 gap-2 sm:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={loginMethod === "mobile"}
            onClick={() => changeLoginMethod("mobile")}
            className={`flex h-[44px] items-center justify-center gap-2 rounded-full text-[14px] font-bold transition ${
              loginMethod === "mobile"
                ? "bg-[#768600] text-white"
                : "border border-[#dce3ec] bg-white text-[#607394]"
            }`}
          >
            <FiSmartphone aria-hidden="true" className="text-[16px]" />
            Mobile
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={loginMethod === "email"}
            onClick={() => changeLoginMethod("email")}
            className={`flex h-[44px] items-center justify-center gap-2 rounded-full text-[14px] font-bold transition ${
              loginMethod === "email"
                ? "bg-[#768600] text-white"
                : "border border-[#dce3ec] bg-white text-[#607394]"
            }`}
          >
            <FiMail aria-hidden="true" className="text-[16px]" />
            Email
          </button>
        </div>

        {/* Existing desktop heading */}
        <h2 className="hidden text-[27px] font-bold leading-tight text-[#081329] sm:block">
          Login with mobile
        </h2>

        {/* Desktop description (both methods) */}
        <p className="mt-2 hidden max-w-[450px] text-[13px] leading-[18px] text-[#607394] sm:block sm:text-[16px] sm:leading-6">
          {loginMethod === "mobile"
            ? "We will send an OTP on your WhatsApp to verify your mobile number"
            : "We will send a verification code to your email address"}
        </p>

        {/* Mobile description (differs for email — matches "choose a method" flow) */}
        <p className="mt-3 text-[13px] leading-[18px] text-[#607394] sm:hidden">
          {loginMethod === "mobile"
            ? "We will send an OTP on your WhatsApp to verify your mobile number"
            : "Choose a login method to continue"}
        </p>

        <form
          onSubmit={handleSubmit}
          className={`mt-3 sm:mt-7 ${
            loginMethod === "email" ? "hidden sm:block" : ""
          }`}
          noValidate
        >
          {loginMethod === "mobile" ? (
            <div className="flex h-[46px] items-center rounded-[14px] border border-[#dce3ec] bg-white px-2.5 transition focus-within:border-[#768600] sm:h-[70px] sm:rounded-[18px] sm:px-4">
              <div
                ref={countryPickerRef}
                className="relative flex h-full shrink-0 items-center"
              >
                <button
                  type="button"
                  onClick={() => setCountryMenuOpen((current) => !current)}
                  aria-expanded={countryMenuOpen}
                  aria-haspopup="listbox"
                  aria-label="Choose country calling code"
                  className="flex h-full items-center text-[#081329]"
                >
                  <span className="h-[20px] w-[27px] overflow-hidden rounded-[4px] sm:h-[30px] sm:w-[40px] sm:rounded-[5px]">
                    <img
                      src={selectedCountry.flag}
                      alt={`${selectedCountry.name} flag`}
                      width="40"
                      height="30"
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="ml-2 text-[13px] font-semibold sm:ml-3 sm:text-[16px]">
                    {selectedCountry.dialCode}
                  </span>

                  <FiChevronDown
                    aria-hidden="true"
                    className={`ml-1.5 text-[15px] transition-transform sm:ml-2 sm:text-[22px] ${
                      countryMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {countryMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Country calling codes"
                    className="absolute bottom-[52px] left-[-4px] z-30 max-h-[215px] w-[190px] overflow-y-auto rounded-[14px] border border-[#dce3ec] bg-white py-1 shadow-[0_12px_28px_rgba(15,23,42,0.18)] sm:bottom-auto sm:left-[-1px] sm:top-[78px] sm:max-h-none sm:w-[240px] sm:rounded-[18px]"
                  >
                    {callingCodes.map((country) => {
                      const selected = country.code === selectedCountry.code;

                      return (
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          key={country.code}
                          onClick={() => selectCountry(country)}
                          className={`flex h-[46px] w-full items-center gap-3 px-3 text-left transition hover:bg-slate-50 sm:h-[60px] sm:gap-4 sm:px-5 ${
                            selected ? "bg-[#f7f8e8]" : "bg-white"
                          }`}
                        >
                          <span className="h-[22px] w-[30px] shrink-0 overflow-hidden rounded-[4px] sm:h-[30px] sm:w-[40px]">
                            <img
                              src={country.flag}
                              alt={`${country.name} flag`}
                              width="40"
                              height="30"
                              className="h-full w-full object-cover"
                            />
                          </span>

                          <span className="text-[13px] font-semibold text-[#050b16] sm:text-[16px]">
                            {country.dialCode}
                          </span>

                          <span className="min-w-0 flex-1 truncate text-[11px] text-[#607394] sm:text-[13px]">
                            {country.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <span className="mx-2 h-6 w-px bg-[#dce3ec] sm:mx-3 sm:h-8" />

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
                className="min-w-0 flex-1 bg-transparent px-1 text-[13px] font-medium text-[#081329] outline-none placeholder:text-[#92a0bb] sm:px-3 sm:text-[16px]"
              />

              <span className="text-[14px] text-red-500 sm:text-lg">*</span>
            </div>
          ) : (
            <div className="flex h-[46px] items-center rounded-[14px] border border-[#dce3ec] bg-white px-3 transition focus-within:border-[#768600] sm:h-[70px] sm:rounded-[18px] sm:px-5">
              <FiMail
                aria-hidden="true"
                className="mr-2.5 shrink-0 text-[17px] text-[#607394] sm:mr-4 sm:text-[22px]"
              />

              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#081329] outline-none placeholder:text-[#92a0bb] sm:text-[16px]"
              />

              <span className="text-[14px] text-red-500 sm:text-lg">*</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!validForm}
            className="mt-5 h-[42px] w-full rounded-full bg-[#768600] text-[13px] font-bold !text-white shadow-[0_3px_0_#526000] transition active:translate-y-px active:shadow-none disabled:cursor-not-allowed disabled:bg-[#dfe5ee] disabled:!text-white disabled:shadow-none sm:mt-[30px] sm:h-[60px] sm:text-[17px]"
          >
            {loginMethod === "mobile"
              ? "Continue with mobile"
              : "Continue with email"}
          </button>
        </form>

        {/* Mobile-only: "choose a login method" list, shown instead of the form when Email tab is active */}
        {loginMethod === "email" && (
          <div className="mt-3 flex flex-col gap-3 sm:hidden">
            <LoginOption icon={<FaGoogle />} label="Login with Google" />
            <LoginOption icon={<FaApple />} label="Login with Apple" />
            <LoginOption icon={<FiMail />} label="Login with Email" />
          </div>
        )}

        {/* Desktop-only social login */}
        <div className="hidden sm:block">
          <div className="my-8 flex items-center gap-5 text-[15px] text-[#607394]">
            <span className="h-px flex-1 bg-[#dce3ec]" />
            <span>or login with</span>
            <span className="h-px flex-1 bg-[#dce3ec]" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <LoginOption icon={<FaGoogle />} label="Google" />
            <LoginOption icon={<FaApple />} label="Apple" />
            <LoginOption icon={<FiMail />} label="Email" />
          </div>
        </div>

        <p className="mt-auto pt-10 text-center text-[10px] leading-4 text-[#8a9ab4] sm:pt-14 sm:text-[13px] sm:text-[#607394]">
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

function LoginOption({ icon, label }) {
  return (
    <button
      type="button"
      className="flex h-[58px] w-full items-center justify-center gap-3 rounded-full border border-[#dce3ec] bg-white text-[16px] font-bold text-[#081329] transition hover:border-[#768600] hover:bg-[#f8fae7]"
    >
      <span className="text-[24px]">{icon}</span>
      {label}
    </button>
  );
}
