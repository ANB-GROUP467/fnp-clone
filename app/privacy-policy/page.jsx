import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SitHeader from "../components/header/SitHeader";
import PolicyPageHeader from "../components/privacy/page-header";
import PolicyContent from "../components/privacy/policy-content";

const SITE_URL = "https://www.touchofkindness";
const PAGE_PATH = "/privacy-policy";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "Privacy Policy | Touch of Kindness Saudi Arabia";

const PAGE_DESCRIPTION =
  "Read the Touch of Kindness Privacy Policy to understand how we collect, use, store, and protect your personal information when ordering flowers, gifts, chocolates, cakes, and personalised gifts across Saudi Arabia.";
export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Touch of Kindness privacy policy",

    "gift delivery Saudi Arabia",

    "online gifts Saudi Arabia",

    "flower delivery Saudi Arabia",

    "personalised gifts Saudi",

    "secure online shopping Saudi Arabia",

    "customer data protection",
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

function PrivacySchema() {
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
          "Touch of Kindness is an online gifting platform in Saudi Arabia offering flowers, chocolates, cakes, personalised gifts and surprise deliveries.",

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

            name: "Privacy Policy",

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

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#26354d]">
      <PrivacySchema />

      <div className="hidden md:block">
        <SitHeader />
      </div>

      <PolicyPageHeader title="Privacy Policy" />

      <PolicyContent />

      <div className="hidden md:block">
        <Footer />

        <WhatsAppButton />
      </div>
    </main>
  );
}
