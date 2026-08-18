import {
  FaHeadset,
  FaScrewdriverWrench,
  FaMoneyCheckDollar,
} from "react-icons/fa6";

/* ============================================================
   PRODUCT CATEGORIES
============================================================ */

export const productCategories = [
  "Cakes & Desserts",
  "Coffee & Beverages",
  "Flowers & Gift Accessories",
  "Bakery & Patisserie Products",
  "Packaging",
  "Home & Personal Care",
  "Services & Logistics",
  "IT & Automation",
  "Décor & Gift Items",
  "Beauty & Wellbeing Products",
  "Personalised Gift Items",
  "Any other type",
];

/* ============================================================
   COUNTRIES
============================================================ */

export const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "Bahrain"];

/* ============================================================
   PHONE COUNTRIES
============================================================ */

export const phoneCountries = [
  {
    name: "Saudi Arabia",
    code: "SA",
    dialCode: "+966",
    flag: "https://flagcdn.com/w80/sa.png",
  },
  {
    name: "Qatar",
    code: "QA",
    dialCode: "+974",
    flag: "https://flagcdn.com/w80/qa.png",
  },
  {
    name: "Philippines",
    code: "PH",
    dialCode: "+63",
    flag: "https://flagcdn.com/w80/ph.png",
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    dialCode: "+971",
    flag: "https://flagcdn.com/w80/ae.png",
  },
];

/* ============================================================
   ASSOCIATION TYPES
============================================================ */

export const associationTypes = [
  "Supplier / Vendor",
  "Corporate Partner",
  "Strategic Partner",
  "Logistics Partner",
  "Service Provider",
  "Other",
];

/* ============================================================
   PARTNER BENEFITS
============================================================ */

export const benefits = [
  {
    id: 1,
    type: "logo",
    title: "Use of brand name",
  },
  {
    id: 2,
    icon: FaHeadset,
    title: "Partner Support",
  },
  {
    id: 3,
    icon: FaScrewdriverWrench,
    title: "Dedicated partner support team",
  },
  {
    id: 4,
    icon: FaMoneyCheckDollar,
    title: "Timely payments",
  },
];
