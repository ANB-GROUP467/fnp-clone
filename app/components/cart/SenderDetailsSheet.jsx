"use client";
import { useEffect, useMemo, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import MobileBottomSheet from "./MobileBottomSheet";
import CountryCodeSheet, { COUNTRIES, getFlagUrl } from "./CountryCodeSheet";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  surpriseGift: false,
};

function TextField({
  label,
  value,
  onChange,
  error,
  required = false,
  type = "text",
  autoComplete,
  inputMode,
}) {
  return (
    <div>
      <div
        className={`relative h-[72px] overflow-hidden rounded-[20px] border bg-white transition ${
          error
            ? "border-red-400"
            : "border-[#D9DFE4] focus-within:border-[#173f36]"
        }`}
      >
        {!value && (
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[17px] text-[#9AA8BA]">
            {label}

            {required && <span className="ml-1 text-red-500">*</span>}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          aria-label={label}
          autoComplete={autoComplete}
          inputMode={inputMode}
          className="h-full w-full bg-transparent px-5 text-[17px] text-[#111827] outline-none"
        />
      </div>

      {error && <p className="mt-1.5 px-2 text-[12px] text-red-500">{error}</p>}
    </div>
  );
}

export default function SenderDetailsSheet({
  open,
  onClose,
  value,
  onSave,
  countryCode = "+966",
  countryFlag,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [countrySheetOpen, setCountrySheetOpen] = useState(false);
  const defaultCountry = useMemo(
    () =>
      COUNTRIES.find((country) => country.code === countryCode) ||
      COUNTRIES.find((country) => country.iso === "SA"),
    [countryCode],
  );
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  useEffect(() => {
    if (!open) return;

    setForm({
      ...EMPTY_FORM,
      ...(value || {}),
    });

    const savedCountry =
      COUNTRIES.find((country) => country.iso === value?.countryIso) ||
      COUNTRIES.find((country) => country.code === value?.countryCode) ||
      defaultCountry;
    setSelectedCountry(savedCountry);
    setErrors({});
    setCountrySheetOpen(false);
  }, [open, value, defaultCountry]);

  const updateField = (field, fieldValue) => {
    setForm((current) => ({
      ...current,
      [field]: fieldValue,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) {
      nextErrors.firstName = "First name is required.";
    }
    if (!form.lastName.trim()) {
      nextErrors.lastName = "Last name is required.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const details = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      surpriseGift: form.surpriseGift,
      countryCode: selectedCountry.code,
      countryIso: selectedCountry.iso,
      countryName: selectedCountry.name,
      fullPhone: `${selectedCountry.code}${form.phone
        .replace(/\s/g, "")
        .trim()}`,
    };

    onSave?.(details);
    onClose?.();
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);

    setErrors((current) => ({
      ...current,
      phone: "",
    }));
  };

  return (
    <>
      <MobileBottomSheet
        open={open}
        onClose={onClose}
        title="Sender details"
        maxHeight="92dvh"
        zIndex={250}
        showFooterBorder={false}
        footer={
          <button
            type="button"
            onClick={handleSave}
            className="h-[58px] w-full rounded-full bg-[#173f36] text-[18px] font-semibold text-white shadow-[0_4px_0_rgba(0,0,0,0.16)] transition active:translate-y-[1px]"
          >
            Save Details
          </button>
        }
      >
        <div className="space-y-4 px-5 pb-5 pt-2 sm:px-7">
          <TextField
            label="First name"
            required
            value={form.firstName}
            error={errors.firstName}
            autoComplete="given-name"
            onChange={(event) => updateField("firstName", event.target.value)}
          />

          <TextField
            label="Last name"
            required
            value={form.lastName}
            error={errors.lastName}
            autoComplete="family-name"
            onChange={(event) => updateField("lastName", event.target.value)}
          />

          <div>
            <div
              className={`flex h-[72px] items-center rounded-[20px] border bg-white px-4 transition ${
                errors.phone
                  ? "border-red-400"
                  : "border-[#D9DFE4] focus-within:border-[#173f36]"
              }`}
            >
              <button
                type="button"
                onClick={() => setCountrySheetOpen(true)}
                aria-label="Select country code"
                className="flex h-full shrink-0 items-center gap-2 border-r border-[#E5E8EB] pr-4"
              >
                <span
                  aria-hidden="true"
                  className="flex items-center justify-center"
                >
                  <img
                    src={getFlagUrl(selectedCountry.iso)}
                    alt=""
                    width={28}
                    height={20}
                    className="h-[20px] w-[28px] rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.06)]"
                  />
                </span>

                <span className="text-[18px] font-medium text-[#111827]">
                  {selectedCountry.code}
                </span>

                <FiChevronDown className="text-[21px] text-[#111827]" />
              </button>

              <div className="relative min-w-0 flex-1">
                {!form.phone && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[17px] text-[#9AA8BA]">
                    Phone
                    <span className="ml-1 text-red-500">*</span>
                  </span>
                )}

                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={form.phone}
                  aria-label="Phone"
                  onChange={(event) =>
                    updateField(
                      "phone",
                      event.target.value.replace(/[^\d\s-]/g, ""),
                    )
                  }
                  className="h-[68px] w-full bg-transparent pl-4 pr-2 text-[17px] text-[#111827] outline-none"
                />
              </div>
            </div>

            {errors.phone && (
              <p className="mt-1.5 px-2 text-[12px] text-red-500">
                {errors.phone}
              </p>
            )}
          </div>

          <TextField
            label="Email"
            required
            type="email"
            value={form.email}
            error={errors.email}
            autoComplete="email"
            onChange={(event) => updateField("email", event.target.value)}
          />

          <div className="flex items-center gap-5 pb-1 pt-5">
            <p className="min-w-0 flex-1 text-[16px] leading-7 text-[#34404F]">
              Make it a{" "}
              <strong className="font-bold text-[#111827]">
                Surprise Gift.
              </strong>{" "}
              Your details won't be shared at the time of delivery
            </p>

            <button
              type="button"
              role="switch"
              aria-label="Make it a surprise gift"
              aria-checked={form.surpriseGift}
              onClick={() => updateField("surpriseGift", !form.surpriseGift)}
              className={`relative h-[48px] w-[86px] shrink-0 overflow-hidden rounded-full transition-colors duration-200 ${
                form.surpriseGift ? "bg-[#173f36]" : "bg-[#D4DAE0]"
              }`}
            >
              <span
                className={`absolute left-[4px] top-[4px] grid h-[40px] w-[40px] place-items-center rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.20)] transition-transform duration-200 ${
                  form.surpriseGift ? "translate-x-[38px]" : "translate-x-0"
                }`}
              >
                {form.surpriseGift && (
                  <FiCheck
                    className="text-[25px] text-[#173f36]"
                    strokeWidth={2}
                  />
                )}
              </span>
            </button>
          </div>
        </div>
      </MobileBottomSheet>

      <CountryCodeSheet
        open={countrySheetOpen}
        onClose={() => setCountrySheetOpen(false)}
        selectedCountry={selectedCountry}
        onSelect={handleCountrySelect}
      />
    </>
  );
}
