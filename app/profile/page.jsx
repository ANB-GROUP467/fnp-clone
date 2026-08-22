import CelebrateBanner from "../components/CelebrateBanner";
import MobileBottomNav from "../components/header/mobile/MobileBottomNav";
import AccountHeader from "../components/account/account-header";
import AccountOverview from "../components/account/account-overview";
import LegalLinks from "../components/account/legal-links";
import SocialLinks from "../components/account/social-links";

const SITE_URL = "https://www.touchofkindness.sa";
const PAGE_PATH = "/account";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata = {
  title: "My Account | Touch of Kindness Saudi Arabia",
  description:
    "Manage your Touch of Kindness account, track orders, manage wishlist items, update delivery addresses, and access customer support.",
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: false,
    follow: true,
  },

  openGraph: {
    title: "My Account | Touch of Kindness",
    description:
      "Manage your Touch of Kindness gifts, orders, wishlist and account settings.",
    url: PAGE_URL,
    siteName: "Touch of Kindness",
    type: "website",
    locale: "en_SA",
  },

  twitter: {
    card: "summary",

    title: "My Account | Touch of Kindness",

    description: "Manage your Touch of Kindness account and gift orders.",
  },
};

function AccountSchema() {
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
        "@type": "ProfilePage",

        "@id": PAGE_URL,

        url: PAGE_URL,

        name: "My Account | Touch of Kindness",

        description:
          "Customer account area for managing orders, wishlist, addresses and account preferences.",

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

export default function AccountPage() {
  return (
    <>
      <AccountSchema />

      <div className="min-h-screen bg-white pb-28">
        <AccountHeader />
        <div className="relative -mt-10 rounded-t-[28px] bg-white px-4 pt-4">
          <AccountOverview />
          <LegalLinks />
          <SocialLinks />
          <CelebrateBanner />
        </div>
        <MobileBottomNav />
      </div>
    </>
  );
}
