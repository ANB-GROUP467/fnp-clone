"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ShopContext = createContext(null);
const ASSET = "https://static-assets-prod.fnp.qa .qa/images/";

function normalizeImage(image) {
  if (!image) return "";
  if (image.startsWith("http") || image.startsWith("/")) return image;
  return ASSET + image;
}

export function ShopProvider({ children }) {
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("Touch of kindness -cart");
      if (storedCart) setCart(JSON.parse(storedCart));
    } catch {
      localStorage.removeItem("Touch of kindness -cart");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("Touch of kindness -cart", JSON.stringify(cart));
    }
  }, [cart, hydrated]);

  const openCart = useCallback(() => setActiveDrawer("cart"), []);
  const openLogin = useCallback(() => setActiveDrawer("login"), []);
  const closeDrawer = useCallback(() => setActiveDrawer(null), []);

  const addToCart = useCallback((product) => {
    if (!product) return;

    const id =
      product.id ||
      product.slug ||
      product.name.toLowerCase().replaceAll(" ", "-");

    setCart((current) => {
      const existing = current.find((item) => item.id === id);

      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [
        ...current,
        {
          id,
          slug: product.slug || id,
          name: product.name,
          price: Number(product.price) || 0,
          image: normalizeImage(product.image || product.images?.[0] || ""),
          quantity: 1,
        },
      ];
    });

    setActiveDrawer("cart");
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.id !== id));
      return;
    }

    setCart((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  }, []);

  const requestWishlist = useCallback(() => {
    if (!user) {
      setActiveDrawer("login");
      return;
    }

    // Connect wishlist API here later.
  }, [user]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      activeDrawer,
      cart,
      cartCount,
      cartTotal,
      user,
      setUser,
      openCart,
      openLogin,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      requestWishlist,
    }),
    [
      activeDrawer,
      cart,
      cartCount,
      cartTotal,
      user,
      openCart,
      openLogin,
      closeDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      requestWishlist,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
}
