import {
  FaHeadset,
  FaScrewdriverWrench,
  FaMoneyCheckDollar,
} from "react-icons/fa6";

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

export const countries = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "Bahrain"];

export const phoneCountries = [
  { code: "KSA", dialCode: "+966", flag: "https://flagcdn.com/w40/sa.png" },
  { code: "QATAR", dialCode: "+974", flag: "https://flagcdn.com/w40/qa.png" },
  { code: "PH", dialCode: "+63", flag: "https://flagcdn.com/w40/ph.png" },
  { code: "UAE", dialCode: "+971", flag: "https://flagcdn.com/w40/ae.png" },
];

export const associationTypes = [
  "Supplier / Vendor",
  "Corporate Partner",
  "Strategic Partner",
  "Logistics Partner",
  "Service Provider",
  "Other",
];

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
