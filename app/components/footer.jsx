import FooterNavigation from "./footer/FooterNavigation";
import AppDownloadCard from "./footer/AppDownloadCard";
import ContactInfo from "./footer/ContactInfo";
import FooterBottom from "./footer/FooterBottom";

export default function Footer() {
  return (
    <footer
      className="
        overflow-hidden
        rounded-t-[32px]
        bg-[#FDEACB]
        text-[#10182C]

        sm:rounded-t-[40px]
      "
    >
      <div
        className="
          flex
          flex-col
          gap-10
          px-4
          pt-9

          sm:px-6
          sm:pt-14

          md:flex-row
          md:items-start
          md:justify-between
          md:gap-8

          lg:gap-12
          lg:px-8
          lg:pt-16

          xl:gap-14
        "
      >
        <FooterNavigation />

        <AppDownloadCard />
      </div>

      <FooterDivider />

      <ContactInfo />

      <FooterBottom />
    </footer>
  );
}

function FooterDivider() {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="h-px bg-[#E5CEAA]" />
    </div>
  );
}
