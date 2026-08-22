"use client";

import Image from "next/image";
import Link from "next/link";
import TrendingOccasions from "./TrendingOccasions";
import TrendingCategories from "./TrendingCategories";
import EmptyCartBestSelling from "./EmptyCartBestSelling";
import emptyCartImg from "../../../public/emptygift.png";

export default function EmptyCart() {
  return (
    <div className="min-h-screen bg-white pb-28">
      <section className="flex flex-col items-center px-5 pt-12 text-center">
        <div className="relative h-[260px] w-full max-w-[420px]">
          <Image
            src={emptyCartImg}
            alt="Empty gift box"
            fill
            priority
            className="object-contain"
          />
        </div>

        <h1
          className="
            mt-8
            text-[28px]
            font-bold
            text-[#172238]
          "
        >
          Your gift box is empty
        </h1>

        <p
          className="
            mt-3
            max-w-[320px]
            text-[16px]
            leading-6
            text-[#657896]
          "
        >
          Explore amazing gifts and share your feelings
        </p>

        <Link
          href="/"
          className="
            mt-8
            flex
            h-[58px]
            w-full
            max-w-[390px]
            items-center
            justify-center
            rounded-full
            bg-[#788000]
            text-[20px]
            font-semibold
            !text-white
            shadow-[0_4px_0_#5f6600]
          "
        >
          Explore gifts
        </Link>
      </section>

      <section className="mt-10">
        <TrendingOccasions />
      </section>
      <section className="mt-10">
        <TrendingCategories />
      </section>
      <section className="mt-10">
        <EmptyCartBestSelling />
      </section>
    </div>
  );
}
