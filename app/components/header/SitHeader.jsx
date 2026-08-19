import Link from "next/link";
import HeaderClientController from "./HeaderClientController";
import {
  countryData,
  currencies,
  menuData,
  mobileCategories,
} from "../../data/headerData";
import { createCategorySlug } from "./HeaderComponents";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://touchofkindness.sa";

export default function SiteHeader() {
  const navigationElements = Object.entries(menuData).map(
    ([category, sections], index) => {
      const categoryUrl = `${SITE_URL}/products/${createCategorySlug(category)}`;

      return {
        "@type": "SiteNavigationElement",
        position: index + 1,
        name: category,
        url: categoryUrl,
        ...(Array.isArray(sections) && {
          hasPart: sections.flatMap((section) =>
            section.links.map((link) => {
              const label =
                typeof link === "string" ? link : link.label || link.name || "";
              const href =
                typeof link === "object" && link.href
                  ? link.href.startsWith("http")
                    ? link.href
                    : `${SITE_URL}${link.href.startsWith("/") ? "" : "/"}${link.href}`
                  : `${SITE_URL}/products/${createCategorySlug(category)}`;

              return {
                "@type": "SiteNavigationElement",
                name: label,
                url: href,
              };
            }),
          ),
        }),
      };
    },
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Touch of Kindness",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description:
          "KSA's premier online destination for luxury flowers, cakes, hampers, and personalized gifts.",
        areaServed: [
          {
            "@type": "Country",
            name: "Saudi Arabia",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Touch of Kindness",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "Primary Navigation",
        itemListElement: navigationElements,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <HeaderClientController
        countryData={countryData}
        currencies={currencies}
        menuData={menuData}
        mobileCategories={mobileCategories}
      />
      <nav
        aria-label="Main Navigation Index"
        className="sr-only"
        itemScope
        itemType="https://schema.org/SiteNavigationElement"
      >
        <ul>
          {Object.entries(menuData).map(([category, sections]) => {
            const catHref = `/products/${createCategorySlug(category)}`;

            return (
              <li key={category}>
                <Link href={catHref} itemProp="url">
                  <span itemProp="name">{category}</span>
                </Link>

                {Array.isArray(sections) && (
                  <ul>
                    {sections.flatMap((section) =>
                      section.links.map((link) => {
                        const label =
                          typeof link === "string"
                            ? link
                            : link.label || link.name;
                        const href =
                          typeof link === "object" && link.href
                            ? link.href
                            : catHref;

                        return (
                          <li key={label}>
                            <Link href={href} itemProp="url">
                              <span itemProp="name">{label}</span>
                            </Link>
                          </li>
                        );
                      }),
                    )}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
