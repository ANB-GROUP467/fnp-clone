"use client";

import { useRef, useState } from "react";
import { FaUpload } from "react-icons/fa6";

export function FormInput({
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

export function CustomFileInput({ label, name }) {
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
