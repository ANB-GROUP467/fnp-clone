"use client";
import { FiChevronDown, FiClock, FiTrash2 } from "react-icons/fi";

function formatPrice(amount, currency = "SAR") {
  return `${currency} ${Number(amount || 0).toFixed(2)}`;
}

export default function CartItemsSection({
  cart,
  onRequestRemove,
  onSelectQuantity,
  currency = "SAR",
  deliveryTitle = "Standard Delivery",
  deliveryMeta = "Delivery details will be confirmed at checkout",
  onChangeDelivery,
}) {
  return (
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
      <div
        className="
          flex
          items-center
          justify-between
          gap-3
          border-b
          border-[#EDF0F2]
          px-5
          py-4
          sm:px-6
        "
      >
        <div className="flex min-w-0 items-start gap-3">
          <FiClock
            className="
              mt-0.5
              shrink-0
              text-[23px]
              text-[#173f36]
            "
          />

          <div className="min-w-0">
            <h2
              className="
                text-[17px]
                font-bold
                text-[#111827]
              "
            >
              {deliveryTitle}
            </h2>

            <p
              className="
                mt-0.5
                line-clamp-2
                text-[13px]
                text-slate-500
              "
            >
              {deliveryMeta}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChangeDelivery?.()}
          className="
            shrink-0
            rounded-full
            bg-[#173f36]/10
            px-4
            py-2.5
            text-[13px]
            font-semibold
            text-[#173f36]
          "
        >
          Change
        </button>
      </div>

      {/* Cart Products */}
      <div>
        {cart.map((item, index) => (
          <div
            key={item.id}
            className={`
              flex
              gap-4
              px-5
              py-5
              sm:px-6
              ${index !== cart.length - 1 ? "border-b border-[#EDF0F2]" : ""}
            `}
          >
            {/* Image */}
            <div
              className="
                h-[100px]
                w-[100px]
                shrink-0
                overflow-hidden
                rounded-[16px]
                bg-[#E8D1AE]
                sm:h-[110px]
                sm:w-[110px]
              "
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name || "Cart item"}
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />
              ) : (
                <div className="h-full w-full bg-[#E8D1AE]" />
              )}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div
                className="
                  flex
                  items-start
                  justify-between
                  gap-3
                "
              >
                <h3
                  className="
                    line-clamp-2
                    flex-1
                    text-[15px]
                    font-medium
                    leading-6
                    text-[#111827]
                    sm:text-[16px]
                  "
                >
                  {item.name}
                </h3>

                <p
                  className="
                    shrink-0
                    text-[15px]
                    font-bold
                    text-[#111827]
                    sm:text-[16px]
                  "
                >
                  {formatPrice(item.price, currency)}
                </p>
              </div>

              <div
                className="
                  mt-4
                  flex
                  items-center
                  gap-2
                "
              >
                <button
                  type="button"
                  onClick={() => onRequestRemove?.(item)}
                  aria-label={`Remove ${item.name}`}
                  className="
                    grid
                    h-9
                    w-9
                    shrink-0
                    place-items-center
                    text-slate-500
                    transition
                    active:bg-black/5
                  "
                >
                  <FiTrash2
                    className="
                      text-[21px]
                    "
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectQuantity?.(item)}
                  aria-label={`Change quantity for ${item.name}`}
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-1
                    rounded-lg
                    px-1
                    py-2
                    text-[14px]
                    text-slate-500
                    transition
                    active:bg-black/5
                  "
                >
                  <span>Quantity :</span>

                  <span
                    className="
                      font-medium
                      text-slate-600
                    "
                  >
                    {item.quantity}
                  </span>

                  <FiChevronDown
                    className="
                      ml-1
                      text-[20px]
                    "
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
