import { trustBadges } from "../../data/productContent";

export default function TrustBadgesGrid() {
  return (
    <div className="grid w-full grid-cols-3 gap-1 rounded-2xl bg-[linear-gradient(101.25deg,#FEF7E7_1.13%,#FFF9F9_126.31%)] px-2 py-4 sm:gap-3 sm:px-3">
      {trustBadges.map((badge) => (
        <div
          key={badge.label}
          className="flex min-w-0 flex-col items-center gap-2 text-center"
        >
          <div className="h-10 w-10 shrink-0 rounded-full border border-[#E7F2FE] bg-white p-2 sm:h-12 sm:w-12">
            <img
              src={badge.icon}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>

          <p className="break-words text-[10px] font-medium leading-4 text-slate-900 xs:text-xs sm:text-sm sm:leading-5">
            {badge.label}
          </p>
        </div>
      ))}
    </div>
  );
}
