"use client";
import { CountryFlag } from "./HeaderComponents";
import { FiCheck } from "react-icons/fi";
import CityDeliveryDropdownMobile from "./mobile/CityDeliveryDropdownMobile";
import CityDeliveryDropdownDesktop from "./CitydeliverydropdownDesktop";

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

export default function CityDeliveryDropdown({
  variant = "desktop",
  ...props
}) {
  if (variant === "mobile") {
    return <CityDeliveryDropdownMobile {...props} />;
  }

  return <CityDeliveryDropdownDesktop {...props} />;
}
