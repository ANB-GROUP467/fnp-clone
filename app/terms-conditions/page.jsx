import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SitHeader from "../components/header/SitHeader";
import TermsPageHeader from "../components/terms/terms-page-header";
import TermsContent from "../components/terms/terms-content";

const SITE_URL = "https://www.touchofkindness.sa";
const PAGE_PATH = "/terms-conditions";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "Terms & Conditions | Touch of Kindness Saudi Arabia";
const PAGE_DESCRIPTION =
  "Read the Terms & Conditions for Touch of Kindness Saudi Arabia. Learn about gift orders, payments, pricing, delivery policies, cancellations, refunds, account responsibilities, and online shopping rules.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  keywords: [
    "Touch of Kindness terms and conditions",
    "gift delivery terms Saudi Arabia",
    "online shopping policy Saudi Arabia",
    "flower delivery terms",
    "gift order cancellation policy",
    "refund policy Saudi gifts",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Touch of Kindness",
    type: "website",
    locale: "en_SA",
  },

  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

function TermsSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Touch of Kindness",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
        description:
          "Touch of Kindness is a Saudi Arabia based online gifting platform offering flowers, chocolates, cakes, personalised gifts and surprise deliveries.",
        areaServed: {
          "@type": "Country",
          name: "Saudi Arabia",
        },
      },

      {
        "@type": "WebPage",
        "@id": PAGE_URL,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
      },

      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Terms & Conditions",
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}

export default function TermsConditionsPage() {
  return (
    <>
      <TermsSchema />
      <main className="min-h-screen bg-white text-[#33445f]">
        <div className="hidden md:block">
          <SitHeader />
        </div>
        <TermsPageHeader title="Terms & Conditions" />
        <TermsContent />
        <div className="hidden md:block">
          <Footer />
          <WhatsAppButton />
        </div>
      </main>
    </>
  );
}
