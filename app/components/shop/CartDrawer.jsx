"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useShop } from "../../components/context/ShopContext";
import DrawerShell from "./DrawerShell";
import RemoveGiftSheet from "../cart/RemoveGiftSheet";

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
    <div className="relative mx-auto h-[180px] w-full max-w-[220px]">
      <Image
        src="/emptygift.png"
        alt="Empty gift box"
        fill
        priority
        className="object-contain"
      />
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
    openLogin,
    requestWishlist,
  } = useShop();

  const [removeSheetOpen, setRemoveSheetOpen] = useState(false);
  const [selectedRemoveProduct, setSelectedRemoveProduct] = useState(null);

  function openRemoveSheet(product) {
    setSelectedRemoveProduct(product);
    setRemoveSheetOpen(true);
  }

  function confirmRemove() {
    if (selectedRemoveProduct) {
      removeFromCart(selectedRemoveProduct.id);
    }

    setRemoveSheetOpen(false);
    setSelectedRemoveProduct(null);
  }

  function moveToWishlist() {
    requestWishlist(selectedRemoveProduct);
    setRemoveSheetOpen(false);
    setSelectedRemoveProduct(null);
  }

  const isCartEmpty = cart.length === 0;

  return (
    <DrawerShell
      open={activeDrawer === "cart"}
      onClose={closeDrawer}
      ariaLabel="Shopping cart"
    >
      <div className="flex min-h-full flex-col">
        {isCartEmpty ? (
          <div
            className="
          flex min-h-full flex-1 flex-col
          items-center justify-center
          px-6 text-center
          "
          >
            <EmptyCartIllustration />

            <h2
              className="
            mt-8
            text-[28px]
            font-bold
            text-[#172238]
            "
            >
              Your gift box is empty
            </h2>

            <p
              className="
            mt-3
            max-w-[300px]
            text-[17px]
            leading-7
            text-[#657896]
            "
            >
              Explore amazing gifts and share your feelings
            </p>

            <Link
              href="/"
              className="
            mt-8
            inline-flex
            w-auto
            min-w-[190px]
            items-center
            justify-center
            rounded-full
            bg-[#173F36]
            px-7
            py-3
            text-[16px]
            font-semibold
            !text-white
            shadow-[0_3px_0_#D6A65C]
            transition-colors
            hover:bg-[#28594D]
            "
            >
              Explore gifts
            </Link>
          </div>
        ) : (
          <div
            className="
          flex h-full
          flex-col
          "
          >
            <div
              className="
            flex-1
            overflow-y-auto
            px-5
            py-5
            "
            >
              <div
                className="
              mb-6
              text-[28px]
              font-bold
              text-[#172238]
              "
              >
                Your gift box
              </div>

              <p
                className="
              mb-5
              text-[#657896]
              "
              >
                {cart.length} product
              </p>

              {cart.map((item) => {
                const image = getCartImage(item);

                return (
                  <div
                    key={item.id}
                    className="
                    mb-4
                    rounded-[22px]
                    border
                    border-[#E2E6E9]
                    bg-white
                    p-4
                    "
                  >
                    <div
                      className="
                      flex gap-4
                      "
                    >
                      <div
                        className="
                        relative
                        h-[100px]
                        w-[100px]
                        shrink-0
                        overflow-hidden
                        rounded-[18px]
                        bg-[#f3eadb]
                        "
                      >
                        {image && (
                          <Image
                            src={image}
                            alt={item.name}
                            fill
                            sizes="100px"
                            className="
                            object-cover
                            "
                          />
                        )}
                      </div>

                      <div
                        className="
                        flex min-w-0 flex-1
                        flex-col
                        "
                      >
                        <h3
                          className="
                          line-clamp-2
                          text-[16px]
                          font-semibold
                          leading-6
                          text-[#172238]
                          "
                        >
                          {item.name}
                        </h3>

                        <p
                          className="
                          mt-2
                          text-[17px]
                          font-bold
                          text-[#173f36]
                          "
                        >
                          SAR {item.price}
                        </p>

                        <div
                          className="
                          mt-auto
                          flex
                          items-center
                          justify-between
                          "
                        >
                          <div
                            className="
                            flex
                            items-center
                            gap-4
                            rounded-full
                            border
                            border-[#D9DDE5]
                            px-4
                            py-2
                            "
                          >
                            <button
                              type="button"
                              onClick={() => {
                                updateQuantity(
                                  item.id,
                                  Number(item.quantity) - 1,
                                );
                              }}
                            >
                              <FiMinus />
                            </button>

                            <span
                              className="
                              min-w-[20px]
                              text-center
                              font-semibold
                              "
                            >
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => {
                                updateQuantity(
                                  item.id,
                                  Number(item.quantity) + 1,
                                );
                              }}
                            >
                              <FiPlus />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => openRemoveSheet(item)}
                            className="
                            text-red-500
                            "
                          >
                            <FiTrash2
                              className="
                              text-[22px]
                              "
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="
            border-t
            border-[#EDF0F2]
            bg-white
            px-5
            pb-5
            pt-4
            "
            >
              <div
                className="
              mb-5
              flex
              justify-between
              text-[18px]
              font-bold
              text-[#172238]
              "
              >
                <span>Total</span>
                <span>SAR {cartTotal}</span>
              </div>

              <button
                type="button"
                onClick={openLogin}
                className="
              w-full
              rounded-full
              bg-[#7D8500]
              py-4
              text-[17px]
              font-bold
              text-white
              shadow-[0_3px_0_#596000]
              "
              >
                Proceed to checkout
              </button>
            </div>
          </div>
        )}
        <RemoveGiftSheet
          open={removeSheetOpen}
          product={selectedRemoveProduct}
          onClose={() => {
            setRemoveSheetOpen(false);
            setSelectedRemoveProduct(null);
          }}
          onRemove={confirmRemove}
          onWishlist={moveToWishlist}
        />
      </div>
    </DrawerShell>
  );
}
