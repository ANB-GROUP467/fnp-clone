"use client";

import { FiCheck, FiChevronDown, FiX } from "react-icons/fi";

export default function FilterContent({
  filterGroups = [],
  selectedFilters = [],
  toggleFilter,
  clearFilters,
  showHeader = true,
}) {
  const safeGroups = Array.isArray(filterGroups) ? filterGroups : [];
  const safeSelectedFilters = Array.isArray(selectedFilters)
    ? selectedFilters
    : [];

  const activeChips = safeGroups
    .flatMap((group) => (Array.isArray(group.values) ? group.values : []))
    .filter((item) => safeSelectedFilters.includes(item.value));

  return (
    <div className="w-full min-w-0">
      {showHeader && (
        <div className="flex items-center justify-between gap-3 pr-0 lg:pr-6">
          <h2 className="text-lg font-semibold leading-6 text-slate-900">
            Filters
          </h2>

          {safeSelectedFilters.length > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="shrink-0 text-sm font-semibold text-[#557a21] transition hover:text-[#3f5e16] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-200 pb-4 pr-0 lg:pr-6">
          {activeChips.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => toggleFilter(item.value)}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-lime-300 bg-lime-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-lime-400 hover:bg-lime-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2"
              aria-label={`Remove ${item.label} filter`}
            >
              <span className="truncate">{item.label}</span>
              <FiX className="shrink-0 text-sm" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-slate-200">
        {safeGroups.map((group, groupIndex) => {
          const values = Array.isArray(group.values) ? group.values : [];

          if (!values.length) return null;

          return (
            <details
              key={group.name ?? `filter-group-${groupIndex}`}
              open
              className="group py-4 pr-0 lg:pr-6"
            >
              <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 text-left text-[15px] font-semibold text-slate-900 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span>{group.name}</span>
                <FiChevronDown
                  className="shrink-0 text-lg text-slate-500 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <div className="mt-3 flex flex-col gap-1.5">
                {values.map((item) => {
                  const checked = safeSelectedFilters.includes(item.value);
                  const inputId = `filter-${String(group.name)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}-${String(item.value)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`;

                  return (
                    <label
                      key={item.value}
                      htmlFor={inputId}
                      className={`flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 text-left transition-colors sm:px-3 ${
                        checked ? "bg-lime-50" : "hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`min-w-0 flex-1 text-sm leading-5 ${
                          checked
                            ? "font-semibold text-slate-900"
                            : "font-normal text-slate-600"
                        }`}
                      >
                        {item.label}
                      </span>

                      {typeof item.count === "number" && (
                        <span className="shrink-0 text-xs tabular-nums text-slate-400">
                          {item.count}
                        </span>
                      )}

                      <input
                        id={inputId}
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFilter(item.value)}
                        className="peer sr-only"
                      />

                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                          checked
                            ? "border-lime-600 bg-lime-600 text-white"
                            : "border-slate-300 bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-lime-300 peer-focus-visible:ring-offset-2"
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <FiCheck className="text-xs" />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
