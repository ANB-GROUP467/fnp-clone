"use client";
import { useEffect, useState } from "react";
import { useShop } from "../context/ShopContext";
import { getImageUrl } from "./productSelectors";
import ProductHeader from "./ProductHeader";
import PaymentOptionsList from "./PaymentOptionsList";
import TrustBadgesGrid from "./TrustBadgesGrid";
import ProductAccordionList from "./ProductAccordionList";
import PurchaseProtection from "./PurchaseProtection";
import ProductActionBar from "./ProductActionBar";

export default function ProductDetails({ product, onShare }) {
  const {
    cart,
    addToCart,
    quickAddToCart,
    updateQuantity,
    removeFromCart,
    openDrawer,
    openLogin,
  } = useShop();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const updateMobileState = () => setIsMobile(mediaQuery.matches);

    updateMobileState();
    mediaQuery.addEventListener("change", updateMobileState);

    return () => mediaQuery.removeEventListener("change", updateMobileState);
  }, []);

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  function addProductToCart({ openCart = !isMobile } = {}) {
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: getImageUrl(product.image),
      quantity: 1,
    };

    if (openCart) {
      addToCart(cartProduct);
    } else {
      quickAddToCart(cartProduct);
    }
  }

  function incrementQuantity() {
    if (quantity === 0) {
      addProductToCart({ openCart: false });
      return;
    }

    updateQuantity(product.id, quantity + 1);
  }

  function decrementQuantity() {
    if (quantity <= 1) {
      removeFromCart(product.id);
      return;
    }

    updateQuantity(product.id, quantity - 1);
  }

  function buyNow() {
    if (quantity === 0) {
      addProductToCart();
    }

    if (!isMobile) {
      openDrawer?.("cart");
    }
  }

  return (
    <div className="min-w-0 w-full lg:pt-1">
      <div className="flex flex-col gap-5 sm:gap-6">
        <ProductHeader product={product} onShare={onShare} />
        <PaymentOptionsList />
        <TrustBadgesGrid />
        <ProductAccordionList />
        <PurchaseProtection />
      </div>

      <ProductActionBar
        quantity={quantity}
        onFavorite={openLogin}
        onAdd={addProductToCart}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        onBuyNow={buyNow}
      />
    </div>
  );
}
