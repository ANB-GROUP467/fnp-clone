"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SitHeader from "../components/header/SitHeader";

const SUPPORT_EMAIL = "support@touchofkindness.sa";

const policySections = [
  {
    title: "Payment Information",
    paragraphs: [
      <>
        If you make a purchase from our products or services on the Website, you
        will be asked to provide the required details directly to our secure
        payment provider. No debit/credit card details will be passed on to
        third parties. The site takes appropriate steps to ensure the
        confidentiality and security of data, including the use of appropriate
        hardware and software. However, we cannot guarantee the security of any
        information disclosed online.
      </>,
    ],
  },
  {
    title: "Third Party Links",
    paragraphs: [
      <>
        The site is not responsible for the privacy policies of the sites linked
        to it. If you provide any information to these third parties, different
        personal information collection and use policies may apply. You should
        contact these entities directly if you have any questions about their
        use of the information they collect.
      </>,
      <>
        Some of the advertisements that appear on the Site and are delivered by
        third parties such as ad networks, advertising agencies, advertisers,
        and service providers may collect information about you online, either
        on the Site itself or on other websites, through cookies, web beacons,
        and other technologies, to understand your interests and deliver Ads
        tail tailored to you. Please note that we do not have access to, or
        control over, the information these third parties may collect.
      </>,
      <>
        This Privacy Policy does not cover the information collection practices
        of these third parties.
      </>,
    ],
  },
  {
    title: "Collection of Delivery Information",
    paragraphs: [
      <>
        When you use our website, we collect and store your personal information
        that you provide to us from time to time. Our main goal is to provide
        you with a safe, efficient and seamless experience. This helps us
        provide services and features that meet your needs and customize our
        website to make your experience safer and easier. In the meantime, we
        collect delivery information that is necessary to fulfill these
        purposes.
      </>,
      <>
        If you choose to purchase via our website Touch of Kindness, we collect
        information about your purchase behavior. And if you interact with us,
        we collect some additional information such as billing address, other
        payment instrument details, tracking information from checks or money
        orders, etc.
      </>,
      <>
        When you send us personal communications such as emails or messages, or
        if other users or third parties send us communications about your
        activities or postings on the Site, we may collect this information in a
        file of you.
      </>,
      <>
        We collect delivery information such as email address, name, phone
        number, or payment method details, etc. when you create a free account
        with us. While you can browse some sections of the site without being a
        registered member, some activities such as placing an order require
        registration. We use your contact information to send offers based on
        your previous requests and interests.
      </>,
      <>
        All credit/debit cards details and personally identifiable information
        will not be stored, nor sold, shared or rented to any third party. If
        your delivery information changes, or if you no longer wish to use our
        services, you can correct, update or delete it by sending an email to
        customer support at{" "}
        <Link
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[#17233c] underline underline-offset-2 hover:text-[#16443f]"
        >
          {SUPPORT_EMAIL}
        </Link>{" "}
        or contacting us by phone or postal mail using the contact information
        listed below.
      </>,
    ],
  },
  {
    title: "Special Offers and Updates",
    paragraphs: [
      <>
        From time to time, we may send you information about products, services,
        special deals, and promotions. We respect your privacy and offer you the
        option to opt out of receiving these types of communications.
      </>,
    ],
  },
  {
    title: "Press Releases and Newsletters",
    paragraphs: [
      <>
        If you wish to receive our press release, we will use your name and
        email address to send you these documents. We respect your privacy, so
        please contact us if you wish to have your name removed from our email
        list later.
      </>,
    ],
  },
  {
    title: "Service Related Advertisements",
    paragraphs: [
      <>
        We may send you service-related advertisements on rare occasions when
        necessary. For example, if our service is temporarily suspended for
        maintenance purposes, we may send you an email to let you know. We
        respect your privacy and ensure that such communications are limited and
        appropriate.
      </>,
    ],
  },
  {
    title: "Legal Disclaimer",
    paragraphs: [
      <>
        We share your information with our entities and affiliates in order to
        help us detect and prevent theft, fraud, and other illegal activities.
        We also use this information to link related or multiple accounts to
        prevent misuse of our services and to facilitate joint services or
        co-branding that are offered by our various entities. However, these
        entities and affiliates may not market to you unless you have expressly
        given your consent.
      </>,
      <>
        We may disclose your information if required by law or if it is
        reasonably necessary to respond to court subpoenas or other legal
        requests. We may also disclose your information to law enforcement or
        third party rights holders in good faith if it is reasonably necessary
        to enforce our Terms and the Privacy Policy, respond to allegations of
        infringement of rights of third parties, or protect users&apos; and the
        public&apos;s rights, property, and personal safety.
      </>,
      <>
        If you do not wish to receive our press releases, newsletters and
        promotional communications, you can unsubscribe by following the
        instructions in each newsletter or contacting us by email at{" "}
        <Link
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[#17233c] underline underline-offset-2 hover:text-[#16443f]"
        >
          {SUPPORT_EMAIL}
        </Link>
        .
      </>,
      <>
        We do not use obvious animated images, for example web beacons/web bugs,
        in HTML-based email messages. Clear gifs are small graphics that carry a
        unique identifier and are used to track users&apos; online movements and
        tell companies which email recipients have opened them. This allows
        companies to measure the effectiveness of their communications and their
        online marketing campaigns. Unlike cookies, which are stored on the hard
        drive of a user&apos;s device, clear gifs are embedded invisibly on web
        pages and are of a small size.
      </>,
    ],
  },
  {
    title: "Links to Other Websites",
    paragraphs: [
      <>
        Our website links to other websites may contain delivery identification
        information collected about you. You should note that Touch of Kindness
        is not responsible for the privacy practices or the content of those
        linked sites.
      </>,
    ],
  },
  {
    title: "Ads on Our Site",
    paragraphs: [
      <>
        We use third-party advertising companies to serve ads when you visit our
        website. These companies may use information other than your name,
        address, email address, or telephone number about your visits to this
        and other websites, in order to display advertisements about goods and
        services that may be of interest to you.
      </>,
    ],
  },
  {
    title: "Protection",
    paragraphs: [
      <>
        We consider the security of your personal information to be important to
        us. Therefore, we do not store sensitive payment credentials on our
        servers. We do not collect credit card numbers, Social Security numbers,
        or any other sensitive information that could be used for identity
        theft.
      </>,
    ],
  },
  {
    title: "Business Transfers",
    paragraphs: [
      <>
        If Touch of Kindness experiences any changes in its business structure,
        such as a merger or acquisition by another company, or the sale of all
        or part of its assets, your delivery information will be part of the
        transferred assets.
      </>,
    ],
  },
  {
    title: "Changes to This Privacy Statement",
    paragraphs: [
      <>
        If we decide to modify our privacy policy, we will post those changes to
        this statement on the homepage and other appropriate places, so that you
        are aware of what information we collect, how we use it, and under what
        circumstances, if any, it is disclosed.
      </>,
      <>
        We reserve the right to modify this statement at any time, so please
        review it periodically. If we make material changes to this policy, we
        will notify you here, by email or through a notice on our home page.
      </>,
      <>
        The Website Policies and Terms and Conditions may be changed or updated
        from time to time to meet the requirements and standards. Therefore, we
        encourage customers to visit these sections frequently to stay informed
        of changes to the site. Modifications will be effective from the date
        they are posted.
      </>,
    ],
  },
];

export default function PrivacyPolicyPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-[#26354d]">
      <div className="hidden md:block">
        <SitHeader />
      </div>

      <header className="mx-auto flex h-[54px] w-full items-center gap-2 px-3 sm:h-[60px] sm:px-8 lg:h-auto lg:w-[72%] lg:px-0 lg:pt-14 xl:w-[66.5%] xl:max-w-[1280px]">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95 sm:h-9 sm:w-9 md:hidden"
        >
          <FiArrowLeft className="text-[17px]" />
        </button>

        <h1 className="text-[16px] font-bold leading-none text-[#10182c] sm:text-[18px] lg:text-[42px] lg:leading-tight">
          Privacy Policy
        </h1>
      </header>

      {/* Privacy Policy Content */}
      <article className="mx-auto w-full px-5 pb-16 pt-4 sm:px-8 sm:pb-20 sm:pt-6 lg:w-[72%] lg:px-0 lg:pt-3 xl:w-[66.5%] xl:max-w-[1280px]">
        <p className="mb-10 text-[13px] font-medium leading-6 text-[#40516b] sm:mb-11 sm:text-[14px]">
          Your Trust Matters – Our Commitment to Protecting Your Information
        </p>

        <div className="space-y-3 text-[12px] font-normal leading-[1.58] text-[#33445f] sm:text-[13px]">
          <p>
            Please read this Privacy Policy carefully to understand how we use
            and protect your delivery information. We will not share your
            delivery information with anyone except as described in this policy.
            This Privacy Policy may change at any time without prior notice.
            Please review this policy regularly to ensure you are aware of any
            changes.
          </p>

          <p>
            By using the Website, you agree to be bound by the terms and
            conditions of this Privacy Policy. If you do not agree, please do
            not use or access our site.
          </p>

          <p>
            By using the Website, you expressly consent to our use and
            disclosure of your delivery information in accordance with this
            Privacy Policy.
          </p>

          <p>
            This policy is incorporated into the terms and conditions that
            govern your use of the website. Please direct any questions
            regarding this policy to{" "}
            <Link
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium text-[#17233c] underline underline-offset-2 hover:text-[#16443f]"
            >
              {SUPPORT_EMAIL}
            </Link>
            .
          </p>
        </div>

        <div className="mt-7 space-y-6 sm:mt-8 sm:space-y-7">
          {policySections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-[17px] font-bold leading-tight text-[#10182c] sm:text-[18px]">
                {section.title}
              </h2>

              <div className="space-y-3 text-[12px] font-normal leading-[1.58] text-[#33445f] sm:text-[13px]">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={`${section.title}-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
