"use client";

import { useEffect, useMemo, useState } from "react";

import { createPortal } from "react-dom";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  FiArrowLeft,
  FiChevronDown,
  FiChevronRight,
  FiFileText,
  FiGift,
  FiTag,
} from "react-icons/fi";

import { useShop } from "../context/ShopContext";

import CartItemsSection from "./CartItemsSection";

import DeliveryInstructionsSheet from "./DeliveryInstructionsSheet";

import QuantitySheet from "./QuantitySheet";

import SenderDetailsSheet from "./SenderDetailsSheet";

import DeliveryPreferenceSheet from "./DeliveryPreferenceSheet";

import ExtraSpecialSection from "./ExtraSpecialSection";

import BestSellerSection from "./BestSellerSection";

/* ======================================== */
/* HELPERS                                  */
/* ======================================== */

function formatPrice(amount, currency) {
  return `${currency} ${Number(amount || 0).toFixed(2)}`;
}

function AccordionChevron({ open }) {
  return (
    <FiChevronDown
      className={`
        shrink-0
        text-[24px]
        transition-transform
        duration-200
        ${open ? "rotate-180" : ""}
      `}
    />
  );
}

/* ======================================== */
/* FIXED PORTAL                             */
/* ======================================== */

function FixedPortal({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return createPortal(children, document.body);
}

/* ======================================== */
/* CART PAGE                                */
/* ======================================== */

export default function MobileCartPage({
  currency = "SAR",

  countryCode = "+966",

  countryFlag = "🇸🇦",

  taxAmount = null,

  /*
   * Optional callback if later you
   * need to send preference to API.
   */
  onDeliveryPreferenceChange,
}) {
  const router = useRouter();

  const {
    cart,

    cartCount,

    cartTotal,

    hydrated,

    updateQuantity,

    removeFromCart,
  } = useShop();

  /* ====================================== */
  /* BOTTOM SHEETS                          */
  /* ====================================== */

  const [senderSheetOpen, setSenderSheetOpen] = useState(false);

  const [quantitySheet, setQuantitySheet] = useState({
    open: false,

    itemId: null,

    quantity: 1,
  });

  const [deliveryInstructionsOpen, setDeliveryInstructionsOpen] =
    useState(false);

  const [deliveryPreferenceOpen, setDeliveryPreferenceOpen] = useState(false);

  /* ====================================== */
  /* CART PAGE STATE                        */
  /* ====================================== */

  const [senderDetails, setSenderDetails] = useState(null);

  const [deliveryPreference, setDeliveryPreference] = useState(null);

  const [giftMessageOpen, setGiftMessageOpen] = useState(false);

  const [totalOpen, setTotalOpen] = useState(false);

  const [coupon, setCoupon] = useState("");

  const [couponMessage, setCouponMessage] = useState("");

  const [giftMessage, setGiftMessage] = useState("");

  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const { openLogin } = useShop();

  /* ====================================== */
  /* RESTORE SENDER DETAILS                 */
  /* ====================================== */

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    try {
      const stored = localStorage.getItem("Touch of kindness -sender-details");

      if (!stored) {
        return;
      }

      const parsed = JSON.parse(stored);

      if (parsed && typeof parsed === "object") {
        setSenderDetails(parsed);
      }
    } catch {
      localStorage.removeItem("Touch of kindness -sender-details");
    }
  }, [hydrated]);

  /* ====================================== */
  /* RESTORE DELIVERY PREFERENCE            */
  /* ====================================== */

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    try {
      const stored = localStorage.getItem(
        "Touch of kindness -delivery-preference",
      );

      if (!stored) {
        return;
      }

      const parsed = JSON.parse(stored);

      if (
        parsed &&
        typeof parsed === "object" &&
        parsed.slotId &&
        parsed.slotLabel
      ) {
        setDeliveryPreference(parsed);
      }
    } catch {
      localStorage.removeItem("Touch of kindness -delivery-preference");
    }
  }, [hydrated]);

  /* ====================================== */
  /* DELIVERY CARD VALUES                   */
  /* ====================================== */

  const selectedDeliveryTitle = deliveryPreference?.slotLabel
    ? `Delivery: ${deliveryPreference.slotLabel}`
    : "Standard Delivery";

  const selectedDeliveryMeta = deliveryPreference?.slotLabel
    ? `${deliveryPreference.dateSummary} • ${
        deliveryPreference.slotLabel
      } • ${formatPrice(deliveryPreference.price, currency)}`
    : "Select delivery preference";

  /* ====================================== */
  /* DELIVERY CHARGE                        */
  /* ====================================== */

  const resolvedDeliveryCharge = deliveryPreference?.slotId
    ? Number(deliveryPreference.price || 0)
    : 0;

  /* ====================================== */
  /* TOTAL                                  */
  /* ====================================== */

  const grandTotal = useMemo(
    () => Number(cartTotal || 0) + Number(resolvedDeliveryCharge || 0),

    [cartTotal, resolvedDeliveryCharge],
  );

  /* ====================================== */
  /* CONTINUE VALIDATION                    */
  /* ====================================== */

  const canContinue = cartCount > 0 && Boolean(deliveryPreference?.slotId);
  /* ====================================== */
  /* SHEET VISIBILITY                       */
  /* ====================================== */

  /*
   * The global Continue CTA must completely
   * disappear whenever ANY modal/sheet is open.
   */
  const isBottomSheetOpen =
    senderSheetOpen ||
    quantitySheet.open ||
    deliveryInstructionsOpen ||
    deliveryPreferenceOpen;

  /* ====================================== */
  /* COUPON                                 */
  /* ====================================== */

  const handleCouponApply = () => {
    const cleanedCoupon = coupon.trim();

    if (!cleanedCoupon) {
      setCouponMessage("Please enter a coupon code.");

      return;
    }

    try {
      localStorage.setItem(
        "Touch of kindness -coupon",

        cleanedCoupon,
      );

      setCouponMessage("Coupon saved for checkout.");
    } catch {
      setCouponMessage("Unable to save coupon.");
    }
  };

  /* ====================================== */
  /* QUANTITY                               */
  /* ====================================== */

  const openQuantitySheet = (item) => {
    setQuantitySheet({
      open: true,

      itemId: item.id,

      quantity: Number(item.quantity || 1),
    });
  };

  const closeQuantitySheet = () => {
    setQuantitySheet({
      open: false,

      itemId: null,

      quantity: 1,
    });
  };

  const handleQuantityDone = (quantity) => {
    if (!quantitySheet.itemId) {
      return;
    }

    updateQuantity(
      quantitySheet.itemId,

      quantity,
    );
  };

  /* ====================================== */
  /* SENDER DETAILS                         */
  /* ====================================== */

  const handleSenderSave = (details) => {
    setSenderDetails(details);

    try {
      localStorage.setItem(
        "Touch of kindness -sender-details",

        JSON.stringify(details),
      );
    } catch {
      // Storage can fail in private/restricted mode.
    }
  };

  /* ====================================== */
  /* DELIVERY PREFERENCE                    */
  /* ====================================== */

  const handleDeliveryPreferenceConfirm = (preference) => {
    setDeliveryPreference(preference);

    try {
      localStorage.setItem(
        "Touch of kindness -delivery-preference",

        JSON.stringify(preference),
      );
    } catch {
      // Storage can fail in private/restricted mode.
    }

    onDeliveryPreferenceChange?.(preference);
  };

  /* ====================================== */
  /* CHECKOUT                               */
  /* ====================================== */

  const handleContinue = () => {
    if (!canContinue) {
      return;
    }

    router.push("/checkout");
  };

  /* ====================================== */
  /* LOADING                                */
  /* ====================================== */

  if (!hydrated) {
    return (
      <div className="min-h-dvh bg-[#F7F8FA]">
        <div className="mx-auto max-w-[768px]">
          <div className="h-[88px] animate-pulse bg-white" />

          <div className="space-y-4 p-4">
            <div className="h-24 animate-pulse rounded-[24px] bg-white" />

            <div className="h-72 animate-pulse rounded-[24px] bg-white" />

            <div className="h-32 animate-pulse rounded-[24px] bg-white" />
          </div>
        </div>
      </div>
    );
  }

  /* ====================================== */
  /* PAGE                                   */
  /* ====================================== */

  return (
    <main
      className="
        min-h-dvh
        bg-[#F7F8FA]
        text-[#111827]
      "
    >
      <div
        className="
          mx-auto
          min-h-dvh
          w-full
          max-w-[768px]
          pt-[88px]
        "
      >
        <FixedPortal>
          <header
            className="
              fixed
              inset-x-0
              top-0
              z-[100]
              border-b
              border-black/[0.03]
              bg-white
            "
          >
            <div
              className="
                mx-auto
                flex
                h-[88px]
                w-full
                max-w-[768px]
                items-center
                gap-5
                px-5
                sm:px-7
              "
            >
              <button
                type="button"
                onClick={() => router.back()}
                aria-label="Go back"
                className="
                  grid
                  h-10
                  w-10
                  shrink-0
                  place-items-center
                  rounded-full
                  transition
                  active:bg-black/5
                "
              >
                <FiArrowLeft className="text-[28px]" />
              </button>

              <h1
                className="
                  text-[28px]
                  font-bold
                  tracking-[-0.02em]
                "
              >
                Cart
              </h1>
            </div>
          </header>
        </FixedPortal>

        {cart.length === 0 ? (
          <div
            className="
              flex
              min-h-[calc(100dvh-88px)]
              flex-col
              items-center
              justify-center
              px-6
              pb-24
              text-center
            "
          >
            <div
              className="
                grid
                h-20
                w-20
                place-items-center
                rounded-full
                bg-white
                shadow-sm
              "
            >
              <FiGift
                className="
                  text-[38px]
                  text-[#173f36]
                "
              />
            </div>

            <h2
              className="
                mt-6
                text-[22px]
                font-bold
              "
            >
              Your cart is empty
            </h2>

            <p
              className="
                mt-2
                max-w-sm
                text-[15px]
                leading-6
                text-slate-500
              "
            >
              Add something special and it will appear here.
            </p>

            <Link
              href="/"
              className="
                mt-6
                rounded-full
                bg-[#173f36]
                px-7
                py-3
                text-[15px]
                font-semibold
                text-white
              "
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div
              className="
                space-y-4
                px-4
                pb-[145px]
                pt-5
                sm:px-6
              "
            >
              <section
                className="
                  rounded-[24px]
                  border
                  border-[#E2E6E9]
                  bg-white
                  shadow-[0_2px_5px_rgba(15,23,42,0.05)]
                "
              >
                <button
                  type="button"
                  onClick={() => setSenderSheetOpen(true)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-4
                    px-5
                    py-5
                    text-left
                    sm:px-6
                  "
                >
                  <div className="min-w-0">
                    <h2
                      className="
                        text-[18px]
                        font-bold
                      "
                    >
                      Sender details
                      <span className="text-red-500">*</span>
                    </h2>

                    {senderDetails && (
                      <p
                        className="
                          mt-1
                          truncate
                          text-[13px]
                          text-slate-500
                        "
                      >
                        {senderDetails.firstName} {senderDetails.lastName}
                      </p>
                    )}
                  </div>

                  <FiChevronDown
                    className="
                      shrink-0
                      text-[25px]
                    "
                  />
                </button>
              </section>
              <CartItemsSection
                cart={cart}
                currency={currency}
                removeFromCart={removeFromCart}
                onSelectQuantity={openQuantitySheet}
                deliveryTitle={selectedDeliveryTitle}
                deliveryMeta={selectedDeliveryMeta}
                onChangeDelivery={() => setDeliveryPreferenceOpen(true)}
              />
              <section
                className="
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-[#E2E6E9]
                  bg-white
                  shadow-[0_2px_5px_rgba(15,23,42,0.05)]
                "
              >
                <button
                  type="button"
                  onClick={() => setGiftMessageOpen((current) => !current)}
                  className="
                    flex
                    w-full
                    items-center
                    gap-4
                    px-5
                    py-5
                    text-left
                    sm:px-6
                  "
                >
                  <div
                    className="
                      grid
                      h-10
                      w-10
                      shrink-0
                      place-items-center
                      rounded-[10px]
                      bg-[#173f36]/10
                    "
                  >
                    <FiGift
                      className="
                        text-[21px]
                        text-[#173f36]
                      "
                    />
                  </div>

                  <div
                    className="
                      min-w-0
                      flex-1
                    "
                  >
                    <h2
                      className="
                        text-[17px]
                        font-bold
                      "
                    >
                      Free Gift Message Card
                    </h2>

                    <p
                      className="
                        mt-0.5
                        text-[14px]
                        text-slate-500
                      "
                    >
                      Make your gift more special
                    </p>
                  </div>

                  <FiChevronRight
                    className={`
                      shrink-0
                      text-[25px]
                      transition-transform
                      ${giftMessageOpen ? "rotate-90" : ""}
                    `}
                  />
                </button>

                {giftMessageOpen && (
                  <div
                    className="
                      border-t
                      border-[#EDF0F2]
                      px-5
                      pb-5
                      pt-4
                      sm:px-6
                    "
                  >
                    <textarea
                      value={giftMessage}
                      onChange={(event) => setGiftMessage(event.target.value)}
                      maxLength={250}
                      rows={4}
                      placeholder="Write your gift message..."
                      className="
                        w-full
                        resize-none
                        rounded-[16px]
                        border
                        border-[#D8DEE5]
                        p-4
                        text-[15px]
                        outline-none
                        transition
                        focus:border-[#173f36]
                      "
                    />

                    <p
                      className="
                        mt-1
                        text-right
                        text-[11px]
                        text-slate-400
                      "
                    >
                      {giftMessage.length}
                      /250
                    </p>
                  </div>
                )}
              </section>

              <section
                className="
                  rounded-[24px]
                  border
                  border-[#E2E6E9]
                  bg-white
                  px-5
                  py-5
                  shadow-[0_2px_5px_rgba(15,23,42,0.05)]
                  sm:px-6
                "
              >
                <div
                  className="
                    mb-4
                    flex
                    items-center
                    gap-3
                  "
                >
                  <div
                    className="
                      grid
                      h-9
                      w-9
                      place-items-center
                      rounded-full
                      bg-[#173f36]/10
                    "
                  >
                    <FiTag
                      className="
                        text-[18px]
                        text-[#173f36]
                      "
                    />
                  </div>

                  <h2
                    className="
                      text-[18px]
                      font-bold
                    "
                  >
                    Apply coupon here
                  </h2>
                </div>

                <div
                  className="
                    flex
                    h-[58px]
                    items-center
                    overflow-hidden
                    rounded-[17px]
                    border
                    border-[#D8DEE5]
                    focus-within:border-[#173f36]
                  "
                >
                  <input
                    value={coupon}
                    onChange={(event) => {
                      setCoupon(event.target.value);

                      setCouponMessage("");
                    }}
                    placeholder="Enter Coupon Code"
                    className="
                      h-full
                      min-w-0
                      flex-1
                      bg-transparent
                      px-4
                      text-[15px]
                      outline-none
                      placeholder:text-slate-400
                    "
                  />

                  <button
                    type="button"
                    onClick={handleCouponApply}
                    disabled={!coupon.trim()}
                    className="
                      h-full
                      shrink-0
                      px-5
                      text-[15px]
                      font-bold
                      text-[#173f36]
                      disabled:opacity-40
                    "
                  >
                    Apply
                  </button>
                </div>

                {couponMessage && (
                  <p
                    className="
                      mt-2
                      text-[12px]
                      text-slate-500
                    "
                  >
                    {couponMessage}
                  </p>
                )}
              </section>
              <section
                className="
                  rounded-[24px]
                  border
                  border-[#E2E6E9]
                  bg-white
                  shadow-[0_2px_5px_rgba(15,23,42,0.05)]
                "
              >
                <button
                  type="button"
                  onClick={() => setDeliveryInstructionsOpen(true)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-4
                    px-5
                    py-5
                    text-left
                    sm:px-6
                  "
                >
                  <div className="min-w-0">
                    <h2
                      className="
                        text-[19px]
                        font-bold
                      "
                    >
                      Delivery Instructions
                    </h2>

                    {deliveryInstructions && (
                      <p
                        className="
                          mt-1
                          truncate
                          text-[13px]
                          text-slate-500
                        "
                      >
                        {deliveryInstructions}
                      </p>
                    )}
                  </div>

                  <FiChevronDown
                    className="
                      shrink-0
                      text-[25px]
                    "
                  />
                </button>
              </section>
              <ExtraSpecialSection />
              <BestSellerSection />
              <section
                className="
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-[#E2E6E9]
                  bg-white
                  shadow-[0_2px_5px_rgba(15,23,42,0.05)]
                "
              >
                <button
                  type="button"
                  onClick={() => setTotalOpen((current) => !current)}
                  className="
                    flex
                    w-full
                    items-center
                    gap-4
                    px-5
                    py-5
                    text-left
                    sm:px-6
                  "
                >
                  <FiFileText
                    className="
                      shrink-0
                      text-[26px]
                      text-slate-500
                    "
                  />

                  <div
                    className="
                      min-w-0
                      flex-1
                    "
                  >
                    <div
                      className="
                        flex
                        flex-wrap
                        items-center
                        justify-between
                        gap-x-4
                        gap-y-1
                      "
                    >
                      <h2
                        className="
                          text-[18px]
                          font-bold
                        "
                      >
                        Total Amount
                      </h2>

                      <span
                        className="
                          text-[19px]
                          font-bold
                        "
                      >
                        {formatPrice(grandTotal, currency)}
                      </span>
                    </div>

                    <p
                      className="
                        mt-1
                        text-[13px]
                        text-slate-400
                      "
                    >
                      {taxAmount !== null && taxAmount !== undefined
                        ? `Including ${formatPrice(
                            taxAmount,
                            currency,
                          )} in taxes`
                        : "Taxes calculated at checkout"}
                    </p>
                  </div>

                  <AccordionChevron open={totalOpen} />
                </button>

                {totalOpen && (
                  <div
                    className="
                      space-y-4
                      border-t
                      border-[#EDF0F2]
                      px-5
                      py-5
                      text-[16px]
                      sm:px-6
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        justify-between
                        gap-5
                      "
                    >
                      <span className="text-slate-600">Item total</span>

                      <span className="font-medium">
                        {formatPrice(cartTotal, currency)}
                      </span>
                    </div>

                    <div
                      className="
                        flex
                        items-center
                        justify-between
                        gap-5
                      "
                    >
                      <span className="text-slate-600">Delivery Charges</span>

                      <span className="font-medium">
                        {formatPrice(resolvedDeliveryCharge, currency)}
                      </span>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {!isBottomSheetOpen && (
              <FixedPortal>
                <div
                  className="
                    fixed
                    inset-x-0
                    bottom-0
                    z-50
                    bg-white/95
                    px-4
                    pb-[calc(14px+env(safe-area-inset-bottom))]
                    pt-4
                    backdrop-blur
                    sm:px-6
                  "
                >
                  <div
                    className="
                      mx-auto
                      max-w-[720px]
                    "
                  >
                    <button
                      type="button"
                      onClick={openLogin}
                      disabled={!canContinue}
                      className={`
    h-[58px]
    w-full
    rounded-full
    bg-[#173f36]
    text-[18px]
    font-semibold
    text-white
    shadow-[0_4px_0_rgba(0,0,0,0.16)]
    transition

    ${
      canContinue
        ? `
          active:translate-y-[1px]
        `
        : `
          cursor-not-allowed
        `
    }
  `}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </FixedPortal>
            )}
          </>
        )}
        <SenderDetailsSheet
          open={senderSheetOpen}
          onClose={() => setSenderSheetOpen(false)}
          value={senderDetails}
          onSave={handleSenderSave}
          countryCode={countryCode}
          countryFlag={countryFlag}
        />
        <DeliveryPreferenceSheet
          open={deliveryPreferenceOpen}
          onClose={() => setDeliveryPreferenceOpen(false)}
          value={deliveryPreference}
          currency={currency}
          onConfirm={handleDeliveryPreferenceConfirm}
        />
        <DeliveryInstructionsSheet
          open={deliveryInstructionsOpen}
          onClose={() => setDeliveryInstructionsOpen(false)}
          value={deliveryInstructions}
          onSave={setDeliveryInstructions}
        />
        <QuantitySheet
          open={quantitySheet.open}
          quantity={quantitySheet.quantity}
          maxQuantity={10}
          onClose={closeQuantitySheet}
          onDone={handleQuantityDone}
        />
      </div>
    </main>
  );
}
