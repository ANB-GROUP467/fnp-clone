"use client";

import { useRouter } from "next/navigation";
import { useShop } from "../context/ShopContext";
import { getImageUrl } from "./productSelectors";
import { createProductUrl } from "../../utils/productUrl";
import ProductHeader from "./ProductHeader";
import PaymentOptionsList from "./PaymentOptionsList";
import TrustBadgesGrid from "./TrustBadgesGrid";
import ProductAccordionList from "./ProductAccordionList";
import PurchaseProtection from "./PurchaseProtection";
import ProductActionBar from "./ProductActionBar";

export default function ProductDetails({ product, onShare, showToast }) {
  const router = useRouter();
  const { cart, addToCart, updateQuantity, removeFromCart, openDrawer } =
    useShop();

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  function addProductToCart({ openCart = true } = {}) {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: getImageUrl(product.image),
      quantity: 1,
    });

    showToast(`${product.name} added to cart`);

    if (openCart) {
      openDrawer?.("cart");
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
      addProductToCart({ openCart: false });
    }

    openDrawer?.("cart");
  }

  function goToLoginForFavourites() {
    router.push(
      `/login?redirect=${encodeURIComponent(createProductUrl(product))}`,
    );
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
        onFavorite={goToLoginForFavourites}
        onAdd={() => addProductToCart()}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        onBuyNow={buyNow}
      />
    </div>
  );
}
