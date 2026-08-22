import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SiteHeader from "../components/header/SitHeader";
import MobileContactHeader from "../components/contact/MobileContactHeader";
import ContactHeading from "../components/contact/ContactHeading";
import ContactImage from "../components/contact/ContactImage";
import ContactCards from "../components/contact/ContactCards";
import { contactDetails } from "../data/contactData";

export const metadata = {
  title: "Contact Us | لمسة لطف | Touch of Kindness |",
  description:
    "Get in touch with Touch of Kindness. Find our address in Riyadh, along with email and phone support details.",
  openGraph: {
    title: "Contact Us | Touch of Kindness",
    description:
      "Get in touch with Touch of Kindness. Find our address in Riyadh, along with email and phone support details.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact Us | Touch of Kindness",
    description:
      "Get in touch with Touch of Kindness. Find our address in Riyadh, along with email and phone support details.",
  },
  alternates: {
    canonical: "/contact",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  mainEntity: {
    "@type": "Organization",
    name: "Touch of Kindness",
    email: contactDetails.email,
    telephone: contactDetails.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactDetails.streetAddress,
      addressCountry: "SA",
    },
  },
};

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <div className="hidden md:block">
        <SiteHeader />
      </div>

      <MobileContactHeader />

      <div className="mx-auto w-full max-w-[1340px] px-4 pb-16 pt-[70px] sm:px-6 sm:pb-20 sm:pt-[76px] lg:px-8 lg:pb-24 lg:pt-16">
        <ContactHeading />

        <section className="mx-auto mt-10 grid w-full max-w-[1340px] items-center gap-7 sm:mt-12 lg:mt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-16 xl:gap-20">
          <ContactImage />
          <ContactCards />
        </section>
      </div>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
