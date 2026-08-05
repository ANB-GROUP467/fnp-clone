"use client";

import { useMemo, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";

export default function ProductOptionsButton({ product }) {
  const [open, setOpen] = useState(false);

  const optionsList = useMemo(() => {
    if (Array.isArray(product.optionList) && product.optionList.length > 0) {
      return product.optionList;
    }
    const genericNames = ["Small", "Medium", "Large", "X-Large"];
    return genericNames.slice(0, product.options || 0);
  }, [product]);

  const [selected, setSelected] = useState(optionsList[0] || null);

  function toggleOpen(event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen((current) => !current);
  }

  function selectOption(event, option) {
    event.preventDefault();
    event.stopPropagation();
    setSelected(option);
    setOpen(false);
  }

  function closePanel(event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
  }

  return (
    <div className="absolute bottom-3 right-3 z-10">
      <button
        type="button"
        onClick={toggleOpen}
        className="flex items-center gap-2 rounded-full border border-[#173f36] bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-[#16443f] hover:text-white sm:text-base"
      >
        {product.options} options
        <FiChevronDown className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close options"
            onClick={closePanel}
            className="fixed inset-0 z-20 cursor-default"
          />

          <div className="absolute bottom-[calc(100%+8px)] right-0 z-30 w-44 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            {optionsList.map((option) => (
              <button
                key={option}
                type="button"
                onClick={(event) => selectOption(event, option)}
                className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-slate-50 ${
                  selected === option
                    ? "font-semibold text-[#b98745]"
                    : "text-[#34425a]"
                }`}
              >
                {option}
                {selected === option && <FiCheck className="text-[#b98745]" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
