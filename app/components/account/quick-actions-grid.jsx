import Link from "next/link";

export default function QuickActionsGrid({ actions }) {
  return (
    <div className="mb-2 grid grid-cols-3 gap-2 border-b border-[#EFEAE0] py-4">
      {actions.map(({ label, icon: Icon, href, onClick, iconClass }) =>
        onClick ? (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="flex flex-col items-center justify-center gap-2 text-center"
          >
            <Icon className={`text-3xl ${iconClass ?? "text-[#173F36]"}`} />
            <span className="text-xs font-semibold text-[#10182c]">
              {label}
            </span>
          </button>
        ) : (
          <Link
            key={label}
            href={href}
            className="flex flex-col items-center justify-center gap-2 text-center"
          >
            <Icon className={`text-3xl ${iconClass ?? "text-[#173F36]"}`} />
            <span className="text-xs font-semibold text-[#10182c]">
              {label}
            </span>
          </Link>
        ),
      )}
    </div>
  );
}
