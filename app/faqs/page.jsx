import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SiteHeader from "../components/header/SitHeader";
import MobileFaqHeader from "../components/faqs/MobileFaqsHeader";
import FaqHeading from "../components/faqs/FaqHeading";
import FaqAccordion from "../components/faqs/FaqAccordion";
import { faqs } from "../data/faqs-data";

export const metadata = {
  title: "FAQ  | لمسة لطف ",
  description:
    "Find answers to common questions about your Touch of Kindness account, orders, delivery, tracking, personalised gifts, payments, and customer support.",
  openGraph: {
    title: "FAQ | Touch of Kindness",
    description:
      "Find answers to common questions about your Touch of Kindness account, orders, delivery, tracking, personalised gifts, payments, and customer support.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FAQ | Touch of Kindness",
    description:
      "Find answers to common questions about your Touch of Kindness account, orders, delivery, tracking, personalised gifts, payments, and customer support.",
  },
  alternates: {
    canonical: "/faqs",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.plainAnswer,
    },
  })),
};

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="hidden md:block">
        <SiteHeader />
      </div>

      <MobileFaqHeader />

      <div className="mx-auto w-full max-w-[1100px] px-4 pb-16 pt-5 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8 lg:pb-24">
        <FaqHeading />
        <FaqAccordion />
      </div>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
