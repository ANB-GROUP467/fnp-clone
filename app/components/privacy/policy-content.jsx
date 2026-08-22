import PolicyIntro from "./policy-intro";
import PolicySection from "./policy-section";
import { policySections } from "../../data/privacy-policy-content";

export default function PolicyContent() {
  return (
    <article className="mx-auto w-full px-5 pb-16 pt-[70px] sm:px-8 sm:pb-20 sm:pt-[76px] lg:w-[72%] lg:px-0 lg:pt-3 xl:w-[66.5%] xl:max-w-[1280px]">
      <PolicyIntro />

      <div className="mt-7 space-y-6 sm:mt-8 sm:space-y-7">
        {policySections.map((section) => (
          <PolicySection
            key={section.title}
            title={section.title}
            paragraphs={section.paragraphs}
          />
        ))}
      </div>
    </article>
  );
}
