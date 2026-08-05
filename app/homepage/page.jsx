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

import MobileStickyMenu from "../components/header/mobile/MobileStickyMenu";
import MobileBottomNav from "../components/header/mobile/MobileBottomNav";

import SectionSpinner from "./SectionSpinner";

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
      <div className=" top-0 z-[100] w-full bg-white shadow-sm">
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

      <MobileBottomNav />
    </div>
  );
}
