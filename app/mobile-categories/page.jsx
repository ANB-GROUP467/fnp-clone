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
  },
  twitter: {
    card: "summary",
    title: "Touch of Kindness | Flowers, Cakes, Gifts & More",
    description:
      "Shop fresh flowers, cakes, gift sets, perfumes and personalised gifts from Touch of Kindness, with convenient delivery across Saudi Arabia.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const catalogTree = buildCatalogTree(catalogProducts);
  const categorySlugs = Object.keys(catalogTree);

  return (
    <CategoryBrowser catalogTree={catalogTree} categorySlugs={categorySlugs} />
  );
}
