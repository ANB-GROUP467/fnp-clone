"use client";
import Image from "next/image";
import { FiX } from "react-icons/fi";

export default function RemoveGiftSheet({
  open,
  product,
  onClose,
  onRemove,
  onWishlist,
}) {
  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      <div
        onClick={onClose}
        className="
          absolute
          inset-0
          bg-black/60
          backdrop-blur-[1px]
        "
      />

      <div
        className="
          absolute
          inset-0
          flex
          items-end
          justify-center
          sm:items-center
        "
      >
        <div
          className="
            relative
            z-10
            w-full
            rounded-t-[32px]
            bg-white
            px-6
            pb-8
            pt-6
            sm:w-[590px]
            sm:rounded-[28px]
            sm:px-8
            sm:pb-8
            sm:pt-7
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <h2
              className="
                text-[28px]
                font-bold
                text-[#172238]
                sm:text-[34px]
              "
            >
              Remove gift?
            </h2>

            <button
              onClick={onClose}
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                bg-[#8DA0BD]
                text-white
                sm:h-9
                sm:w-9
              "
            >
              <FiX size={22} />
            </button>
          </div>
          <div
            className="
              mt-7
              flex
              gap-5
              items-center
            "
          >
            <div
              className="
                relative
                h-[125px]
                w-[125px]
                shrink-0
                overflow-hidden
                rounded-[18px]
                bg-[#f5eadc]
                sm:h-[155px]
                sm:w-[155px]
              "
            >
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  className="
                    object-cover
                  "
                />
              )}
            </div>

            <div
              className="
                flex
                flex-col
                gap-2
              "
            >
              <h3
                className="
                  line-clamp-2
                  text-[17px]
                  font-semibold
                  text-[#172238]
                  sm:text-[20px]
                "
              >
                {product.name}
              </h3>

              <p
                className="
                  text-[18px]
                  font-bold
                  text-[#173f36]
                "
              >
                SAR {product.price}
              </p>
            </div>
          </div>
          <div
            className="
              mt-7
              border-t
              border-[#E5E7EB]
            "
          />
          <p
            className="
              mt-6
              text-[16px]
              text-[#657896]
              sm:text-[18px]
            "
          >
            Are you sure you want to remove this gift?
          </p>

          <div
            className="
              mt-7
              flex
              gap-4
            "
          >
            <button
              onClick={onWishlist}
              className="
                flex-1
                rounded-full
                border
                border-[#D9DDE5]
                py-4
                text-[16px]
                font-semibold
                text-[#172238]
                sm:text-[18px]
              "
            >
              Move to wishlist
            </button>

            <button
              onClick={onRemove}
              className="
                flex-1
                rounded-full
                border
                border-[#E53935]
                bg-[#FFE3E3]
                py-4
                text-[16px]
                font-semibold
                text-[#E53935]
                sm:text-[18px]
              "
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
