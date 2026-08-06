"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft, FiChevronDown, FiChevronUp } from "react-icons/fi";
import Footer from "../components/footer";
import WhatsAppButton from "../components/sections/WhatsAppButton";
import SiteHeader from "../components/header/SitHeader";

const linkClasses =
  "font-medium text-[#17233c] underline underline-offset-2 transition-colors hover:text-[#667900]";

const faqs = [
  {
    id: 1,
    question: "What is My Account?",
    answer: (
      <div className="space-y-3">
        <p>
          Registering to the My Account service is free and allows you to recall
          your personal information when visiting us next time, making it faster
          to place future orders.
        </p>

        <p>
          Once you have registered with us, you can sign in using your user name
          and password. We&apos;ll provide you with an address book and a
          reminder section to store your recipients&apos; details, together with
          a log of orders previously placed.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    question: "I forgot my password!",
    answer: (
      <div className="space-y-3">
        <p>
          Don&apos;t worry. We&apos;ve got you covered. Here&apos;s what you
          need to do.
        </p>

        <div className="space-y-1">
          <p>
            Step 1: Go to the{" "}
            <Link href="/login" className={linkClasses}>
              login page
            </Link>
          </p>

          <p>Step 2: Enter your e-mail ID.</p>

          <p>Step 3: Click on the Forgot Password option.</p>
        </div>

        <p>
          A new password will be sent to your registered email or through SMS to
          your phone number. You can use that password to log in to your account
          and then reset it in the My Account section.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    question: "Oops! I do not remember my login ID and password.",
    answer: (
      <p>
        No worries! Please share your order number with{" "}
        <Link href="mailto:support@fnp.sa" className={linkClasses}>
          support@fnp.sa
        </Link>{" "}
        and request your login ID and password. We will provide you with your
        login credentials.
      </p>
    ),
  },
  {
    id: 4,
    question: "What is my Cart?",
    answer: (
      <p>
        Like shopping carts in a retail store, My Cart helps you keep the things
        you want in one place while you continue browsing or leave the site to
        think about your purchase.
      </p>
    ),
  },
  {
    id: 5,
    question: "Can I remove products in my Cart?",
    answer: (
      <p>
        Yes. To remove a particular product from your Cart, click on Manage Your
        Cart. You will be able to see all products in your cart. Click the
        Remove button next to the item you wish to remove.
      </p>
    ),
  },
  {
    id: 6,
    question: "Where to track my shipment of the orders?",
    answer: (
      <p>
        You can track your order for the latest delivery information. You will
        see a Track Order option at the top of the page. Enter your order number
        and click Track Now to see the current status of your order.
      </p>
    ),
  },
  {
    id: 7,
    question: "What are the modes of placing an order with FNP?",
    answer: (
      <div className="space-y-3">
        <p>Following are the ways in which you can place an order with us.</p>

        <div className="space-y-1">
          <p>You can access fnp.sa from your mobile device.</p>

          <p>Online – Log on to fnp.sa and enjoy shopping.</p>

          <p>
            You can call us at{" "}
            <Link href="tel:+966115201376" className={linkClasses}>
              +966115201376
            </Link>{" "}
            from 08:00 AM to 12:00 AM, Monday to Sunday. We will be happy to
            assist you in placing your order.
          </p>

          <p>
            You can email all the details to{" "}
            <Link href="mailto:support@fnp.sa" className={linkClasses}>
              support@fnp.sa
            </Link>{" "}
            and we will place an order for you.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    question: "What information is required from my end to submit the order?",
    answer: (
      <div className="space-y-3">
        <p>We require the following information from you:</p>

        <ul className="space-y-1">
          <li>Recipient&apos;s name</li>
          <li>Complete delivery address</li>
          <li>Contact number of the recipient</li>
          <li>Date of delivery</li>
          <li>Delivery time for products that are delivered by hand</li>
          <li>Sender&apos;s name</li>
          <li>Shipping option</li>
          <li>Billing information</li>
        </ul>
      </div>
    ),
  },
  {
    id: 9,
    question: "How do I find different types of products?",
    answer: (
      <p>
        To make shopping easy and hassle-free, we have categorized our products
        into different categories. You can choose products from categories such
        as Flowers, Cakes and Gifts. You can also choose products based on an
        occasion.
      </p>
    ),
  },
  {
    id: 10,
    question: "Can I get a product customized?",
    answer: (
      <p>
        Yes, selected products can be customized. Customization options are
        displayed on the product page wherever available. You can add your
        required name, message, image or other information before placing the
        order.
      </p>
    ),
  },
  {
    id: 11,
    question:
      "Can I change the delivery date or address after placing an order?",
    answer: (
      <p>
        You may request a change to the delivery date or address by contacting
        our support team as soon as possible. Changes are subject to the current
        order status, product availability and delivery location.
      </p>
    ),
  },
  {
    id: 12,
    question: "How can I contact customer support?",
    answer: (
      <p>
        You can contact us by email at{" "}
        <Link href="mailto:support@fnp.sa" className={linkClasses}>
          support@fnp.sa
        </Link>{" "}
        or call us at{" "}
        <Link href="tel:+966115201376" className={linkClasses}>
          +966115201376
        </Link>
        .
      </p>
    ),
  },
];

export default function FAQsPage() {
  const router = useRouter();

  const [activeFaqId, setActiveFaqId] = useState(null);

  function toggleFaq(id) {
    setActiveFaqId((currentId) => (currentId === id ? null : id));
  }

  return (
    <main className="min-h-screen bg-white text-[#10182c]">
      <div className="hidden md:block">
        <SiteHeader />
      </div>
      <header className="flex h-[54px] items-center gap-2 px-3 sm:h-[60px] sm:px-5 md:hidden">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e7ebf0] bg-white text-[#26354d] transition hover:bg-[#f6f8fa] active:scale-95 sm:h-9 sm:w-9"
        >
          <FiArrowLeft
            aria-hidden="true"
            className="text-[17px] sm:text-[18px]"
          />
        </button>

        <span className="text-[16px] font-bold leading-none text-[#10182c] sm:text-[18px]">
          FAQ
        </span>
      </header>

      <div className="mx-auto w-full max-w-[1100px] px-4 pb-16 pt-5 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8 lg:pb-24">
        {/* Page heading */}
        <section className="text-center">
          <h1 className="text-[32px] font-bold leading-tight tracking-[-0.02em] text-[#10182c] sm:text-[38px] lg:text-[42px]">
            FAQ
          </h1>

          <p className="mt-3 text-[13px] leading-6 text-[#52627a] sm:text-[15px]">
            Corporate Office Ferns N Petals for Trading
          </p>
        </section>

        {/* FAQ accordion */}
        <section className="mt-8 overflow-hidden rounded-[12px] border border-[#dfe5ec] bg-white sm:mt-10 sm:rounded-[14px]">
          {faqs.map((faq) => {
            const isOpen = activeFaqId === faq.id;
            const buttonId = `faq-button-${faq.id}`;
            const answerId = `faq-answer-${faq.id}`;

            return (
              <article
                key={faq.id}
                className="border-b border-[#e5e9ef] last:border-b-0"
              >
                <h2>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-[15px] text-left transition-colors hover:bg-[#fafbfc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#667900] sm:px-5 sm:py-4"
                  >
                    <span className="text-[14px] font-bold leading-5 text-[#10182c] sm:text-[15px]">
                      {faq.question}
                    </span>

                    {isOpen ? (
                      <FiChevronUp
                        aria-hidden="true"
                        className="shrink-0 text-[18px] text-[#60708a]"
                      />
                    ) : (
                      <FiChevronDown
                        aria-hidden="true"
                        className="shrink-0 text-[18px] text-[#60708a]"
                      />
                    )}
                  </button>
                </h2>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#edf0f4] px-4 py-4 text-[13px] leading-[1.7] text-[#52627a] sm:px-5 sm:py-5 sm:text-[14px]">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </main>
  );
}
