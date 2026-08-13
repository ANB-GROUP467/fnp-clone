"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { faqs } from "../../data/faqs-data";

export default function FaqAccordion() {
  const [activeFaqId, setActiveFaqId] = useState(null);

  function toggleFaq(id) {
    setActiveFaqId((currentId) => (currentId === id ? null : id));
  }

  return (
    <section className="mt-8 overflow-hidden rounded-[12px] border border-[#dfe5ec] bg-white sm:mt-10 sm:rounded-[14px]">
      {faqs.map((faq) => {
        const isOpen = activeFaqId === faq.id;
        const buttonId = `faq-button-${faq.id}`;
        const answerId = `faq-answer-${faq.id}`;

        return (
          <article
            key={faq.id}
            className="border-b border-[#e5e9ef] last:border-b-0"
          >
            <h2>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggleFaq(faq.id)}
                className="flex w-full items-center justify-between gap-4 px-4 py-[15px] text-left transition-colors hover:bg-[#fafbfc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#667900] sm:px-5 sm:py-4"
              >
                <span className="text-[14px] font-bold leading-5 text-[#10182c] sm:text-[15px]">
                  {faq.question}
                </span>

                {isOpen ? (
                  <FiChevronUp
                    aria-hidden="true"
                    className="shrink-0 text-[18px] text-[#60708a]"
                  />
                ) : (
                  <FiChevronDown
                    aria-hidden="true"
                    className="shrink-0 text-[18px] text-[#60708a]"
                  />
                )}
              </button>
            </h2>

            <div
              id={answerId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#edf0f4] px-4 py-4 text-[13px] leading-[1.7] text-[#52627a] sm:px-5 sm:py-5 sm:text-[14px]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
