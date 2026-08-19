"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiGift,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";
import DrawerShell from "./DrawerShell";

const PRODUCT_IMAGE_ASSET = "https://static-assets-prod.fnp.qa/images/";

function getCartImage(item) {
  const rawImage =
    item?.image ||
    (Array.isArray(item?.images) ? item.images[0] : null) ||
    item?.imageUrl ||
    item?.thumbnail ||
    "";

  if (!rawImage) return null;

  const imagePath =
    typeof rawImage === "object"
      ? rawImage.src || rawImage.url || ""
      : String(rawImage);

  const value = imagePath.trim();
  if (!value) return null;

  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("data:") ||
    value.startsWith("blob:") ||
    value.startsWith("/")
  ) {
    return value;
  }

  return `${PRODUCT_IMAGE_ASSET}${value.replace(/^\/+/, "")}`;
}

function EmptyCartIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-[360/250] w-full max-w-[230px] shrink-0 items-center justify-center min-[375px]:max-w-[270px] sm:max-w-[310px]"
    >
      <div className="absolute left-[2%] top-[16%] z-20 grid h-8 w-8 place-items-center rounded-full bg-[#fff1bb] text-[#e9a900] min-[375px]:h-10 min-[375px]:w-10 sm:h-12 sm:w-12">
        <FiStar className="text-base min-[375px]:text-lg sm:text-xl" />
      </div>

      <div className="absolute right-[2%] top-[19%] z-20 grid h-8 w-8 place-items-center rounded-full bg-[#ffe8ec] text-[#e75774] min-[375px]:h-10 min-[375px]:w-10 sm:h-12 sm:w-12">
        <FiHeart className="text-base min-[375px]:text-lg sm:text-xl" />
      </div>

      <div className="absolute right-[8%] top-[58%] z-20 grid h-8 w-8 place-items-center rounded-full bg-[#dff2ff] text-[#2784bc] min-[375px]:h-9 min-[375px]:w-9 sm:h-11 sm:w-11">
        <FiShoppingBag className="text-sm min-[375px]:text-base sm:text-lg" />
      </div>

      <div className="relative z-10 grid h-28 w-28 place-items-center rounded-[28px] bg-gradient-to-br from-[#6dcb42] to-[#167944] shadow-[0_18px_35px_rgba(23,120,68,0.25)] min-[375px]:h-36 min-[375px]:w-36 min-[375px]:rounded-[36px] sm:h-44 sm:w-44 sm:rounded-[44px]">
        <div className="absolute inset-2.5 rounded-[22px] border border-white/20 min-[375px]:inset-3 min-[375px]:rounded-[28px] sm:inset-4 sm:rounded-[34px]" />
        <FiGift className="relative z-10 text-[58px] text-white min-[375px]:text-[76px] sm:text-[96px]" />
        <div className="absolute -bottom-3 h-6 w-[72%] rounded-[50%] bg-[#c9daeb]/70 blur-[2px] min-[375px]:-bottom-4 min-[375px]:h-7 sm:-bottom-5 sm:h-8" />
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const {
    activeDrawer,
    cart = [],
    cartTotal = 0,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useShop();

  const isCartEmpty = cart.length === 0;

  return (
    <DrawerShell
      open={activeDrawer === "cart"}
      onClose={closeDrawer}
      ariaLabel="Shopping cart"
    >
      {isCartEmpty ? (
        <div className="h-[100dvh] w-full overflow-y-auto overscroll-contain">
          <div className="flex min-h-full w-full items-center justify-center px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-16 min-[375px]:pt-20 sm:px-8 sm:pb-14 sm:pt-24">
            <div className="flex w-full max-w-[420px] flex-col items-center justify-center text-center">
              <EmptyCartIllustration />

              <h2 className="mt-4 text-xl font-bold leading-tight text-[#10182c] min-[375px]:mt-5 min-[375px]:text-2xl sm:mt-7 sm:text-[28px]">
                Your gift box is empty
              </h2>

              <p className="mx-auto mt-2.5 max-w-[370px] text-sm leading-6 text-[#687a98] min-[375px]:mt-3 sm:text-lg sm:leading-7">
                Explore amazing gifts and share your feelings with the people
                you care about.
              </p>

              <Link
                href="/products/all"
                onClick={closeDrawer}
                className="mt-6 flex min-h-11 w-auto shrink-0 items-center justify-center rounded-full bg-[#768600] px-6 py-2.5 text-center text-sm font-bold leading-none !text-white shadow-[0_4px_0_#526000] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#657400] hover:!text-white hover:shadow-[0_6px_0_#526000] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#768600]/25 active:translate-y-1 active:shadow-[0_1px_0_#526000] min-[375px]:mt-7 sm:text-base"
              >
                Explore gifts
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-[100dvh] min-h-0 w-full flex-col bg-[#fbfdff]">
          <header className="shrink-0 px-3 pb-3 pt-16 min-[375px]:px-4 min-[375px]:pb-4 min-[375px]:pt-20 sm:px-8 sm:pb-5 sm:pt-24">
            <h2 className="text-xl font-bold leading-tight text-[#10182c] min-[375px]:text-2xl sm:text-3xl">
              Your gift box
            </h2>

            <p className="mt-1 text-xs text-[#687a98] min-[375px]:mt-1.5 min-[375px]:text-sm sm:mt-2 sm:text-base">
              {cart.length} {cart.length === 1 ? "product" : "products"}
            </p>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-5 min-[375px]:px-3 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="space-y-2.5 min-[375px]:space-y-3 sm:space-y-4">
              {cart.map((item) => {
                const itemImage = getCartImage(item);

                return (
                  <article
                    key={item.id}
                    className="flex w-full gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-shadow duration-200 hover:shadow-md min-[375px]:gap-3 min-[375px]:p-2.5 sm:gap-4 sm:p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f5eadc] min-[375px]:h-24 min-[375px]:w-24 sm:h-28 sm:w-28">
                      {itemImage ? (
                        <Image
                          src={itemImage}
                          alt={item.name || "Cart product"}
                          fill
                          unoptimized
                          sizes="(max-width: 374px) 64px, (max-width: 640px) 96px, 112px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-[#768600]">
                          <FiGift className="text-2xl min-[375px]:text-3xl sm:text-4xl" />
                        </div>
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="line-clamp-2 break-words text-xs font-semibold leading-4 text-[#10182c] min-[375px]:text-sm min-[375px]:leading-5 sm:text-base">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs font-bold text-[#173f36] min-[375px]:mt-1.5 min-[375px]:text-sm sm:mt-2 sm:text-base">
                        SAR {item.price}
                      </p>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2 min-[375px]:pt-3">
                        <div
                          className="flex h-9 items-center overflow-hidden rounded-full border border-slate-300 bg-white min-[375px]:h-10"
                          role="group"
                          aria-label={`Quantity controls for ${item.name}`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="grid h-9 w-9 shrink-0 place-items-center text-[#10182c] transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#768600] min-[375px]:h-10 min-[375px]:w-10"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <FiMinus
                              aria-hidden="true"
                              className="text-sm min-[375px]:text-base"
                            />
                          </button>

                          <span
                            className="min-w-6 px-0.5 text-center text-xs font-semibold text-[#10182c] min-[375px]:min-w-7 min-[375px]:px-1 min-[375px]:text-sm"
                            aria-live="polite"
                          >
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="grid h-9 w-9 shrink-0 place-items-center text-[#10182c] transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#768600] min-[375px]:h-10 min-[375px]:w-10"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <FiPlus
                              aria-hidden="true"
                              className="text-sm min-[375px]:text-base"
                            />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-base text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-100 min-[375px]:h-10 min-[375px]:w-10 min-[375px]:text-lg"
                        >
                          <FiTrash2 aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <footer className="shrink-0 border-t border-slate-200 bg-white/95 px-3 pb-[calc(1.1rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(15,23,42,0.06)] backdrop-blur min-[375px]:px-4 min-[375px]:pb-[calc(1.25rem+env(safe-area-inset-bottom))] min-[375px]:pt-4 sm:px-8 sm:pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:pt-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[#687a98] min-[375px]:text-base sm:text-lg">
                Total
              </span>

              <strong className="text-base font-bold text-[#10182c] min-[375px]:text-lg sm:text-xl">
                SAR {cartTotal}
              </strong>
            </div>

            <button
              type="button"
              className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-[#768600] px-6 py-3.5 text-sm font-bold leading-none text-white shadow-[0_5px_0_#526000] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#657400] hover:shadow-[0_7px_0_#526000] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#768600]/25 active:translate-y-1 active:shadow-[0_1px_0_#526000] min-[375px]:mt-4 min-[375px]:min-h-14 min-[375px]:py-4 min-[375px]:text-base sm:mt-5 sm:text-lg"
            >
              Proceed to checkout
            </button>
          </footer>
        </div>
      )}
    </DrawerShell>
  );
}
