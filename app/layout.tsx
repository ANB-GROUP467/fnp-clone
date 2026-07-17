import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FNP Saudi Arabia | Flowers, Cakes & Gifts Online",
  description:
    "Send flowers, cakes and gifts across Saudi Arabia with same-day delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
