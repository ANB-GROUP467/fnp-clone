"use client";

import { useState } from "react";
import CurrencyDropdown from "../header/Currencydropdown";
import { currencies as CURRENCIES } from "../../data/headerData";

export default function AccountHeader() {
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  return (
    <div className="bg-[#173F36] px-4 pb-16 pt-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Account</h1>

        <div className="account-currency-dropdown">
          <CurrencyDropdown
            currencies={CURRENCIES}
            currency={currency}
            isOpen={isCurrencyOpen}
            onToggle={() => setIsCurrencyOpen((prev) => !prev)}
            onSelect={(item) => {
              setCurrency(item);
              setIsCurrencyOpen(false);
            }}
            triggerClassName="!text-white !border-white/40"
          />
        </div>
      </div>
    </div>
  );
}
