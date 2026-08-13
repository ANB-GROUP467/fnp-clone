import { FiChevronDown } from "react-icons/fi";

export default function AccordionItem({ item, isOpen, onToggle }) {
  const panelId = `accordion-${item.title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="w-full border-b border-[#D9C7A3]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="text-sm font-semibold text-[#1B3F3A] sm:text-base">
          {item.title}
        </span>

        <FiChevronDown
          className={`shrink-0 text-[#A67C3D] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-sm leading-6 text-[#6B5B45]">
            {item.content}
          </p>
        </div>
      </div>
    </div>
  );
}
