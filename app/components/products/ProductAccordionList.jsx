"use client";

import { useState } from "react";
import AccordionItem from "./AccordionItem";
import { productInformation } from "../../data/productContent";

export default function ProductAccordionList() {
  const [openAccordion, setOpenAccordion] = useState(null);

  return (
    <div className="w-full border-t border-slate-200">
      {productInformation.map((item, index) => (
        <AccordionItem
          key={item.title}
          item={item}
          isOpen={openAccordion === index}
          onToggle={() =>
            setOpenAccordion((current) => (current === index ? null : index))
          }
        />
      ))}
    </div>
  );
}
