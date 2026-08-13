import { FiGift } from "react-icons/fi";
import { CATEGORY_META } from "./categoryMeta";
import { prettify } from "./categorySelector";

export default function CategorySidebar({
  categorySlugs,
  activeCategory,
  onSelect,
}) {
  return (
    <aside className="w-[76px] shrink-0 self-stretch border-r border-[#e7ddc7] bg-white xs:w-[92px]">
      <div className="flex flex-col">
        {categorySlugs.map((slug) => {
          const meta = CATEGORY_META[slug] || {
            label: prettify(slug, ""),
            icon: FiGift,
          };
          const Icon = meta.icon;
          const isActive = slug === activeCategory;

          return (
            <button
              key={slug}
              type="button"
              onClick={() => onSelect(slug)}
              className={`flex flex-col items-center gap-1.5 border-l-[3px] px-2 py-4 text-center transition ${
                isActive
                  ? "border-l-[#b8863f] bg-[#1c3d36]"
                  : "border-l-transparent bg-white"
              }`}
            >
              <Icon
                className={`text-xl ${isActive ? "text-[#e8c98a]" : "text-[#6b7a75]"}`}
              />
              <span
                className={`text-[10px] font-medium leading-tight xs:text-[11px] ${isActive ? "text-white" : "text-[#3d4a45]"}`}
              >
                {meta.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
