"use client";

import { useState } from "react";
import { createProductUrl } from "../utils/productUrl";
import {
  FiChevronDown,
  FiGift,
  FiGlobe,
  FiHeart,
  FiMapPin,
  FiMenu,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useRouter } from "next/navigation";
import {
  FaApple,
  FaFacebookF,
  FaGooglePlay,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FiMail, FiMapPin as FiLocation, FiPhone } from "react-icons/fi";
import ResponsiveSlider from "../components/ResponsiveSlider";
import SiteHeader from "../components/SitHeader";

const ASSET = "https://static-assets-prod.fnp.qa/images/";

// Converts any label ("Kids Cake", "Bostani") into a clean URL slug
function slugify(value) {
  return value
    .split("\n")[0]
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Central place to build a link to the products listing page
function productsUrl(params = {}) {
  const category = params.category || "all-gifts";
  const subcategory =
    params.subcategory || params.type || params.occasion || params.brand;
  const base = `/products/${encodeURIComponent(category)}`;
  return subcategory
    ? `${base}?subcategory=${encodeURIComponent(subcategory)}`
    : base;
}

const megaMenus = {
  Graduation: [
    {
      title: "GRADUATION GIFTS",
      links: [
        "All Graduation Gifts",
        "Graduation Flowers",
        "Graduation Cakes",
        "Graduation Gift Sets",
        "Graduation Balloons",
      ],
    },
    {
      title: "GIFTS FOR",
      links: [
        "Graduation Gifts for Her",
        "Graduation Gifts for Him",
        "Graduation Gifts for Sister",
        "Graduation Gifts for Brother",
      ],
    },
    {
      title: "SHOP BY TYPE",
      links: [
        "Personalised Gifts",
        "Perfumes",
        "Chocolate Gifts",
        "Jewellery",
        "Watches",
      ],
    },
  ],
  "Gift Sets": [
    {
      title: "BY GIFT SETS TYPE",
      links: [
        "All Gift Sets",
        "Flowers & Cakes",
        "Flowers & Chocolates",
        "Flowers & Money",
        "Flowers & Balloons",
      ],
    },
    {
      title: "BRANDED GIFT SETS",
      links: [
        "All Branded Gift Sets",
        "Flowers & Perfumes",
        "Flowers & Jewellery",
        "Flowers & Watches",
      ],
    },
    {
      title: "EDIBLE BRAND SETS",
      links: [
        "With Patchi",
        "With Bostani",
        "With Aani & Dani",
        "With Venchi",
        "With Bateel",
        "Ferrero Rocher",
        "With Feel Good Tea",
      ],
    },
  ],
  Flowers: [
    {
      title: "FLOWERS BY TYPE",
      links: [
        "All Flowers",
        "Roses",
        "Lilies",
        "Orchids",
        "Tulips",
        "Mixed Flowers",
      ],
    },
    {
      title: "FLOWER ARRANGEMENTS",
      links: [
        "Flower Bouquets",
        "Flowers in Vase",
        "Flowers in Box",
        "Luxury Flowers",
        "Forever Roses",
      ],
    },
    {
      title: "FLOWERS BY COLOUR",
      links: [
        "Red Flowers",
        "Pink Flowers",
        "White Flowers",
        "Purple Flowers",
        "Yellow Flowers",
      ],
    },
  ],
  Cakes: [
    {
      title: "CAKES BY TYPE",
      links: [
        "All Cakes",
        "Chocolate Cakes",
        "Designer Cakes",
        "Photo Cakes",
        "Cupcakes",
      ],
    },
    {
      title: "CAKES BY OCCASION",
      links: [
        "Birthday Cakes",
        "Anniversary Cakes",
        "Graduation Cakes",
        "Congratulations Cakes",
      ],
    },
    {
      title: "CAKES BY FLAVOUR",
      links: ["Chocolate", "Vanilla", "Red Velvet", "Mango", "Strawberry"],
    },
  ],
  Birthday: [
    {
      title: "BIRTHDAY GIFTS",
      links: [
        "All Birthday Gifts",
        "Birthday Flowers",
        "Birthday Cakes",
        "Birthday Gift Sets",
        "Birthday Balloons",
      ],
    },
    {
      title: "GIFTS FOR",
      links: ["For Her", "For Him", "For Wife", "For Husband", "For Kids"],
    },
    {
      title: "MILESTONE BIRTHDAYS",
      links: [
        "1st Birthday",
        "18th Birthday",
        "30th Birthday",
        "40th Birthday",
        "50th Birthday",
      ],
    },
  ],
  Perfumes: [
    {
      title: "PERFUMES",
      links: [
        "All Perfumes",
        "Perfumes for Her",
        "Perfumes for Him",
        "Arabic Perfumes",
        "Luxury Perfumes",
      ],
    },
    {
      title: "TOP BRANDS",
      links: ["Ajmal", "Calvin Klein", "Hugo Boss", "Mont Blanc", "Versace"],
    },
    {
      title: "PERFUME GIFT SETS",
      links: ["Flowers & Perfumes", "Perfume Hampers", "Miniature Sets"],
    },
  ],
  Brands: [
    {
      title: "CHOCOLATE BRANDS",
      links: ["Patchi", "Bostani", "Aani & Dani", "Bateel", "Venchi"],
    },
    {
      title: "LIFESTYLE BRANDS",
      links: ["Cerruti 1881", "Titan", "Feel Good Tea", "Rituals"],
    },
    {
      title: "SHOP ALL",
      links: ["All Branded Gifts", "New Brands", "Premium Gifts"],
    },
  ],
  Personalised: [
    {
      title: "PERSONALISED GIFTS",
      links: [
        "All Personalised Gifts",
        "Mugs",
        "Cushions",
        "Frames",
        "Photo Gifts",
      ],
    },
    {
      title: "FOR EVERYONE",
      links: ["For Her", "For Him", "For Couples", "For Kids"],
    },
    {
      title: "BY OCCASION",
      links: ["Birthday", "Anniversary", "Graduation", "New Born"],
    },
  ],
  "More Gifts": [
    {
      title: "GIFT TYPES",
      links: ["Chocolates", "Jewellery", "Watches", "Plants", "Fruit Baskets"],
    },
    {
      title: "PREMIUM GIFTS",
      links: [
        "Luxury Hampers",
        "Leather Gifts",
        "Home Fragrances",
        "Tea & Coffee",
      ],
    },
    {
      title: "QUICK LINKS",
      links: [
        "New Arrivals",
        "Best Sellers",
        "Same Day Delivery",
        "Corporate Gifts",
      ],
    },
  ],
  Occasions: [
    {
      title: "SPECIAL OCCASIONS",
      links: [
        "Birthday",
        "Anniversary",
        "Graduation",
        "Congratulations",
        "New Born",
      ],
    },
    {
      title: "EXPRESS FEELINGS",
      links: [
        "Love & Romance",
        "Get Well Soon",
        "Thank You",
        "Sorry",
        "Thinking of You",
      ],
    },
    {
      title: "FESTIVALS",
      links: [
        "Eid Gifts",
        "Ramadan Gifts",
        "Saudi National Day",
        "Mother's Day",
      ],
    },
  ],
};

const moments = [
  [
    "Graduation",
    "homepage/e96ee793-4215-4b68-8665-5afd5933f7fd.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Birthday",
    "homepage/25cd2c0e-ffad-40cd-96ce-568a1b3477d3.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "New Born",
    "homepage/86ac6593-75ef-4a49-a045-da90f8edb4fe.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Love",
    "homepage/107cb25c-951f-4ab5-b3ec-863af28b8450.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Get Well Soon",
    "homepage/b657f152-5c54-4a0b-a58a-c875c38a5bab.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Kids Cake",
    "homepage/9779cb05-aa71-41e2-8991-c5ca31051d21.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Congratulations",
    "homepage/2c4253d6-b7ad-4bae-ac53-b7c63d552bce.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Anniversary",
    "homepage/efe22e5f-d036-4d1a-995b-414852156a32.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Thank You",
    "homepage/058acbe3-0548-436f-96d5-278fdd38d020.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "For Him",
    "homepage/d36f9816-c6e2-456f-a002-4b38812e0d6c.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "For Her",
    "homepage/343720a3-b625-49e5-a743-fb791cb214ca.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Best Wishes",
    "homepage/05c670e5-c4f2-4671-b70f-45ba74161201.avif?tr=w-209,q-65,f-auto",
  ],
];

const giftCategories = [
  [
    "New Arrivals",
    "homepage/efe22e5f-d036-4d1a-995b-414852156a32.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Gift Sets",
    "homepage/9b6258b9-4163-469a-b4bb-6126ed2d27c9.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Flowers",
    "homepage/058acbe3-0548-436f-96d5-278fdd38d020.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Cakes",
    "homepage/9a1465ba-660e-4e0a-9edb-d80d51bb64d3.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Chocolates",
    "homepage/5e599877-f733-4eb6-9deb-6677f82f7fb9.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Perfumes",
    "homepage/d36f9816-c6e2-456f-a002-4b38812e0d6c.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Jewellery",
    "homepage/343720a3-b625-49e5-a743-fb791cb214ca.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Plants",
    "homepage/05c670e5-c4f2-4671-b70f-45ba74161201.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Watches",
    "homepage/d36f9816-c6e2-456f-a002-4b38812e0d6c.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Fruit Baskets",
    "homepage/efe22e5f-d036-4d1a-995b-414852156a32.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Personalised",
    "homepage/107cb25c-951f-4ab5-b3ec-863af28b8450.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Balloons",
    "homepage/25cd2c0e-ffad-40cd-96ce-568a1b3477d3.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Luxury Gifts",
    "homepage/b657f152-5c54-4a0b-a58a-c875c38a5bab.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Kids Gifts",
    "homepage/9779cb05-aa71-41e2-8991-c5ca31051d21.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "Home Fragrance",
    "homepage/2c4253d6-b7ad-4bae-ac53-b7c63d552bce.avif?tr=w-209,q-65,f-auto",
  ],
];

const cities = [
  "Riyadh",
  "Jeddah",
  "Dammam",
  "Al Khobar",
  "Makkah",
  "Madinah",
  "Taif",
  "Tabuk",
  "Jubail",
  "Abha",
];
const currencies = [
  { code: "SAR", symbol: "﷼" },
  { code: "AED", symbol: "AED" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
];

const brandBanners = [
  [
    "Patchi",
    "homepage/818a1bad-6a94-4b01-92d3-fe4ea30f94bb.avif?tr=w-594,q-75,f-auto,c-maintain_ratio",
  ],
  [
    "AANI & DANI",
    "homepage/b8008aa6-8f3c-483b-9081-eafabfd42bf4.avif?tr=w-594,q-75,f-auto,c-maintain_ratio",
  ],
  [
    "Bostani",
    "homepage/2251f931-5b52-44e3-84b6-e22d3d0a3697.avif?tr=w-594,q-75,f-auto,c-maintain_ratio",
  ],
];

const flowerChocolateProducts = [
  {
    name: "Pink Chocolates n Flower Tray",
    price: 335,
    image:
      "products/9c4841b1-9521-c957-b76d-6c6f36a5628a.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "AANI & DANI Baby Girl Chocolates n Flower Vase",
    price: 669,
    image:
      "products/1767cf71-f802-cf7c-7cff-9632aad9ffb1.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "MUNIKH Beethoven Chocolate Box n Flower Bouquet",
    price: 379,
    image:
      "products/bb43e87b-5910-d7cf-f255-6add64dc505e.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Chocolate and Flowers Gift Bouquet",
    price: 299,
    image:
      "products/b49969fc-da82-649e-a4fe-a6ee4e5a47e2.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Purple Symphony Flower n Chocolates",
    price: 535,
    image:
      "products/ae5b4c83-5c9c-9c04-68fd-5bc2a1029bae.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Bostani Birthday Chocolates N Flowers",
    price: 229,
    image:
      "products/e4e4f6d7-b5bc-71f2-4688-c2657d4fdd89.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Happy Birthday Blooms With Balloon n Truffle Box",
    price: 289,
    image:
      "products/10af699b-e6c5-9322-50b4-52d72258ced7.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Bostani Rose Box Flower Vase",
    price: 229,
    image:
      "products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Purple Roses & Chocolate Birthday Bouquet",
    price: 259,
    image:
      "products/d8f7668f-ebd2-7e85-1c18-46e0694f4dce.webp?tr=w-600,q-65,f-auto",
  },
  {
    name: "Elegant White Rose Ring n Patchi Chocolate",
    price: 499,
    image:
      "products/0f852b2d-f215-e486-cb7c-b2e278d79ffa.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Luxury Roses With Premium Chocolates",
    price: 449,
    image:
      "products/0c1d5feb-f6cd-2de2-daf3-1c63aa023d85.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Baby Girl Flowers and Chocolate Gift",
    price: 389,
    image:
      "products/2364b53c-26e7-2dd7-3e26-4c6a2db1f900.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Premium Chocolate Box With Pink Flowers",
    price: 319,
    image:
      "products/32f640c6-3d30-b5b8-7172-04923181b5f1.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Bostani Flowers and Chocolate Celebration",
    price: 579,
    image:
      "products/ceef8b09-d565-74e7-4db9-4a39f7622d4e.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Purple Flowers With Sweet Chocolates",
    price: 279,
    image:
      "products/b8a89e36-6ab2-b859-a3cf-f060a37a7364.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Elegant Roses and Chocolate Arrangement",
    price: 399,
    image:
      "products/c45b1484-6e1a-ad45-0c37-4d554324337f.jpg?tr=w-600,q-65,f-auto",
  },
];

const graduationProducts = [
  {
    name: "Graduation Flower Combo White Roses n Balloon",
    price: 229,
    image:
      "products/63e3ea38-9920-3b1e-bef5-98e68c561597.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Graduation Success Joyful Hamper",
    price: 299,
    image:
      "products/7fb0a04a-e3e7-2383-0df0-5909ca7913f9.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Graduation Chocolate Gift Box For Boys",
    price: 109,
    image:
      "products/56acde18-8f23-5954-f201-88d730e0eca8.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Roses n Chocolate With Graduation Cap",
    price: 335,
    image:
      "products/9b6d0f74-cb45-b7aa-a9aa-c08ce95bc240.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Graduation Celebration Roses Balloon & Bostani",
    price: 449,
    image:
      "products/516a5f50-6ece-b40d-4c21-59b5a5c14a06.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Rosy Teddy & Patchi Graduation Bouquet",
    price: 349,
    image:
      "products/ba83b2f3-8a0c-591f-c08c-ac91f8d3b707.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Women Graduation Pink Lily Hamper",
    price: 399,
    image:
      "products/8fc4150f-4fc1-ab65-aab9-0f2da72d5835.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Black and Gold Graduation Flower Box",
    price: 289,
    image:
      "products/13e5944f-cc5c-0093-cc1c-fa907bececea.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Congratulations Graduate Luxury Arrangement",
    price: 559,
    image:
      "products/e9df53cf-ebac-a6c0-be94-1231e3dbd0e2.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Graduation Balloons and Chocolate Surprise",
    price: 259,
    image:
      "products/a55e558a-12ac-af62-8bb8-d2c0e623987b.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Graduate Flowers With Celebration Cake",
    price: 329,
    image:
      "products/a69f6e72-6a7a-6a9f-888c-f340bb933649.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Class of 2026 Premium Gift Hamper",
    price: 499,
    image:
      "products/8b8219b9-f8bf-2e57-a94a-149676bf411f.jpg?tr=w-600,q-65,f-auto",
  },
];

const giftSetTypes = [
  [
    "All Gift Sets",
    "homepage/9b6258b9-4163-469a-b4bb-6126ed2d27c9.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Cake",
    "homepage/9a1465ba-660e-4e0a-9edb-d80d51bb64d3.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Chocolate",
    "homepage/5e599877-f733-4eb6-9deb-6677f82f7fb9.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Perfumes",
    "homepage/d36f9816-c6e2-456f-a002-4b38812e0d6c.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Jewellery",
    "homepage/343720a3-b625-49e5-a743-fb791cb214ca.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Money",
    "homepage/107cb25c-951f-4ab5-b3ec-863af28b8450.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Watches",
    "homepage/05c670e5-c4f2-4671-b70f-45ba74161201.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Balloons",
    "homepage/25cd2c0e-ffad-40cd-96ce-568a1b3477d3.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Flowers",
    "homepage/058acbe3-0548-436f-96d5-278fdd38d020.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "With Plants",
    "homepage/efe22e5f-d036-4d1a-995b-414852156a32.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "For Her",
    "homepage/b657f152-5c54-4a0b-a58a-c875c38a5bab.avif?tr=w-209,q-65,f-auto",
  ],
  [
    "For Him",
    "homepage/2c4253d6-b7ad-4bae-ac53-b7c63d552bce.avif?tr=w-209,q-65,f-auto",
  ],
];

const bestGiftTabs = [
  {
    name: "Flowers",
    icon: "products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-100,q-65,f-auto",
    products: [
      {
        name: "Blush Bloom Pink Flower Bouquet",
        price: 395,
        options: 2,
        image:
          "products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Purple Tulips Flower Vase For Her",
        price: 289,
        options: 2,
        image:
          "products/d8f7668f-ebd2-7e85-1c18-46e0694f4dce.webp?tr=w-600,q-65,f-auto",
      },
      {
        name: "Love's Kiss Red Roses Box",
        price: 399,
        options: 2,
        image:
          "products/0f852b2d-f215-e486-cb7c-b2e278d79ffa.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "White Lily Bouquet Gift Set",
        price: 259,
        options: 3,
        image:
          "products/9c4841b1-9521-c957-b76d-6c6f36a5628a.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Purple Romance Roses Vase",
        price: 255,
        options: 2,
        image:
          "products/1767cf71-f802-cf7c-7cff-9632aad9ffb1.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Elegant Mixed Roses Arrangement",
        price: 329,
        options: 3,
        image:
          "products/bb43e87b-5910-d7cf-f255-6add64dc505e.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Sunny Yellow Roses Bouquet",
        price: 219,
        options: 2,
        image:
          "products/b49969fc-da82-649e-a4fe-a6ee4e5a47e2.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Premium Pink Lily Flower Vase",
        price: 449,
        options: 2,
        image:
          "products/ae5b4c83-5c9c-9c04-68fd-5bc2a1029bae.jpg?tr=w-600,q-65,f-auto",
      },
    ],
  },
  {
    name: "Cake",
    icon: "products/63e3ea38-9920-3b1e-bef5-98e68c561597.jpg?tr=w-100,q-65,f-auto",
    products: [
      {
        name: "Belgian Chocolate Celebration Cake",
        price: 189,
        options: 2,
        image:
          "products/63e3ea38-9920-3b1e-bef5-98e68c561597.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Classic Red Velvet Cake",
        price: 179,
        options: 3,
        image:
          "products/7fb0a04a-e3e7-2383-0df0-5909ca7913f9.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Birthday Chocolate Drip Cake",
        price: 229,
        options: 2,
        image:
          "products/56acde18-8f23-5954-f201-88d730e0eca8.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Fresh Strawberry Cream Cake",
        price: 199,
        options: 2,
        image:
          "products/9b6d0f74-cb45-b7aa-a9aa-c08ce95bc240.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Luxury Pistachio Cake",
        price: 269,
        options: 2,
        image:
          "products/516a5f50-6ece-b40d-4c21-59b5a5c14a06.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Pink Floral Designer Cake",
        price: 319,
        options: 3,
        image:
          "products/ba83b2f3-8a0c-591f-c08c-ac91f8d3b707.jpg?tr=w-600,q-65,f-auto",
      },
    ],
  },
  {
    name: "Watches & Jewellery",
    icon: "products/e9df53cf-ebac-a6c0-be94-1231e3dbd0e2.jpg?tr=w-100,q-65,f-auto",
    products: [
      {
        name: "Cerruti Ladies Rose Gold Watch",
        price: 699,
        options: 2,
        image:
          "products/e9df53cf-ebac-a6c0-be94-1231e3dbd0e2.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Elegant Heart Pendant Gift",
        price: 449,
        options: 2,
        image:
          "products/a55e558a-12ac-af62-8bb8-d2c0e623987b.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Classic Men's Leather Watch",
        price: 599,
        options: 2,
        image:
          "products/a69f6e72-6a7a-6a9f-888c-f340bb933649.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Pearl Bracelet Jewellery Set",
        price: 379,
        options: 3,
        image:
          "products/8b8219b9-f8bf-2e57-a94a-149676bf411f.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Titan Premium Couple Watches",
        price: 899,
        options: 2,
        image:
          "products/0809ba76-2027-d3df-9225-170d6b27ed24.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Silver Necklace Gift Box",
        price: 329,
        options: 2,
        image:
          "products/b942652a-18be-af37-2210-577298c52ca7.jpg?tr=w-600,q-65,f-auto",
      },
    ],
  },
  {
    name: "Perfume Gifts",
    icon: "products/1767cf71-f802-cf7c-7cff-9632aad9ffb1.jpg?tr=w-100,q-65,f-auto",
    products: [
      {
        name: "Gucci Flora Perfume Gift",
        price: 489,
        options: 2,
        image:
          "products/1767cf71-f802-cf7c-7cff-9632aad9ffb1.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Luxury Oud Perfume for Him",
        price: 399,
        options: 2,
        image:
          "products/1d005640-4d21-4025-162a-10de3921f795.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Floral Perfume and Roses Set",
        price: 559,
        options: 3,
        image:
          "products/2364b53c-26e7-2dd7-3e26-4c6a2db1f900.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Signature Fragrance Gift Hamper",
        price: 649,
        options: 2,
        image:
          "products/32f640c6-3d30-b5b8-7172-04923181b5f1.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Arabic Musk Perfume Collection",
        price: 349,
        options: 2,
        image:
          "products/ceef8b09-d565-74e7-4db9-4a39f7622d4e.jpg?tr=w-600,q-65,f-auto",
      },
      {
        name: "Perfume and Chocolate Surprise",
        price: 459,
        options: 2,
        image:
          "products/b8a89e36-6ab2-b859-a3cf-f060a37a7364.jpg?tr=w-600,q-65,f-auto",
      },
    ],
  },
];

function BestGiftsSection() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [openOptions, setOpenOptions] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const tab = bestGiftTabs[active];
  return (
    <section className="bg-[#F4E9D2] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[38px] text-[#263D38] max-md:text-2xl">
            Best Gifts to Send Today
          </h2>
          <p className="mt-3 text-[21px] text-[#5E6F69] max-md:text-base">
            Celebrate life's special moments with our bestselling gifts
          </p>
        </div>
        <div className="mt-5 flex justify-center overflow-x-auto border-b border-[#D8C29C]">
          <div className="flex min-w-max gap-8">
            {bestGiftTabs.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                className={`relative flex items-center gap-3 px-2 pb-4 text-[18px] font-medium transition ${active === index ? "text-[#173F36]" : "text-[#5E6F69] hover:text-[#A77A3C]"}`}
              >
                <img
                  src={ASSET + item.icon}
                  alt=""
                  className="h-12 w-12 rounded-full bg-white object-cover"
                />
                {item.name}
                {active === index && (
                  <span className="absolute bottom-0 left-0 right-0 h-[5px] rounded-t-full bg-[#A77A3C]" />
                )}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveSlider
          key={tab.name}
          itemWidth={340}
          className="best-gifts-carousel mt-6 pb-4"
        >
          {tab.products.map((product) => (
            <article key={product.name} className="slider-item min-w-0">
              <div className="relative overflow-hidden rounded-[18px] bg-[#E7D0A8]">
                <img
                  src={ASSET + product.image}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
                <button
                  className="absolute right-4 top-4 text-[30px] text-white"
                  aria-label="Add to favourites"
                >
                  <FiHeart />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenOptions((current) =>
                      current === product.name ? null : product.name,
                    )
                  }
                  aria-expanded={openOptions === product.name}
                  className="absolute bottom-3 right-3 z-20 flex items-center gap-2 rounded-full border border-[#173F36] bg-white px-4 py-2 text-sm font-medium shadow-sm"
                >
                  {selectedOptions[product.name] ||
                    `${product.options} options`}
                  <FiChevronDown
                    className={`transition ${openOptions === product.name ? "rotate-180" : ""}`}
                  />
                </button>
                {openOptions === product.name && (
                  <div className="absolute bottom-14 right-3 z-30 w-40 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                    {["Standard", "Premium", "Luxury"]
                      .slice(0, product.options)
                      .map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((current) => ({
                              ...current,
                              [product.name]: option,
                            }));
                            setOpenOptions(null);
                          }}
                          className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition hover:bg-[#F3E4C8] hover:text-[#A77A3C] ${
                            selectedOptions[product.name] === option
                              ? "bg-[#F3E4C8] font-semibold text-[#A77A3C]"
                              : ""
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                  </div>
                )}
              </div>
              <h3 className="mt-3 text-[17px] font-medium text-black">
                {product.name}
              </h3>
              <p className="mt-2 text-[18px] font-bold text-black">
                SAR {product.price}
              </p>
            </article>
          ))}
        </ResponsiveSlider>
        <div className="mt-4 text-center">
          <a
            href={productsUrl({ category: slugify(tab.name) })}
            className="inline-flex items-center gap-3 rounded-full border border-[#D8C29C] bg-white px-7 py-3 font-medium shadow-sm hover:text-[#A77A3C]"
          >
            Shop All {tab.name} <span>›</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const moneyGiftProducts = [
  {
    name: "Red Roses Rochers and SAR500 Money Arrangement",
    price: 849,
    image:
      "products/c45b1484-6e1a-ad45-0c37-4d554324337f.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Flowers and Money Best Wishes Arrangement",
    price: 669,
    image:
      "products/32f640c6-3d30-b5b8-7172-04923181b5f1.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Beautiful Roses and 1000 SAR Money Bouquet",
    price: 1399,
    image:
      "products/ceef8b09-d565-74e7-4db9-4a39f7622d4e.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Warm Wishes Flowers n Money Box",
    price: 1399,
    image:
      "products/b8a89e36-6ab2-b859-a3cf-f060a37a7364.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Aster Flowers and 1200 SAR Money Arrangement",
    price: 1649,
    image:
      "products/e9df53cf-ebac-a6c0-be94-1231e3dbd0e2.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "SAR1800 and Artificial Flowers Arrangement",
    price: 2339,
    image:
      "products/a55e558a-12ac-af62-8bb8-d2c0e623987b.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Flowers With SAR700 Celebration Gift",
    price: 999,
    image:
      "products/a69f6e72-6a7a-6a9f-888c-f340bb933649.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Purple Blooms and Cash Bouquet",
    price: 899,
    image:
      "products/8b8219b9-f8bf-2e57-a94a-149676bf411f.jpg?tr=w-600,q-65,f-auto",
  },
  {
    name: "Luxury Money and Roses Hamper",
    price: 1899,
    image:
      "products/0809ba76-2027-d3df-9225-170d6b27ed24.jpg?tr=w-600,q-65,f-auto",
  },
];

const kidsCakes = [
  [
    "Dinosaur",
    "products/63e3ea38-9920-3b1e-bef5-98e68c561597.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Labubu",
    "products/7fb0a04a-e3e7-2383-0df0-5909ca7913f9.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Lilo & Stitch",
    "products/56acde18-8f23-5954-f201-88d730e0eca8.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Hello Kitty",
    "products/9b6d0f74-cb45-b7aa-a9aa-c08ce95bc240.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Frozen",
    "products/516a5f50-6ece-b40d-4c21-59b5a5c14a06.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Minecraft",
    "products/ba83b2f3-8a0c-591f-c08c-ac91f8d3b707.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Jellycat",
    "products/8fc4150f-4fc1-ab65-aab9-0f2da72d5835.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Barbie",
    "products/13e5944f-cc5c-0093-cc1c-fa907bececea.jpg?tr=w-600,q-65,f-auto",
  ],
  [
    "Superhero",
    "products/e9df53cf-ebac-a6c0-be94-1231e3dbd0e2.jpg?tr=w-600,q-65,f-auto",
  ],
];

const brands = [
  {
    name: "Patchi",
    image:
      "homepage/12304b92-5818-4bce-8745-157a297482e7.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Bostani",
    image:
      "homepage/f9902987-85dd-4ece-8ec4-ebf463a7cf63.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "AANI & DANI",
    image:
      "homepage/f7132025-fcfe-4be6-97d8-555384f24ac5.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Venchi 1878",
    image:
      "homepage/9e61de74-5722-4a8a-9065-7cdddb18cd75.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Feel Good Tea Co.",
    image:
      "homepage/45f105e4-6707-4af2-ba54-a4d5b3eeb67f.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Bateel",
    image:
      "homepage/9b732dfb-7e96-4863-bd0f-224445353e23.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Cerruti 1881",
    image:
      "homepage/26ff71d6-071b-4a99-b557-6272fd183e5c.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
  {
    name: "Titan",
    image:
      "homepage/696673cd-19bb-4c28-a7c6-4ba74732d7db.avif?tr=w-209,q-65,f-auto,c-maintain_ratio",
  },
];

function BrandLogo({ brand }) {
  return (
    <img
      src={ASSET + brand.image}
      alt={`${brand.name} logo`}
      loading="lazy"
      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
    />
  );
}

function ProductCard({ product }) {
  const router = useRouter();

  function openProduct() {
    router.push(createProductUrl(product));
  }

  function addToCart(event) {
    event.stopPropagation();

    console.log("Added to cart:", product);

    // Later cart state/API yahan connect kar sakte hain.
  }

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={openProduct}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProduct();
        }
      }}
      className="slider-item group cursor-pointer outline-none"
    >
      <div className="relative overflow-hidden rounded-[20px] bg-[#E8D1AE]">
        <img
          src={ASSET + product.image}
          alt={product.name}
          loading="lazy"
          className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          onClick={(event) => {
            event.stopPropagation();
          }}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-xl text-slate-700 opacity-0 shadow-sm transition hover:text-red-500 group-hover:opacity-100 max-md:opacity-100"
        >
          <FiHeart />
        </button>

        <button
          type="button"
          onClick={addToCart}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full border border-[#173F36] bg-white text-[#173F36] shadow-sm transition hover:scale-105 hover:bg-[#A77A3C] hover:text-white"
        >
          <FiPlus className="text-[29px] stroke-[2.5]" />
        </button>
      </div>

      <h3 className="mt-3 line-clamp-2 min-h-[52px] text-[17px] font-medium leading-6 text-[#263D38] transition group-hover:text-[#A77A3C]">
        {product.name}
      </h3>

      <p className="mt-2 text-[18px] font-bold text-black">
        SAR {product.price}
      </p>
    </article>
  );
}

export default function Home() {
  const router = useRouter();
  return (
    <div
      lang="en"
      dir="ltr"
      className="min-h-screen overflow-x-hidden bg-white text-[#213A35]"
    >
      <div className="sticky top-0 z-[100] w-full bg-white shadow-sm">
        <SiteHeader />
      </div>

      <main className="mx-auto max-w-[1790px] px-4 pt-5 sm:px-6 lg:px-10 lg:pt-7">
        <section className="grid gap-4 lg:grid-cols-[2.35fr_1fr] lg:gap-6">
          <a href={productsUrl({ category: "graduation" })}>
            <img
              className="block aspect-[2.05/1] w-full rounded-2xl object-cover lg:h-full lg:min-h-[420px] lg:rounded-[28px]"
              src={`${ASSET}homepage/096af813-49f1-45f2-836f-0014261b2283.avif?tr=w-1260,q-65,f-auto,c-maintain_ratio`}
              alt="One Gift, Many Surprises"
            />
          </a>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
            <a href={productsUrl({ category: "birthday" })}>
              <img
                className="block aspect-[1.9/1] h-full w-full rounded-2xl object-cover lg:rounded-[24px]"
                src={`${ASSET}homepage/4846db1b-e4a7-45a8-b687-2cefaae9a4b8.avif?tr=w-537,q-65,f-auto,c-maintain_ratio`}
                alt="Make birthdays extra special"
              />
            </a>
            <a href={productsUrl({ category: "flowers", type: "perfumes" })}>
              <img
                className="block aspect-[1.9/1] h-full w-full rounded-2xl object-cover lg:rounded-[24px]"
                src={`${ASSET}homepage/cc5e88d0-cf97-458a-9648-0abec5573b61.avif?tr=w-537,q-65,f-auto,c-maintain_ratio`}
                alt="Flowers and perfumes"
              />
            </a>
          </div>
        </section>

        <ResponsiveSlider
          title="Celebrate Every Moment"
          itemWidth={190}
          className="py-14"
        >
          {moments.map(([name, image]) => (
            <a
              href={productsUrl({ occasion: slugify(name) })}
              key={name}
              className="slider-item text-center"
            >
              <img
                src={ASSET + image}
                alt={name}
                className="aspect-[.78] w-full rounded-t-[95px] object-cover"
              />
              <span className="mt-3 block text-[16px] font-semibold">
                {name}
              </span>
            </a>
          ))}
        </ResponsiveSlider>
        <ResponsiveSlider
          title="Gifts by Categories"
          action="Shop all"
          actionHref={productsUrl()}
          itemWidth={220}
          className="pb-16"
        >
          {giftCategories.map(([name, image]) => (
            <a
              href={productsUrl({ category: slugify(name) })}
              key={name}
              className="slider-item text-center"
            >
              <img
                src={ASSET + image}
                alt={name}
                className="aspect-[.82] w-full rounded-t-[110px] bg-[#F4E5D7] object-cover"
              />
              <span className="mt-3 block text-[17px] font-semibold">
                {name}
              </span>
            </a>
          ))}
        </ResponsiveSlider>
      </main>

      <section className="bg-[#F7F0E2] py-7 sm:py-8 lg:py-9">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-end justify-between gap-3 sm:mb-8 sm:items-start sm:gap-5">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[38px] text-black max-md:text-2xl">
                Send Flowers &amp; Chocolates Online
              </h2>
              <p className="mt-3 text-base text-[#5E6F69] sm:text-lg lg:text-[23px]">
                Sweet surprises paired with fresh blooms
              </p>
            </div>
            <a
              href={productsUrl({ category: "flowers-and-chocolates" })}
              className="flex shrink-0 items-center gap-1 rounded-full border border-[#D8C29C] px-3 py-2 text-xs font-semibold text-[#173F36] transition hover:bg-[#173F36] hover:text-white sm:mt-2 sm:px-5 sm:text-base"
            >
              Shop all <span>›</span>
            </a>
          </div>
          <div className="mb-8 grid grid-cols-3 gap-6 max-md:grid-cols-1">
            {brandBanners.map(([name, image]) => (
              <a href={productsUrl({ brand: slugify(name) })} key={name}>
                <img
                  src={ASSET + image}
                  alt={name}
                  className="aspect-[2.7] w-full rounded-[28px] border border-[#e1dbd2] object-cover max-md:rounded-2xl"
                />
              </a>
            ))}
          </div>
          <ResponsiveSlider itemWidth={280} className="product-carousel pb-4">
            {flowerChocolateProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </ResponsiveSlider>
        </div>
      </section>
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <ResponsiveSlider
            title="Gifts to Celebrate Graduation Moments"
            action="Shop all"
            actionHref={productsUrl({ category: "graduation" })}
            itemWidth={280}
            className="product-carousel pb-5"
          >
            {graduationProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </ResponsiveSlider>
        </div>
      </section>
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <ResponsiveSlider
            title="Perfect Gift Sets for Every Occasion"
            itemWidth={220}
            className="gift-set-carousel pb-5"
          >
            {giftSetTypes.map(([name, image]) => (
              <a
                href={productsUrl({
                  category: "gift-sets",
                  type: slugify(name),
                })}
                key={name}
                className="slider-item overflow-hidden rounded-[32px] bg-[#F4E5D7] text-center"
              >
                <img
                  src={ASSET + image}
                  alt={name}
                  className="aspect-[.9] w-full object-cover transition duration-300 hover:scale-[1.03]"
                />
                <span className="block min-h-[66px] px-3 py-3 text-[22px] font-medium leading-7 text-black">
                  {name}
                </span>
              </a>
            ))}
          </ResponsiveSlider>
        </div>
      </section>
      <BestGiftsSection />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <ResponsiveSlider
            title="Send Flowers & Money Gifts Online"
            action="Shop all"
            actionHref={productsUrl({ category: "flowers-and-money" })}
            itemWidth={280}
            className="product-carousel pb-5"
          >
            {moneyGiftProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </ResponsiveSlider>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[38px] text-[#263D38] max-md:text-2xl">
              Kids Birthday Character Cakes
            </h2>
            <p className="mt-3 text-base text-[#736A63] sm:text-lg lg:text-[22px]">
              Fresh cakes delivered today
            </p>
          </div>
          <ResponsiveSlider itemWidth={230} className="kids-carousel pb-5">
            {kidsCakes.map(([name, image]) => (
              <a
                href={productsUrl({
                  category: "cakes",
                  subcategory: "kids-cakes",
                  type: slugify(name),
                })}
                key={name}
                className="slider-item text-center"
              >
                <img
                  src={ASSET + image}
                  alt={name}
                  className="aspect-square w-full rounded-full bg-[#F7EDCF] object-cover"
                />
                <span className="mt-5 block text-[22px] font-medium text-black">
                  {name}
                </span>
              </a>
            ))}
          </ResponsiveSlider>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1790px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[38px] text-[#263D38] max-md:text-2xl">
              Branded Gifts
            </h2>
            <p className="mt-3 text-base text-[#736A63] sm:text-lg lg:text-[22px]">
              Premium Gifts for Every Occasion
            </p>
          </div>
          <ResponsiveSlider itemWidth={210} className="brands-carousel pb-5">
            {brands.map((brand) => (
              <a
                href={productsUrl({ brand: slugify(brand.name) })}
                key={brand.name}
                aria-label={`Shop ${brand.name}`}
                className="slider-item group flex aspect-square items-center justify-center overflow-hidden rounded-[18px] border border-[#E3EBF0] bg-[#EDF5FA] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[28px]"
              >
                <BrandLogo brand={brand} />
              </a>
            ))}
          </ResponsiveSlider>
        </div>
      </section>

      <details className="group mx-auto max-w-[1790px] border-t border-slate-100 bg-white px-10 py-5 max-md:px-4">
        <summary className="flex cursor-pointer list-none items-center gap-4 text-lg font-bold text-[#213A35] sm:text-xl lg:text-[24px]">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#CDB98E] text-xl transition group-open:rotate-180">
            <FiChevronDown />
          </span>
          KSA&apos;s #1 Florist &amp; Gift Shop for Cakes, Hampers, Flower
        </summary>
        <div className="max-w-5xl pt-4 text-sm leading-7 text-[#5E6F69] sm:pl-14 sm:pt-5 sm:text-base sm:leading-8">
          FNP brings fresh flowers, delicious cakes, luxury hampers and
          thoughtful gifts to your loved ones across Saudi Arabia. Enjoy
          convenient ordering and reliable delivery for birthdays,
          anniversaries, graduations and every special moment.
        </div>
      </details>

      <footer className="relative mx-2 mb-2 overflow-hidden rounded-t-[44px] bg-[#FFF0D5] px-6 pb-6 pt-16 text-[#10182C] lg:px-[60px]">
        <div className="relative z-10 mx-auto max-w-[1790px]">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.8fr_0.8fr_1.5fr] xl:gap-16">
            {/* Categories */}
            <div>
              <h3 className="mb-5 text-sm font-bold tracking-[0.14em]">
                CATEGORIES
              </h3>

              {[
                "Flowers",
                "Cakes",
                "Gift Sets",
                "Perfumes",
                "Fruit Baskets",
                "Chocolates",
                "Jewellery",
                "Watches",
              ].map((item) => (
                <a
                  href={productsUrl({ category: slugify(item) })}
                  key={item}
                  className="mb-[18px] block text-[16px] text-[#29415F] transition hover:text-[#B98B4B]"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Branded gifts */}
            <div>
              <h3 className="mb-5 text-sm font-bold tracking-[0.14em]">
                ALL BRANDED GIFTS
              </h3>

              {[
                "Cerruti 1881",
                "Patchi Chocolates",
                "Bostani Chocolates",
                "Feel Good Tea",
                "Bateel",
                "Titan Watches",
              ].map((item) => (
                <a
                  href={productsUrl({ brand: slugify(item) })}
                  key={item}
                  className="mb-[18px] block text-[16px] text-[#29415F] transition hover:text-[#B98B4B]"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* About */}
            <div>
              <h3 className="mb-5 text-sm font-bold tracking-[0.14em]">
                ABOUT
              </h3>

              {["About Us", "FAQs", "Contact Us", "Partner with us"].map(
                (item) => (
                  <a
                    href={productsUrl()}
                    key={item}
                    className="mb-[18px] block text-[16px] text-[#29415F] transition hover:text-[#B98B4B]"
                  >
                    {item}
                  </a>
                ),
              )}
            </div>

            {/* App area */}
            <div className="relative flex justify-end pt-5 lg:pr-10">
              {/* Top flower: smaller and above app card */}
              <img
                src={`${ASSET}products/480f0c13-3250-e509-e454-fbe7fd27fe88.jpg?tr=w-260,q-80,f-auto`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-[65px] z-40 hidden h-[135px] w-[135px] rounded-[20px] object-cover shadow-sm lg:block"
              />

              {/* Bottom gift */}
              <img
                src={`${ASSET}products/c45b1484-6e1a-ad45-0c37-4d554324337f.jpg?tr=w-260,q-80,f-auto`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-[75px] z-30 hidden h-[135px] w-[135px] rounded-[20px] object-cover shadow-sm xl:block"
              />

              {/* Download card */}
              <div className="relative z-10 w-full max-w-[540px] rounded-[20px] bg-[#FFE0AD] px-8 py-10 text-center">
                <h3 className="text-[22px] font-bold text-[#10182C]">
                  Download our app
                </h3>

                <p className="mt-1 text-[14px] text-[#253652]">
                  For a faster &amp; smoother experience
                </p>

                {/* Store buttons */}
                <div className="mt-5 flex flex-wrap justify-center gap-4">
                  <a
                    href="#"
                    aria-label="Download on the App Store"
                    className="flex h-12 min-w-[150px] items-center justify-center gap-2 rounded-[8px] border border-[#10182C] bg-white px-3 text-left text-black transition hover:-translate-y-0.5"
                  >
                    <FaApple className="text-[24px]" />

                    <span className="text-[8px] leading-[10px]">
                      Download on the
                      <strong className="block text-[15px] leading-4">
                        App Store
                      </strong>
                    </span>
                  </a>

                  <a
                    href="#"
                    aria-label="Download on Google Play"
                    className="flex h-12 min-w-[165px] items-center justify-center gap-2 rounded-[8px] border border-[#10182C] bg-white px-3 text-left text-black transition hover:-translate-y-0.5"
                  >
                    <FaGooglePlay className="text-[22px] text-[#34A853]" />

                    <span className="text-[8px] leading-[10px]">
                      GET IT ON
                      <strong className="block text-[15px] leading-4">
                        Google Play
                      </strong>
                    </span>
                  </a>
                </div>

                {/* QR code */}
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fwww.touchofkindness.sa%2Fapp"
                  alt="Scan QR code to download the app"
                  loading="lazy"
                  className="mx-auto my-5 h-[105px] w-[105px] rounded-md border-[5px] border-white bg-white"
                />

                <h4 className="text-[14px] font-bold tracking-[0.18em]">
                  FOLLOW US ON
                </h4>

                {/* Social links */}
                <div className="mt-5 flex items-center justify-center gap-6">
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#1877F2] text-sm text-white transition hover:scale-110"
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="#"
                    aria-label="Instagram"
                    className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-sm text-white transition hover:scale-110"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#0A66C2] text-sm text-white transition hover:scale-110"
                  >
                    <FaLinkedinIn />
                  </a>

                  <a
                    href="#"
                    aria-label="YouTube"
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#FF0000] text-sm text-white transition hover:scale-110"
                  >
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact row */}
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[#E5CEAA] py-5 text-[14px]">
            <span className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#FFD99E]">
                <FiLocation />
              </span>

              <span>
                Address 1: 3813 Muhammad Ali Janah Street - Al Shuhada District
                - Riyadh
              </span>
            </span>

            <a
              href="mailto:support@fnp.sa"
              className="flex items-center gap-3 transition hover:text-[#B98B4B]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#FFD99E]">
                <FiMail />
              </span>
              E-mail: support@fnp.sa
            </a>

            <a
              href="tel:+966115201376"
              className="flex items-center gap-3 transition hover:text-[#B98B4B]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#FFD99E]">
                <FiPhone />
              </span>
              Phone number: +966115201376
            </a>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col gap-5 border-t border-[#E5CEAA] pt-7 text-[14px] text-[#6E6E6E] lg:flex-row lg:items-center lg:justify-between">
            <p>Copyright © 2026 Touch of Kindness. All rights reserved.</p>

            <div className="flex items-center gap-1">
              <a href="#" className="transition hover:text-[#B98B4B]">
                Terms &amp; Conditions
              </a>

              <span>|</span>

              <a href="#" className="transition hover:text-[#B98B4B]">
                Privacy Policy
              </a>
            </div>

            {/* Payment methods */}
            <div
              className="flex flex-wrap items-center gap-3"
              aria-label="Accepted payment methods"
            >
              <span className="payment-method">
                <img
                  src="https://cdn.simpleicons.org/mada/00A650"
                  alt="Mada"
                  className="h-4 w-auto"
                />
              </span>

              <span className="payment-method">
                <img
                  src="https://cdn.simpleicons.org/mastercard/EB001B"
                  alt="Mastercard"
                  className="h-5 w-auto"
                />
              </span>

              <span className="payment-method">
                <img
                  src="https://cdn.simpleicons.org/visa/1434CB"
                  alt="Visa"
                  className="h-4 w-auto"
                />
              </span>

              <span className="payment-method font-extrabold text-[#164B94]">
                NAPS
              </span>

              <span className="payment-method">
                <img
                  src="https://cdn.simpleicons.org/googlepay/4285F4"
                  alt="Google Pay"
                  className="h-4 w-auto"
                />
              </span>

              <span className="payment-method">
                <img
                  src="https://cdn.simpleicons.org/applepay/000000"
                  alt="Apple Pay"
                  className="h-4 w-auto"
                />
              </span>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="#"
        className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#254F46] text-3xl sm:bottom-8 sm:right-7 sm:h-[70px] sm:w-[70px] sm:text-[39px] text-white shadow-xl transition hover:-translate-y-2 hover:scale-105 hover:bg-[#173F36] [&>svg]:fill-white [&>svg]:text-white"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
