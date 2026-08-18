import SiteHeader from "../../components/header/SitHeader";
import Footer from "../../components/footer";
import WhatsAppButton from "../../components/sections/WhatsAppButton";

import ProductBreadcrumb from "../../components/products/ProductBreadcrumb";
import ProductInteractive from "../../components/products/ProductInteractive";
import SuggestedProducts from "../../components/products/SuggestedProducts";

import MobileBottomNav from "../../components/header/mobile/MobileBottomNav";

import {
  getProductFromSlug,
  getGalleryImages,
  getSuggestedProducts,
  getImageUrl,
} from "../../components/products/productSelectors";

import { createProductUrl } from "../../utils/productUrl";

/* ============================================================
   GENERATE METADATA
============================================================ */

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const product = getProductFromSlug(slug);

  const title = `${product.name} | لمسة لطف`;

  const description = `Order ${product.name} online from Touch of Kindness. Available for SAR ${product.price} with convenient delivery across Saudi Arabia.`;

  const image = getImageUrl(product.image);

  const canonical = createProductUrl(product);

  return {
    title,

    description,

    keywords: [
      product.name,
      "Touch of Kindness",
      "لمسة لطف",
      `${product.name} Saudi Arabia`,
      `${product.name} Riyadh`,
      "online gifts Saudi Arabia",
      "gift delivery Riyadh",
      "flowers",
      "cakes",
      "personalised gifts",
    ],

    openGraph: {
      title,
      description,

      images: image
        ? [
            {
              url: image,
              alt: product.name,
            },
          ]
        : undefined,

      type: "website",

      siteName: "Touch of Kindness",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,

      images: image ? [image] : undefined,
    },

    alternates: {
      canonical,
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
}

/* ============================================================
   PRODUCT PAGE
============================================================ */

export default async function ProductPage({ params }) {
  const { slug } = await params;

  /* ==========================================================
     PRODUCT DATA
  ========================================================== */

  const product = getProductFromSlug(slug);

  const gallery = getGalleryImages(product);

  const suggestedProducts = getSuggestedProducts(product);

  const image = getImageUrl(product.image);

  const canonical = createProductUrl(product);

  /* ==========================================================
     SITE URL
  ========================================================== */

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";

  /* ==========================================================
     PRODUCT URL
  ========================================================== */

  const productUrl = canonical.startsWith("http")
    ? canonical
    : `${siteUrl}${canonical}`;

  /* ==========================================================
     PRODUCT IMAGE URL
  ========================================================== */

  const imageUrl =
    image && image.startsWith("http")
      ? image
      : image
        ? `${siteUrl}${image}`
        : undefined;

  /* ==========================================================
     CATEGORY
  ========================================================== */

  const categoryName = product.category || product.categoryName || "Products";

  const categoryUrl =
    product.category && siteUrl
      ? `${siteUrl}/products/${encodeURIComponent(product.category)}`
      : siteUrl
        ? `${siteUrl}/products/all`
        : "/products/all";

  /* ==========================================================
     JSON-LD
  ========================================================== */

  const productJsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      /* ======================================================
         PRODUCT
      ====================================================== */

      {
        "@type": "Product",

        ...(productUrl && {
          "@id": `${productUrl}#product`,
          url: productUrl,
        }),

        name: product.name,

        ...(imageUrl && {
          image: [imageUrl],
        }),

        description: `Order ${product.name} online from Touch of Kindness.`,

        brand: {
          "@type": "Brand",
          name: "Touch of Kindness",
        },

        offers: {
          "@type": "Offer",

          ...(productUrl && {
            url: productUrl,
          }),

          priceCurrency: "SAR",

          price: String(product.price),

          availability: "https://schema.org/InStock",

          itemCondition: "https://schema.org/NewCondition",

          seller: {
            "@type": "Organization",

            name: "Touch of Kindness",

            alternateName: "لمسة لطف",

            ...(siteUrl && {
              url: siteUrl,
            }),
          },
        },
      },

      /* ======================================================
         BREADCRUMBS
      ====================================================== */

      {
        "@type": "BreadcrumbList",

        itemListElement: [
          {
            "@type": "ListItem",

            position: 1,

            name: "Home",

            ...(siteUrl && {
              item: siteUrl,
            }),
          },

          {
            "@type": "ListItem",

            position: 2,

            name: categoryName,

            ...(categoryUrl && {
              item: categoryUrl,
            }),
          },

          {
            "@type": "ListItem",

            position: 3,

            name: product.name,

            ...(productUrl && {
              item: productUrl,
            }),
          },
        ],
      },
    ],
  };

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <div
      className="
        min-h-screen
        w-full
        overflow-x-hidden
        bg-white
        text-slate-900
      "
    >
      {/* ======================================================
          JSON-LD
      ====================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* ======================================================
          HEADER
      ====================================================== */}

      <SiteHeader />

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}

      <main
        id="main-content"
        className="
          pb-[68px]
          md:pb-0
        "
      >
        {/* ====================================================
            PRODUCT DETAILS
        ==================================================== */}

        <section
          className="
            mx-auto
            w-full
            max-w-[1600px]

            px-3
            pb-10

            sm:px-5

            md:px-6

            lg:px-8

            xl:px-10
          "
        >
          {/* Breadcrumb */}

          <ProductBreadcrumb product={product} />

          {/* Product Interactive Section */}

          <ProductInteractive product={product} gallery={gallery} />
        </section>

        {/* ====================================================
            SUGGESTED PRODUCTS
        ==================================================== */}

        <SuggestedProducts products={suggestedProducts} />
      </main>

      {/* ======================================================
          DESKTOP FOOTER + WHATSAPP

          Hidden on mobile.
      ====================================================== */}

      <div className="hidden md:block">
        <Footer />

        <WhatsAppButton />
      </div>

      {/* ======================================================
          MOBILE BOTTOM NAV

          Visible only below md.
      ====================================================== */}

      <div
        className="
          block
          md:hidden
        "
      >
        <MobileBottomNav />
      </div>
    </div>
  );
}
