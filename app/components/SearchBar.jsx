"use client";

import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

const rotatingSearches = [
  "birthday gifts",
  "flowers",
  "cakes",
  "gift sets",
  "graduation gifts",
  "perfumes",
  "chocolates",
  "anniversary gifts",
];

export default function SearchBar({
  variant = "desktop",
  focused = false,
  onFocus,
}) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setPlaceholderIndex(
        (currentIndex) => (currentIndex + 1) % rotatingSearches.length,
      );
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  const placeholder = `Search '${rotatingSearches[placeholderIndex]}' 🌺`;

  if (variant === "mobile") {
    return (
      <form className="px-3 pb-3" onSubmit={(event) => event.preventDefault()}>
        <label className="flex h-[48px] items-center rounded-full border border-[#d8dfe8] bg-white px-4">
          <FiSearch className="shrink-0 text-xl text-[#425875]" />
          <input
            type="search"
            readOnly
            onFocus={onFocus}
            onClick={onFocus}
            placeholder={placeholder}
            aria-label="Open product search"
            className="min-w-0 flex-1 cursor-pointer bg-transparent px-3 text-sm outline-none"
          />
        </label>
      </form>
    );
  }

  return (
    <form
      className={`mx-auto flex min-w-0 flex-1 transition-all duration-300 ${
        focused ? "max-w-[680px]" : "max-w-[500px]"
      }`}
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="flex h-12 w-full items-center rounded-full border border-[#c89a54] bg-white p-1 transition focus-within:bg-[#fff8df]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#16443f] text-lg text-white">
          <FiSearch />
        </span>
        <input
          type="search"
          readOnly
          onFocus={onFocus}
          onClick={onFocus}
          placeholder={placeholder}
          aria-label="Open product search"
          className="h-full min-w-0 flex-1 cursor-pointer bg-transparent px-3 text-lg outline-none"
        />
      </label>
    </form>
  );
}
