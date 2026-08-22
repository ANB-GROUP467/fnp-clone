import {
  FiHeart,
  FiLock,
  FiFileText,
  FiInfo,
  FiHelpCircle,
  FiMail,
} from "react-icons/fi";
import { FaBox, FaWhatsapp } from "react-icons/fa";
import { SiMeta, SiInstagram, SiTiktok } from "react-icons/si";

export const quickActions = [
  {
    label: "Orders",
    icon: FaBox,
    action: "openLogin",
    iconClass: "text-[#D6A65C]",
  },
  {
    label: "Wishlist",
    icon: FiHeart,
    action: "openLogin",
    iconClass: "text-red-500",
  },
  {
    label: "Chat support",
    icon: FaWhatsapp,
    href: "https://wa.me/966000000000",
    iconClass: "text-[#173F36]",
  },
];

export const legalLinks = [
  { label: "Privacy Policy", icon: FiLock, href: "/privacy-policy" },
  { label: "Terms & Condition", icon: FiFileText, href: "/terms-conditions" },
  { label: "About Us", icon: FiInfo, href: "/about-us" },
  { label: "FAQs", icon: FiHelpCircle, href: "/faqs" },
  { label: "Contact Us", icon: FiMail, href: "/contact-us" },
];

export const socialLinks = [
  { label: "Meta", icon: SiMeta, href: "https://facebook.com" },
  { label: "Instagram", icon: SiInstagram, href: "https://instagram.com" },
  { label: "TikTok", icon: SiTiktok, href: "https://tiktok.com" },
];
