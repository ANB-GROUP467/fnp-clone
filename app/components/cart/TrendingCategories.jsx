import Image from "next/image";
import Link from "next/link";

const DISCOVERY_IMAGES = {
  category: {
    combos:
      "https://static-assets-prod.fnp.qa/images/homepage/0af2888e-88e9-41ab-a97c-c49fd09aa28f.avif",

    flowers:
      "https://static-assets-prod.fnp.qa/images/homepage/6d3719aa-1a20-46bf-b8d7-dcdeaa555bf7.avif",

    cakes:
      "https://static-assets-prod.fnp.qa/images/homepage/b6277830-bf0e-484f-a6e6-3b64890f4dac.avif",

    chocolates:
      "https://static-assets-prod.fnp.qa/images/homepage/7c21a21a-b4ad-432a-92ef-28575a09e109.avif",

    plants:
      "https://static-assets-prod.fnp.qa/images/homepage/4fb196f1-3abe-43aa-b39a-7bf022004207.avif",
  },
};

const CATEGORIES = [
  { title: "Combos", slug: "combos" },
  { title: "Flowers", slug: "flowers" },
  { title: "Cakes", slug: "cakes" },
  { title: "Chocolates", slug: "chocolates" },
  { title: "Plants", slug: "plants" },
];

export default function TrendingCategories() {
  return (
    <section
      className="
        w-full
        overflow-hidden
      "
    >
      <div
        className="
          flex
          items-center
          justify-center
          gap-4
          px-5
        "
      >
        <span
          className="
            h-px
            flex-1
            bg-[#D9DDE5]
          "
        />

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <span
            className="
              h-3
              w-3
              rotate-45
              bg-[#D9DDE5]
            "
          />

          <h2
            className="
              text-center
              text-[18px]
              font-bold
              tracking-[0.18em]
              text-[#657896]
            "
          >
            TRENDING
            <br />
            CATEGORIES
          </h2>

          <span
            className="
              h-3
              w-3
              rotate-45
              bg-[#D9DDE5]
            "
          />
        </div>

        <span
          className="
            h-px
            flex-1
            bg-[#D9DDE5]
          "
        />
      </div>

      {/* SLIDER */}

      <div
        className="
          mt-8
          flex
          gap-8
          overflow-x-auto
          px-6
          scrollbar-none
          [&::-webkit-scrollbar]:hidden
        "
      >
        {CATEGORIES.map((item) => {
          const image = DISCOVERY_IMAGES.category[item.slug];

          return (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="
                    flex
                    min-w-[105px]
                    flex-col
                    items-center
                  "
            >
              <div
                className="
                      relative
                      h-[82px]
                      w-[82px]
                    "
              >
                {image && (
                  <Image
                    src={image}
                    alt={item.title || "Category"}
                    fill
                    sizes="82px"
                    className="
                            object-contain
                          "
                  />
                )}
              </div>

              <p
                className="
                      mt-4
                      whitespace-nowrap
                      text-center
                      text-[15px]
                      font-medium
                      text-[#172238]
                    "
              >
                {item.title}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
