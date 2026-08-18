import Image from "next/image";

export default function MobileCategoryCards({
  mobileCategories,
  menuData,
  onOpenAllGifts,
  onOpenCategory,
}) {
  return (
    <div
      className="
        flex
        gap-3
        overflow-x-auto
        px-3
        py-4
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
      "
    >
      {mobileCategories.map((item, index) => {
        const active = index === 0;

        return (
          <button
            type="button"
            key={item.name}
            onClick={() => {
              if (index === 0) {
                onOpenAllGifts();
                return;
              }

              if (menuData[item.name]) {
                onOpenCategory(item.name);
              }
            }}
            className={`
              flex
              h-[108px]
              w-[108px]
              shrink-0
              flex-col
              items-center
              justify-between
              overflow-hidden
              rounded-[20px]
              border
              px-2
              pb-3
              pt-2.5
              transition-all
              duration-200
              active:scale-[0.98]

              ${
                active
                  ? "border-[#8DBB32] bg-[#F3F8C8]"
                  : "border-[#E5DDCD] bg-[#FFF9EC]"
              }
            `}
          >
            {/* Category Image */}
            <div
              className="
                relative
                flex
                h-[64px]
                w-full
                items-center
                justify-center
              "
            >
              <div className="relative h-[58px] w-[64px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="
                    object-contain
                    transition-transform
                    duration-300
                  "
                />
              </div>
            </div>

            {/* Category Name */}
            <span
              className={`
                block
                w-full
                truncate
                text-center
                text-[13px]
                leading-none
                text-[#172033]

                ${active ? "font-medium" : "font-medium"}
              `}
            >
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
