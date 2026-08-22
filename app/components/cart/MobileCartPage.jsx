"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiChevronDown,
  FiFileText,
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
import EmptyCart from "./EmptyCart";
import RemoveGiftSheet from "./RemoveGiftSheet";

const STORAGE_KEYS = {
  coupon: "Touch of kindness -coupon",
  deliveryPreference: "Touch of kindness -delivery-preference",
  senderDetails: "Touch of kindness -sender-details",
};

const INITIAL_QUANTITY_SHEET = {
  open: false,
  itemId: null,
  quantity: 1,
};

function formatPrice(amount, currency) {
  return `${currency} ${Number(amount || 0).toFixed(2)}`;
}

function getStoredValue(key, isValid = Boolean) {
  try {
    const storedValue = localStorage.getItem(key);
    const parsedValue = storedValue ? JSON.parse(storedValue) : null;
    return isValid(parsedValue) ? parsedValue : null;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function setStoredValue(key, value, serialize = true) {
  try {
    localStorage.setItem(key, serialize ? JSON.stringify(value) : value);
    return true;
  } catch {
    return false;
  }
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

function FixedPortal({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  return createPortal(children, document.body);
}

export default function MobileCartPage({
  currency = "SAR",
  countryCode = "+966",
  countryFlag = "🇸🇦",
  taxAmount = null,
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
    openLogin,
    requestWishlist,
  } = useShop();
  const [senderSheetOpen, setSenderSheetOpen] = useState(false);
  const [quantitySheet, setQuantitySheet] = useState(INITIAL_QUANTITY_SHEET);
  const [deliveryInstructionsOpen, setDeliveryInstructionsOpen] =
    useState(false);
  const [deliveryPreferenceOpen, setDeliveryPreferenceOpen] = useState(false);
  const [removeProduct, setRemoveProduct] = useState(null);
  const [senderDetails, setSenderDetails] = useState(null);
  const [deliveryPreference, setDeliveryPreference] = useState(null);
  const [totalOpen, setTotalOpen] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const timer = setTimeout(() => {
      const storedDetails = getStoredValue(
        STORAGE_KEYS.senderDetails,
        (value) => value && typeof value === "object",
      );
      const storedPreference = getStoredValue(
        STORAGE_KEYS.deliveryPreference,
        (value) =>
          value &&
          typeof value === "object" &&
          value.slotId &&
          value.slotLabel,
      );

      if (storedDetails) {
        setSenderDetails(storedDetails);
      }

      if (storedPreference) {
        setDeliveryPreference(storedPreference);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [hydrated]);

  const selectedDeliveryTitle = deliveryPreference?.slotLabel
    ? `Delivery: ${deliveryPreference.slotLabel}`
    : "Standard Delivery";

  const selectedDeliveryMeta = deliveryPreference?.slotLabel
    ? `${deliveryPreference.dateSummary} • ${
        deliveryPreference.slotLabel
      } • ${formatPrice(deliveryPreference.price, currency)}`
    : "Select delivery preference";

  const resolvedDeliveryCharge = deliveryPreference?.slotId
    ? Number(deliveryPreference.price || 0)
    : 0;

  const grandTotal =
    Number(cartTotal || 0) + Number(resolvedDeliveryCharge || 0);

  const canContinue = cartCount > 0 && Boolean(deliveryPreference?.slotId);
  const isBottomSheetOpen =
    senderSheetOpen ||
    quantitySheet.open ||
    deliveryInstructionsOpen ||
    deliveryPreferenceOpen;

  const handleCouponApply = () => {
    const cleanedCoupon = coupon.trim();

    if (!cleanedCoupon) {
      setCouponMessage("Please enter a coupon code.");

      return;
    }

    if (setStoredValue(STORAGE_KEYS.coupon, cleanedCoupon, false)) {
      setCouponMessage("Coupon saved for checkout.");
    } else {
      setCouponMessage("Unable to save coupon.");
    }
  };

  const openQuantitySheet = (item) => {
    setQuantitySheet({
      open: true,
      itemId: item.id,
      quantity: Number(item.quantity || 1),
    });
  };

  const closeQuantitySheet = () => {
    setQuantitySheet(INITIAL_QUANTITY_SHEET);
  };

  const handleQuantityDone = (quantity) => {
    if (!quantitySheet.itemId) {
      return;
    }

    updateQuantity(quantitySheet.itemId, quantity);
  };

  const handleSenderSave = (details) => {
    setSenderDetails(details);

    setStoredValue(STORAGE_KEYS.senderDetails, details);
  };

  const handleDeliveryPreferenceConfirm = (preference) => {
    setDeliveryPreference(preference);

    setStoredValue(STORAGE_KEYS.deliveryPreference, preference);

    onDeliveryPreferenceChange?.(preference);
  };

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
          <EmptyCart />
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
                onRequestRemove={(item) => setRemoveProduct(item)}
                onSelectQuantity={openQuantitySheet}
                deliveryTitle={selectedDeliveryTitle}
                deliveryMeta={selectedDeliveryMeta}
                onChangeDelivery={() => setDeliveryPreferenceOpen(true)}
              />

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
        <RemoveGiftSheet
          open={Boolean(removeProduct)}
          product={removeProduct}
          onClose={() => setRemoveProduct(null)}
          onRemove={() => {
            if (removeProduct?.id) {
              removeFromCart(removeProduct.id);
            }

            setRemoveProduct(null);
          }}
          onWishlist={() => {
            requestWishlist(removeProduct);
            setRemoveProduct(null);
          }}
        />
      </div>
    </main>
  );
}
