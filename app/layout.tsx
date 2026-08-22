import type { ReactNode } from "react";
import { ShopProvider } from "../app/components/context/ShopContext";
import LoginDrawer from "../app/components/shop/LoginDrawer";
import MobileCartGiftButton from "./components/shop/MobileCartGiftButton";
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <ShopProvider>
          {children}
          <LoginDrawer />
          <MobileCartGiftButton />
        </ShopProvider>
      </body>
    </html>
  );
}
