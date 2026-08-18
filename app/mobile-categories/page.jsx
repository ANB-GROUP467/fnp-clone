import { catalogProducts } from "../data/catalog";
import { buildCatalogTree } from "../components/mobile-categories/categorySelector";
import CategoryBrowser from "../components/mobile-categories/CategoryBrowser";

export const metadata = {
  title: "لمسة لطف | Flowers, Cakes, Gifts & More",

  description:
    "Shop fresh flowers, cakes, gift sets, perfumes and personalised gifts from Touch of Kindness, with convenient delivery across Saudi Arabia.",

  openGraph: {
    title: "Touch of Kindness | Flowers, Cakes, Gifts & More",

    description:
      "Shop fresh flowers, cakes, gift sets, perfumes and personalised gifts from Touch of Kindness, with convenient delivery across Saudi Arabia.",

    type: "website",

    siteName: "Touch of Kindness",

    images: [
      {
        url: "/logo.png.jpeg",
        alt: "Touch of Kindness | لمسة لطف",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Touch of Kindness | Flowers, Cakes, Gifts & More",

    description:
      "Shop fresh flowers, cakes, gift sets, perfumes and personalised gifts from Touch of Kindness, with convenient delivery across Saudi Arabia.",

    images: ["/logo.png.jpeg"],
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

function formatCategoryName(slug) {
  return String(slug)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function HomePage() {
  const catalogTree = buildCatalogTree(catalogProducts);
  const categorySlugs = Object.keys(catalogTree);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";
  const categoryJsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "CollectionPage",

        ...(siteUrl && {
          "@id": `${siteUrl}/#categories`,
          url: siteUrl,
        }),

        name: "Touch of Kindness Gift Categories",

        alternateName: "لمسة لطف",

        description:
          "Browse flowers, cakes, gift sets, perfumes, personalised gifts and more from Touch of Kindness.",

        isPartOf: {
          "@type": "WebSite",

          ...(siteUrl && {
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
          }),

          name: "Touch of Kindness",

          alternateName: "لمسة لطف",
        },

        mainEntity: {
          "@id": siteUrl ? `${siteUrl}/#category-list` : "#category-list",
        },

        inLanguage: "en",
      },

      {
        "@type": "ItemList",

        "@id": siteUrl ? `${siteUrl}/#category-list` : "#category-list",

        name: "Gift Categories",

        numberOfItems: categorySlugs.length,

        itemListElement: categorySlugs.map((slug, index) => {
          const categoryUrl = `/products/${encodeURIComponent(slug)}`;

          return {
            "@type": "ListItem",

            position: index + 1,

            item: {
              "@type": "CollectionPage",

              name: formatCategoryName(slug),

              ...(siteUrl && {
                url: `${siteUrl}${categoryUrl}`,
              }),
            },
          };
        }),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(categoryJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <CategoryBrowser
        catalogTree={catalogTree}
        categorySlugs={categorySlugs}
      />
    </>
  );
}
