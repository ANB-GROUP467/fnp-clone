import { CountryFlag } from "./HeaderComponents";
import { FiCheck } from "react-icons/fi";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function FlagAvatar({ code, name, wrapperClassName }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden",
        wrapperClassName,
      )}
    >
      <CountryFlag
        code={code}
        name={name}
        className="h-full w-full object-cover"
      />
    </span>
  );
}

export function CheckBadge({ className }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full bg-[#1c3d36] text-white",
        className,
      )}
    >
      <FiCheck />
    </span>
  );
}
