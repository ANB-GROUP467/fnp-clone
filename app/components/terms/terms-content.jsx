import TermsIntro from "./terms-intro";
import TermsSection from "./terms-section";
import { sections } from "../../data/terms-condition-content";

export default function TermsContent() {
  return (
    <article className="mx-auto w-full px-5 pb-16 pt-[70px] sm:px-8 sm:pb-20 sm:pt-[76px] lg:w-[72%] lg:px-0 lg:pt-3 xl:w-[66.5%] xl:max-w-[1280px]">
      <TermsIntro />

      <div className="space-y-6 sm:space-y-7">
        {sections.map((section) => (
          <TermsSection
            key={section.title}
            title={section.title}
            paragraphs={section.paragraphs}
            list={section.list}
          />
        ))}
      </div>
    </article>
  );
}
