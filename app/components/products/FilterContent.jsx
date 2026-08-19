"use client";

import { useState } from "react";
import { FiChevronDown, FiX } from "react-icons/fi";

const getGroupLabel = (group) =>
  group?.label || group?.title || group?.name || "Filter";

const getGroupOptions = (group) =>
  group?.options || group?.values || group?.items || [];

const getOptionValue = (option) => {
  if (typeof option === "string" || typeof option === "number") {
    return String(option);
  }
  return String(
    option?.value ??
      option?.slug ??
      option?.id ??
      option?.label ??
      option?.name ??
      "",
  );
};

const getOptionLabel = (option) => {
  if (typeof option === "string" || typeof option === "number") {
    return String(option);
  }
  return String(
    option?.label ??
      option?.name ??
      option?.title ??
      option?.value ??
      option?.slug ??
      "",
  );
};

const getOptionCount = (option) => {
  if (
    typeof option === "object" &&
    option !== null &&
    Number.isFinite(Number(option.count))
  ) {
    return Number(option.count);
  }
  return null;
};

export default function FilterContent({
  filterGroups = [],
  selectedFilters = [],
  toggleFilter,
  clearFilters,
  showHeader = true,
}) {
  const [openGroups, setOpenGroups] = useState([]);
  const [expandedGroups, setExpandedGroups] = useState([]);

  const toggleGroup = (groupLabel) => {
    setOpenGroups((prev) =>
      prev.includes(groupLabel)
        ? prev.filter((item) => item !== groupLabel)
        : [...prev, groupLabel],
    );
  };

  const toggleExpanded = (groupLabel) => {
    setExpandedGroups((prev) =>
      prev.includes(groupLabel)
        ? prev.filter((item) => item !== groupLabel)
        : [...prev, groupLabel],
    );
  };

  return (
    <div className="w-full">
      {/* Header with Clear All button */}
      {showHeader && (
        <div className="flex items-center justify-between pb-2">
          <h2 className="text-[18px] font-semibold text-[#172033]">Filters</h2>

          {selectedFilters.length > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-[13px] font-semibold text-[#A77A3C] transition hover:text-[#16443f]"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {/* Selected Filter Chips */}
      {selectedFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 py-3">
          {selectedFilters.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => toggleFilter(value)}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#F4F6F8] px-3 text-[12px] font-medium text-[#34425A] transition hover:bg-[#E9EDF1]"
            >
              <span className="max-w-[150px] truncate">{value}</span>
              <FiX className="text-[14px]" />
            </button>
          ))}
        </div>
      )}

      {/* Accordion Filter Groups */}
      <div>
        {filterGroups.map((group) => {
          const groupLabel = getGroupLabel(group);
          const options = getGroupOptions(group);
          const isOpen = openGroups.includes(groupLabel);
          const isExpanded = expandedGroups.includes(groupLabel);

          const visibleLimit = Number.isFinite(Number(group?.visibleLimit))
            ? Number(group.visibleLimit)
            : 5;

          const allowShowMore =
            group?.showMore !== false && options.length > visibleLimit;

          const visibleOptions =
            isExpanded || !allowShowMore
              ? options
              : options.slice(0, visibleLimit);

          const hiddenCount = Math.max(0, options.length - visibleLimit);

          return (
            <div key={groupLabel} className="py-1">
              <button
                type="button"
                onClick={() => toggleGroup(groupLabel)}
                aria-expanded={isOpen}
                className="flex min-h-[58px] w-full items-center justify-between gap-3 bg-transparent text-left"
              >
                <span className="text-[16px] font-medium text-[#172033]">
                  {groupLabel}
                </span>

                <FiChevronDown
                  className={`shrink-0 text-[18px] text-[#34425A] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pb-3">
                  {visibleOptions.map((option) => {
                    const value = getOptionValue(option);
                    const label = getOptionLabel(option);
                    const count = getOptionCount(option);
                    const selected = selectedFilters.includes(value);

                    if (!value) return null;

                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => toggleFilter(value)}
                        className="flex min-h-[42px] w-full items-center justify-between gap-3 bg-transparent py-1 text-left"
                      >
                        <span className="min-w-0 text-[14px] text-[#53647D]">
                          {label}
                          {count !== null && (
                            <span className="ml-1">({count})</span>
                          )}
                        </span>

                        <span
                          className={`grid h-[21px] w-[21px] shrink-0 place-items-center rounded-full border ${
                            selected ? "border-[#173F36]" : "border-[#CFD9E5]"
                          }`}
                        >
                          {selected && (
                            <span className="h-[11px] w-[11px] rounded-full bg-[#173F36]" />
                          )}
                        </span>
                      </button>
                    );
                  })}

                  {allowShowMore && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(groupLabel)}
                      className="mt-2 text-[13px] font-semibold text-[#16443f]"
                    >
                      {isExpanded ? "Show Less" : `Show More (+${hiddenCount})`}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
