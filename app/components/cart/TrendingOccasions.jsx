import Image from "next/image";
import Link from "next/link";

const DISCOVERY_IMAGES = {
  occasions: {
    birthday:
      "https://static-assets-prod.fnp.qa/images/homepage/753be437-86be-448c-8cba-eed3d751f79f.avif",
    anniversary:
      "https://static-assets-prod.fnp.qa/images/homepage/2faf706d-6372-44ae-bfa7-30d832960489.avif",
    newBorn:
      "https://static-assets-prod.fnp.qa/images/homepage/a2f76fd4-6934-4463-8902-74157118936b.avif",
    getWellSoon:
      "https://static-assets-prod.fnp.qa/images/homepage/a0b5b834-1c02-4c2b-8cf1-2c50ac0d59fa.avif",
    thankYou:
      "https://static-assets-prod.fnp.qa/images/homepage/9b5b01e9-7b99-430f-9531-30e5e1c013d2.avif",
    congratulations:
      "https://static-assets-prod.fnp.qa/images/homepage/9177e1a4-099f-4acc-86ca-a0e0fd3dd374.avif",
  },
};

const OCCASIONS = [
  { title: "Birthday", slug: "birthday" },
  { title: "Anniversary", slug: "anniversary" },
  { title: "New Born", slug: "new-born" },
  { title: "Get Well Soon", slug: "get-well-soon" },
  { title: "Thank You", slug: "thank-you" },
  { title: "Congrats", slug: "congratulations" },
];

export default function TrendingOccasions() {
  return (
    <section
      className="
        w-full
        overflow-hidden
      "
    >
      {/* TITLE */}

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
            OCCASION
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
        {OCCASIONS.map((item) => {
          const imageKey = item.slug.replace(/-([a-z])/g, (_, letter) =>
            letter.toUpperCase(),
          );
          const image = DISCOVERY_IMAGES.occasions[imageKey];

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
                    alt={item.title || "Occasion"}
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
