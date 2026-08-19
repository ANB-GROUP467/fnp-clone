"use client";
import { useRef, useState } from "react";
import { FaUpload, FaXmark } from "react-icons/fa6";

export function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
        >
          {label} {required && <span className="text-[#8F6B44]">*</span>}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        {...props}
        className="h-[46px] w-full rounded-[10px] border border-[#D9D3C7] bg-white px-4 text-[12px] text-[#2B3A35] outline-none transition-all duration-200 placeholder:text-[#9A978F] hover:border-[#B9915F] focus:border-[#E0B87B] focus:ring-2 focus:ring-[#E0B87B]/20"
      />
    </div>
  );
}

export function CustomFileInput({
  label,
  name,
  accept,
  maxSizeMB = 6,
  required = false,
}) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setFileError("");

    if (!file) {
      setFileName("");
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setFileError(`File exceeds ${maxSizeMB} MB limit`);
      setFileName("");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setFileName(file.name);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setFileName("");
    setFileError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-[11px] font-semibold text-[#2B3A35] sm:text-xs"
        >
          {label} {required && <span className="text-[#8F6B44]">*</span>}
        </label>
      )}

      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept={accept}
        required={required}
        className="hidden"
        onChange={handleFileChange}
      />

      <div
        onClick={() => inputRef.current?.click()}
        className={`flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-[10px] border bg-white px-4 py-2 transition-colors ${
          fileError
            ? "border-red-400 hover:border-red-500"
            : "border-[#D9D3C7] hover:border-[#B9915F]"
        }`}
      >
        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-[11px] font-medium ${
              fileError
                ? "text-red-500"
                : fileName
                  ? "text-[#2B3A35]"
                  : "text-[#9A978F]"
            }`}
          >
            {fileError || fileName || "No file chosen"}
          </p>

          <p className="mt-1 text-[9px] text-[#949089]">
            Max size allowed – {maxSizeMB} MB
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {fileName && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Remove selected file"
              className="grid h-6 w-6 place-items-center rounded-full text-[#949089] transition hover:bg-slate-100 hover:text-red-500"
            >
              <FaXmark className="text-[12px]" />
            </button>
          )}

          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-[#8F6B44] bg-[#F8DEA4]/35 px-4 py-2 text-[10px] font-semibold text-[#3C2211] transition-all duration-200 hover:bg-[#E0B87B]"
          >
            <FaUpload className="text-[10px]" />
            {fileName ? "Change" : "Choose File"}
          </button>
        </div>
      </div>
    </div>
  );
}
