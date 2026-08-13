import type { ReactNode } from "react";
import { ShopProvider } from "../app/components/context/ShopContext";
import LoginDrawer from "../app/components/shop/LoginDrawer";
import "./globals.css";
import SiteHeader from "./components/header/SitHeader";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <ShopProvider>
          {/* <SiteHeader /> */}

          {children}
          <LoginDrawer />
        </ShopProvider>
      </body>
    </html>
  );
}
