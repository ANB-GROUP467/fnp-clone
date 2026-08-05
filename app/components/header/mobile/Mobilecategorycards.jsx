"use client";

export default function MobileCategoryCards({
  mobileCategories,
  menuData,
  onOpenAllGifts,
  onOpenCategory,
}) {
  return (
    <div className="flex gap-2 overflow-x-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {mobileCategories.map((item, index) => (
        <button
          type="button"
          key={item.name}
          onClick={() => {
            if (index === 0) {
              onOpenAllGifts();
            } else if (menuData[item.name]) {
              onOpenCategory(item.name);
            }
          }}
          className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 transition active:scale-95 ${
            index === 0
              ? "border-[#8aaa19] bg-[#f5f8e8]"
              : "border-[#e1d8c3] bg-white"
          }`}
        >
          <span className="text-[18px] leading-none">{item.icon}</span>
          <span
            className={`text-[13px] ${
              index === 0
                ? "font-semibold text-[#3f5a0a]"
                : "font-medium text-gray-800"
            }`}
          >
            {item.name}
          </span>
        </button>
      ))}
    </div>
  );
}
