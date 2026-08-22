import MobileCartPage from "../components/cart/MobileCartPage";

const SITE_URL = "https://www.touchofkindness";
const PAGE_PATH = "/cart";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata = {
  title: "Your Gift Cart | Touch of Kindness Saudi Arabia",

  description:
    "Review your selected gifts, flowers, chocolates, cakes and personalised presents before checkout with Touch of Kindness Saudi Arabia.",
  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: false,
    follow: true,
  },

  openGraph: {
    title: "Your Gift Cart | Touch of Kindness",
    description:
      "Complete your gift order with Touch of Kindness Saudi Arabia.",
    url: PAGE_URL,
    siteName: "Touch of Kindness",
    type: "website",
    locale: "en_SA",
  },

  twitter: {
    card: "summary",
    title: "Your Gift Cart | Touch of Kindness",
    description:
      "Complete your gift order with Touch of Kindness Saudi Arabia.",
  },
};

function CartSchema() {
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

        areaServed: {
          "@type": "Country",

          name: "Saudi Arabia",
        },
      },

      {
        "@type": "WebPage",

        "@id": PAGE_URL,

        url: PAGE_URL,

        name: "Gift Cart | Touch of Kindness",

        description: "Shopping cart page for Touch of Kindness Saudi Arabia.",

        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },

        about: {
          "@id": `${SITE_URL}/#organization`,
        },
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

export default function CartPage() {
  return (
    <>
      <CartSchema />
      <MobileCartPage />
    </>
  );
}
