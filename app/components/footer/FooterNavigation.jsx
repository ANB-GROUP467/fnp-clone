import FooterColumn from "./FooterColumn";

import {
  categories,
  brands,
  deliveryLocations,
  aboutLinks,
} from "../../data/footerData";

import { productsUrl, slugify } from "../../utils/links";

export default function FooterNavigation() {
  const categoryLinks = categories.map((category) => ({
    label: category,
    href: productsUrl({
      category: slugify(category),
    }),
  }));

  const brandLinks = brands.map((brand) => ({
    label: brand,
    href: productsUrl({
      brand: slugify(brand),
    }),
  }));

  const deliveryLinks = deliveryLocations.map((city) => ({
    label: city,
    href: `/products/all?city=${encodeURIComponent(slugify(city))}`,
  }));

  return (
    <div
      className="
        grid
        min-w-0
        grid-cols-2
        gap-x-5
        gap-y-10

        sm:grid-cols-4
        sm:gap-x-10

        md:max-w-[560px]
        md:gap-x-12

        lg:max-w-[640px]
        lg:gap-x-16

        xl:max-w-[700px]
        xl:gap-x-20
      "
    >
      <FooterColumn title="Categories" links={categoryLinks} />

      <FooterColumn
        title={
          <>
            All Branded
            <br />
            Gifts
          </>
        }
        links={brandLinks}
      />

      <FooterColumn title="Delivery" links={deliveryLinks} />

      <FooterColumn title="About" links={aboutLinks} />
    </div>
  );
}
