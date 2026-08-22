import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SitHeader from "../components/header/SitHeader";
import MobileBackHeader from "../components/about/MobileBackHeader";
import AboutHeading from "../components/about/AboutHeading";
import AboutHeroImage from "../components/about/AboutHeroImage";
import TextImageSection from "../components/about/AboutTextImage";
import LeadingWebsiteSection from "../components/about/LeadingWebsiteSection";
import BenefitsGrid from "../components/about/BenefitsGrid";

export const metadata = {
  title: "About Us | لمسة لطف",
  description:
    "Discover Touch of Kindness, a premium gifting and lifestyle platform offering cakes, flowers, personalised gifts, perfumes, and memorable experiences across Saudi Arabia and the region.",

  openGraph: {
    title: "About Us | Touch of Kindness",
    description:
      "Discover Touch of Kindness, a premium gifting and lifestyle platform offering cakes, flowers, personalised gifts, perfumes, and memorable experiences across Saudi Arabia and the region.",
    images: [
      {
        url: "/logo.png.jpeg",
        alt: "Touch of Kindness | لمسة لطف",
      },
    ],
    type: "website",
    siteName: "Touch of Kindness",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Us | Touch of Kindness",
    description:
      "Discover Touch of Kindness, a premium gifting and lifestyle platform offering cakes, flowers, personalised gifts, perfumes, and memorable experiences across Saudi Arabia and the region.",
    images: ["/logo.png.jpeg"],
  },

  alternates: {
    canonical: "/about-us",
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

export default function AboutUsPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";

  const pageUrl = siteUrl ? `${siteUrl}/about-us` : "/about-us";

  const aboutJsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "AboutPage",

        "@id": `${pageUrl}#webpage`,

        url: pageUrl,

        name: "About Us | Touch of Kindness",

        alternateName: "About Us | لمسة لطف",

        description:
          "Discover Touch of Kindness, a premium gifting and lifestyle platform offering cakes, flowers, personalised gifts, perfumes, and memorable experiences across Saudi Arabia and the region.",

        ...(siteUrl && {
          isPartOf: {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: "Touch of Kindness",
            alternateName: "لمسة لطف",
          },
        }),

        about: {
          "@id": siteUrl ? `${siteUrl}/#organization` : "#organization",
        },

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },

        inLanguage: "en",
      },

      {
        "@type": "Organization",

        "@id": siteUrl ? `${siteUrl}/#organization` : "#organization",

        name: "Touch of Kindness",

        alternateName: "لمسة لطف",

        description:
          "Touch of Kindness is a gifting and lifestyle platform offering flowers, cakes, personalised gifts, perfumes and memorable gifting experiences.",

        ...(siteUrl && {
          url: siteUrl,

          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/logo.png.jpeg`,
          },
        }),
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
            name: "About Us",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="hidden md:block">
        <SitHeader />
      </div>

      <MobileBackHeader />

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-[70px] sm:px-6 sm:pb-20 sm:pt-[76px] lg:px-0 lg:pb-24 lg:pt-5">
        <AboutHeading />

        <AboutHeroImage />

        <TextImageSection
          heading="Our story"
          imageSrc="https://static-assets-prod.fnp.qa/images/utility/87911366-b7f9-46d6-b1af-5276f6209504.avif"
          imageAlt="Pink flower arrangement by Touch of kindness "
          paragraphs={[
            <>
              Touch of kindness was established in the year 1994. Our journey
              started with a small store and one vision, which is to provide the
              best products and services to our valued customers. Through
              dedication and innovative thinking, we have been able to build a
              solid reputation and leadership position in the e-commerce
              industry.
            </>,
            <>
              As we have become the first store in the United Arab Emirates,
              where we have more than 20 years of experience with a good
              reputation and great fame. We have succeeded in opening many
              branches in the GCC countries and Qatar, thanks to the commitment
              and renewed innovation of our products.
            </>,
          ]}
        />

        <LeadingWebsiteSection />

        <TextImageSection
          heading="Our Mission"
          imageFirst
          imageSrc="https://static-assets-prod.fnp.qa/images/utility/957fa480-159b-4e99-aa2d-c31633616b24.avif"
          imageAlt="Yellow and peach flower arrangement"
          paragraphs={[
            <>
              We always strive to meet the requests of our dear customers with
              all professionalism and credibility.
            </>,
            <>
              As we are an integral part of your celebrations and special
              occasions, so we strive to be as good as you think by ensuring
              timely delivery and providing a luxurious gift that suits you to
              draw a smile on your face.
            </>,
          ]}
        />

        <BenefitsGrid />

        <TextImageSection
          heading="Our Vision"
          imageAspect="1.77/1"
          imageSrc="https://static-assets-prod.fnp.qa/images/utility/2814c7e1-9dc4-4e73-8399-aa951c1035b9.avif"
          imageAlt="Luxury gift box with roses and chocolates"
          paragraphs={[
            <>
              At Touch of kindness , we are committed to providing our customers
              with the best shopping experience. We offer a wide range of
              exquisite products that include flowers, gifts, chocolates, luxury
              gifts, customized gifts with a personal touch and more. We are
              keen to provide high quality products at competitive prices, while
              providing exceptional customer service aimed at your complete
              satisfaction.
            </>,
            <>
              We strive for Touch of kindness to be the first and trusted
              destination for all customers in Qatar by providing high quality
              and reasonable prices.
            </>,
            <>
              The best gifting experience you will ever have and it will make
              your heart happy.
            </>,
          ]}
        />
      </div>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
