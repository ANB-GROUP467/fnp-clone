import SiteHeader from "../components/header/SitHeader";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import logo from "../../public/logo.png.jpeg";
import PartnerForm from "../components/partner-with-us/PartnerForm";
import BenefitsGrid from "../components/partner-with-us/BenefitsGrid";

export const metadata = {
  title: "Become a Partner | لمسة لطف",
  description:
    "Partner with Touch of Kindness — suppliers, corporate and strategic partners, logistics partners and service providers are welcome to apply.",

  openGraph: {
    title: "Become a Partner | Touch of Kindness",
    description:
      "Partner with Touch of Kindness — suppliers, corporate and strategic partners, logistics partners and service providers are welcome to apply.",
    type: "website",
    siteName: "Touch of Kindness",
    images: [
      {
        url: "/logo.png.jpeg",
        alt: "Touch of Kindness | لمسة لطف",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Become a Partner | Touch of Kindness",
    description:
      "Partner with Touch of Kindness — suppliers, corporate and strategic partners, logistics partners and service providers are welcome to apply.",
    images: ["/logo.png.jpeg"],
  },

  alternates: {
    canonical: "/partner-with-us",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function PartnerWithUsPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";

  const pageUrl = siteUrl ? `${siteUrl}/partner-with-us` : "/partner-with-us";

  const partnerJsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebPage",

        "@id": `${pageUrl}#webpage`,

        url: pageUrl,

        name: "Become a Partner | Touch of Kindness",

        alternateName: "Become a Partner | لمسة لطف",

        description:
          "Partner with Touch of Kindness — suppliers, corporate and strategic partners, logistics partners and service providers are welcome to apply.",

        ...(siteUrl && {
          isPartOf: {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: "Touch of Kindness",
            alternateName: "لمسة لطف",
          },

          publisher: {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "Touch of Kindness",
            alternateName: "لمسة لطف",
            url: siteUrl,
            logo: {
              "@type": "ImageObject",
              url: `${siteUrl}/logo.png.jpeg`,
            },
          },
        }),

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },

        inLanguage: "en",
      },

      {
        "@type": "BreadcrumbList",

        "@id": `${pageUrl}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",

            ...(siteUrl && {
              item: siteUrl,
            }),
          },

          {
            "@type": "ListItem",
            position: 2,
            name: "Become a Partner",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(partnerJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader />

      <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="mx-auto w-full max-w-[1120px]">
          <div className="mb-5">
            <p className="mb-1 text-sm font-semibold uppercase tracking-[0.22em] text-[#8F6B44] sm:text-base">
              لمسة لطف
            </p>

            <h1
              className="
                text-[27px] font-extrabold uppercase
                leading-tight tracking-[-0.025em]
                text-[#2B3A35]
                sm:text-[32px]
                lg:text-[35px]
              "
            >
              Become a Partner Today!
            </h1>

            <div className="mt-3 h-[3px] w-16 rounded-full bg-[#E0B87B]" />
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_292px]">
            <PartnerForm />
            <BenefitsGrid logoSrc={logo} />
          </div>
        </div>
      </section>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
