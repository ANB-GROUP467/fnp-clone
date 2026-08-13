import SiteHeader from "../../components/header/SitHeader";
import Footer from "../../components/footer";
import WhatsAppButton from "../../components/sections/WhatsAppButton";
import ProductBreadcrumb from "../../components/products/ProductBreadcrumb";
import ProductInteractive from "../../components/products/ProductInteractive";
import SuggestedProducts from "../../components/products/SuggestedProducts";
import {
  getProductFromSlug,
  getGalleryImages,
  getSuggestedProducts,
  getImageUrl,
} from "../../components/products/productSelectors";
import { createProductUrl } from "../../utils/productUrl";

export async function generateMetadata({ params }) {
  const product = getProductFromSlug(params.slug);
  const title = `${product.name} | FNP`;
  const description = `Order ${product.name} online with FNP. SAR ${product.price}, same-day delivery available.`;
  const image = getImageUrl(product.image);
  const canonical = createProductUrl(product);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [image] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical,
    },
  };
}

export default function ProductPage({ params }) {
  const product = getProductFromSlug(params.slug);
  const gallery = getGalleryImages(product);
  const suggestedProducts = getSuggestedProducts(product);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-slate-900">
      <SiteHeader />

      <main id="main-content">
        <section className="mx-auto w-full max-w-[1600px] px-3 pb-10 sm:px-5 md:px-6 lg:px-8 xl:px-10">
          <ProductBreadcrumb product={product} />
          <ProductInteractive product={product} gallery={gallery} />
        </section>

        <SuggestedProducts products={suggestedProducts} />
      </main>

      <div className="hidden md:block">
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
