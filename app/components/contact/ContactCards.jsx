import { contactCards } from "../../data/contactData";

export default function ContactCards() {
  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6">
      {contactCards.map(({ id, label, Icon, content }) => (
        <article
          key={id}
          className="flex min-h-[120px] w-full items-start gap-4 rounded-[14px] border border-[#dfe5ec] bg-white px-5 py-5 sm:min-h-[128px] sm:gap-5 sm:px-6 sm:py-6 lg:px-7"
        >
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f2f6fa] text-[#526580] sm:h-12 sm:w-12">
            <Icon
              aria-hidden="true"
              strokeWidth={1.8}
              className="text-[21px] sm:text-[23px]"
            />
          </div>

          <div className="min-w-0 flex-1 pt-0.5">
            <p className="mb-2 text-[12px] font-medium leading-5 text-[#60708a] sm:text-[13px]">
              {label}
            </p>

            <div className="break-words text-[15px] font-normal leading-[1.65] text-[#10182c] sm:text-[16px] lg:text-[17px]">
              {content}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
