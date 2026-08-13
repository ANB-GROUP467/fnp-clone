import { ASSET_URL } from "../../data/catalog";

export default function SubcategoryGrid({ subcategories, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6">
      {subcategories.map((sub) => (
        <button
          key={sub.slug}
          type="button"
          onClick={() => onSelect(sub.slug)}
          className="flex flex-col items-center gap-2 text-center"
        >
          <span className="relative aspect-square w-full max-w-[150px] overflow-hidden rounded-full border-2 border-[#e7ddc7] bg-white">
            <img
              src={`${ASSET_URL}${sub.image}`}
              alt={sub.label}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </span>
          <span className="text-[13px] font-semibold text-[#1c3d36] xs:text-[14px]">
            {sub.label}
          </span>
        </button>
      ))}
    </div>
  );
}
