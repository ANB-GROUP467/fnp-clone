import Link from "next/link";

const linkClasses =
  "font-medium text-[#17233c] underline underline-offset-2 transition-colors hover:text-[#667900]";

export const faqs = [
  {
    id: 1,
    question: "What is My Account?",
    plainAnswer:
      "Registering to the My Account service is free and allows you to recall your personal information when visiting us next time, making it faster to place future orders. Once you have registered with us, you can sign in using your user name and password. We'll provide you with an address book and a reminder section to store your recipients' details, together with a log of orders previously placed.",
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
    plainAnswer:
      "Go to the login page, enter your e-mail ID, and click on the Forgot Password option. A new password will be sent to your registered email or through SMS to your phone number. You can use that password to log in to your account and then reset it in the My Account section.",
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
    plainAnswer:
      "Please share your order number with support@Touch of kindness .sa and request your login ID and password. We will provide you with your login credentials.",
    answer: (
      <p>
        No worries! Please share your order number with{" "}
        <Link
          href="mailto:support@Touch of kindness .sa"
          className={linkClasses}
        >
          support@Touch of kindness .sa
        </Link>{" "}
        and request your login ID and password. We will provide you with your
        login credentials.
      </p>
    ),
  },
  {
    id: 4,
    question: "What is my Cart?",
    plainAnswer:
      "Like shopping carts in a retail store, My Cart helps you keep the things you want in one place while you continue browsing or leave the site to think about your purchase.",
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
    plainAnswer:
      "Yes. To remove a particular product from your Cart, click on Manage Your Cart. You will be able to see all products in your cart. Click the Remove button next to the item you wish to remove.",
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
    plainAnswer:
      "You can track your order for the latest delivery information. You will see a Track Order option at the top of the page. Enter your order number and click Track Now to see the current status of your order.",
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
    question: "What are the modes of placing an order with Touch of kindness ?",
    plainAnswer:
      "You can access Touch of kindness .sa from your mobile device, shop online at Touch of kindness .sa, call us at +966115201376 from 08:00 AM to 12:00 AM Monday to Sunday, or email all the details to support@Touch of kindness .sa and we will place an order for you.",
    answer: (
      <div className="space-y-3">
        <p>Following are the ways in which you can place an order with us.</p>

        <div className="space-y-1">
          <p>You can access Touch of kindness .sa from your mobile device.</p>

          <p>Online – Log on to Touch of kindness .sa and enjoy shopping.</p>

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
            <Link
              href="mailto:support@Touch of kindness .sa"
              className={linkClasses}
            >
              support@Touch of kindness .sa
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
    plainAnswer:
      "We require the recipient's name, complete delivery address, contact number of the recipient, date of delivery, delivery time for products delivered by hand, sender's name, shipping option, and billing information.",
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
    plainAnswer:
      "To make shopping easy and hassle-free, we have categorized our products into different categories such as Flowers, Cakes and Gifts. You can also choose products based on an occasion.",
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
    plainAnswer:
      "Yes, selected products can be customized. Customization options are displayed on the product page wherever available. You can add your required name, message, image or other information before placing the order.",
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
    plainAnswer:
      "You may request a change to the delivery date or address by contacting our support team as soon as possible. Changes are subject to the current order status, product availability and delivery location.",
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
    plainAnswer:
      "You can contact us by email at support@Touch of kindness .sa or call us at +966115201376.",
    answer: (
      <p>
        You can contact us by email at{" "}
        <Link
          href="mailto:support@Touch of kindness .sa"
          className={linkClasses}
        >
          support@Touch of kindness .sa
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
