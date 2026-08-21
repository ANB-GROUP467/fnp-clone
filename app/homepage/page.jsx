import { Suspense } from "react";
import SiteHeader from "../components/header/SitHeader";
import Footer from "../components/footer";
import AboutSection from "../components/sections/AboutSection";
import BrandsSection from "../components/sections/BrandsSection";
import FlowerChocolateSection from "../components/sections/FlowerChocolateSection";
import GiftCategoriesSection from "../components/sections/GiftCategoriesSection";
import GiftSetsSection from "../components/sections/GiftSetsSection";
import GraduationSection from "../components/sections/GraduationSection";
import HeroSection from "../components/sections/HeroSection";
import KidsCakesSection from "../components/sections/KidsCakesSection";
import MomentsSection from "../components/sections/MomentsSection";
import MoneyGiftSection from "../components/sections/MoneyGiftSection";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import MobileBottomNav from "../components/header/mobile/MobileBottomNav";
import SectionSpinner from "./SectionSpinner";
import MobileCartGiftButton from "../components/shop/MobileCartGiftButton";

export const metadata = {
  title: "لمسة لطف | Flowers, Cakes & Gifts",

  description:
    "Discover thoughtful gifts, beautiful flowers, delicious cakes, chocolates, gift sets and personalised gifting experiences with Touch of Kindness.",

  keywords: [
    "Touch of Kindness",
    "لمسة لطف",
    "gifts",
    "flowers",
    "cakes",
    "chocolates",
    "gift sets",
    "personalised gifts",
    "online gifts",
    "Saudi Arabia gifts",
    "Riyadh gifts",
  ],

  openGraph: {
    title: "Touch of Kindness | Flowers, Cakes & Gifts",
    description:
      "Discover thoughtful gifts, beautiful flowers, delicious cakes, chocolates, gift sets and personalised gifting experiences with Touch of Kindness.",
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
    title: "Touch of Kindness | Flowers, Cakes & Gifts",
    description:
      "Discover thoughtful gifts, beautiful flowers, delicious cakes, chocolates, gift sets and personalised gifting experiences with Touch of Kindness.",
    images: ["/logo.png.jpeg"],
  },

  alternates: {
    canonical: "/",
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

const homeJsonLd = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",

      ...(siteUrl && {
        "@id": `${siteUrl}/#organization`,
        url: siteUrl,

        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo.png.jpeg`,
        },
      }),

      name: "Touch of Kindness",
      alternateName: "لمسة لطف",

      description:
        "Touch of Kindness offers thoughtful gifts, flowers, cakes, chocolates, gift sets and personalised gifting experiences.",
    },

    {
      "@type": "WebSite",

      ...(siteUrl && {
        "@id": `${siteUrl}/#website`,
        url: siteUrl,

        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      }),

      name: "Touch of Kindness",
      alternateName: "لمسة لطف",

      description:
        "Discover thoughtful gifts, beautiful flowers, delicious cakes, chocolates, gift sets and personalised gifting experiences with Touch of Kindness.",

      inLanguage: "en",
    },
  ],
};

export const dynamic = "force-dynamic";

export default async function Home() {
  return (
    <div
      lang="en"
      dir="ltr"
      className="
        min-h-screen overflow-x-hidden bg-white pb-[76px]
        text-[#213A35] md:pb-0
      "
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="top-0 z-[100] w-full bg-white shadow-sm">
        <SiteHeader />
      </div>
      <main className="mx-auto max-w-[1790px] px-4 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <HeroSection />
        <Suspense fallback={<SectionSpinner />}>
          <MomentsSection />
        </Suspense>
        <Suspense fallback={<SectionSpinner />}>
          <GiftCategoriesSection />
        </Suspense>
      </main>
      <Suspense fallback={<SectionSpinner />}>
        <FlowerChocolateSection />
      </Suspense>
      <Suspense fallback={<SectionSpinner />}>
        <GraduationSection />
      </Suspense>
      <Suspense fallback={<SectionSpinner />}>
        <GiftSetsSection />
      </Suspense>
      <Suspense fallback={<SectionSpinner />}>
        <MoneyGiftSection />
      </Suspense>
      <Suspense fallback={<SectionSpinner />}>
        <KidsCakesSection />
      </Suspense>
      <Suspense fallback={<SectionSpinner />}>
        <BrandsSection />
      </Suspense>
      <AboutSection />
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
      <MobileCartGiftButton />
      <MobileBottomNav />
    </div>
  );
}
