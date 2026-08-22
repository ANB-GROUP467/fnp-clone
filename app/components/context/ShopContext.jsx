"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

const ShopContext = createContext(null);

const ASSET = "https://static-assets-prod.fnp.qa/images/";
const CART_STORAGE_KEY = "Touch of kindness -cart";

export function getCartProductId(product) {
  if (!product) return "";

  return (
    product.id ||
    product._id ||
    product.slug ||
    product.sku ||
    product.name?.toLowerCase().trim().replaceAll(" ", "-") ||
    ""
  );
}

function normalizeImage(image) {
  if (!image) return "";

  const imagePath =
    typeof image === "object" ? image.src || image.url || "" : image;

  if (!imagePath || typeof imagePath !== "string") {
    return "";
  }

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:") ||
    imagePath.startsWith("/")
  ) {
    return imagePath;
  }

  return ASSET + imagePath;
}

function createCartItem(product) {
  const id = getCartProductId(product);

  if (!id) {
    return null;
  }

  const rawImage =
    product.image ||
    (Array.isArray(product.images) ? product.images[0] : null) ||
    product.imageUrl ||
    product.thumbnail ||
    "";

  return {
    id,
    slug: product.slug || id,
    name: product.name,
    price: Number(product.price) || 0,
    image: normalizeImage(rawImage),
    quantity: 1,
  };
}

/*
 * ---------------------------------------------------------------------
 * MODULE-LEVEL CART STORE
 *
 * WHY THIS EXISTS:
 *
 * The homepage renders many independent <Suspense> boundaries
 * (FlowerChocolateSection, GraduationSection, MoneyGiftSection, ...),
 * each containing <ProductCard> components that read cart/hydrated
 * state from this context.
 *
 * With React's streaming SSR, separate Suspense boundaries can
 * hydrate at DIFFERENT points in time. If cart/hydrated state lived
 * in plain useState + useEffect (setHydrated(true) after reading
 * localStorage), a boundary that hydrates AFTER that effect has
 * already fired would see hydrated=true on its very first client
 * render, while the server HTML for that same boundary was rendered
 * with hydrated=false. That mismatch (button vs. div) is exactly
 * the hydration error we were seeing.
 *
 * useSyncExternalStore is the API React provides specifically to
 * avoid this: every component that subscribes to this store is
 * guaranteed a torn-free, consistent snapshot during the hydration
 * pass, regardless of which Suspense boundary it lives in or when
 * that boundary's own effects run.
 * ---------------------------------------------------------------------
 */

const SERVER_SNAPSHOT = Object.freeze({ cart: [], hydrated: false });

let store = SERVER_SNAPSHOT;
const listeners = new Set();

function getSnapshot() {
  return store;
}

function getServerSnapshot() {
  // Must always match what SSR renders: empty cart, not hydrated.
  return SERVER_SNAPSHOT;
}

function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setStore(updater) {
  store = typeof updater === "function" ? updater(store) : updater;
  listeners.forEach((listener) => listener());
}

function persistCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }
}

function hydrateStoreFromStorage() {
  // Guard against re-running if another ShopProvider instance
  // (e.g. Fast Refresh) already hydrated the store.
  if (store.hydrated) return;

  let cart = [];

  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (storedCart) {
      const parsedCart = JSON.parse(storedCart);

      if (Array.isArray(parsedCart)) {
        cart = parsedCart;
      }
    }
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
  }

  setStore({ cart, hydrated: true });
}

function mutateCart(updateFn) {
  setStore((current) => {
    const nextCart = updateFn(current.cart);
    persistCart(nextCart);
    return { ...current, cart: nextCart };
  });
}

export function ShopProvider({ children }) {
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [user, setUser] = useState(null);

  const { cart, hydrated } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  /*
   * Restore cart from localStorage into the shared store.
   * Safe to call from every ShopProvider mount; it no-ops
   * once the store is already hydrated.
   */
  useEffect(() => {
    hydrateStoreFromStorage();
  }, []);

  /*
   * Drawer controls
   */
  const openCart = useCallback(() => {
    setActiveDrawer("cart");
  }, []);

  const openLogin = useCallback(() => {
    setActiveDrawer("login");
  }, []);

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  /*
   * DESKTOP ADD TO CART
   *
   * Adds/increases product and opens cart drawer.
   */
  const addToCart = useCallback((product) => {
    if (!product) return;

    const newItem = createCartItem(product);

    if (!newItem) return;

    mutateCart((current) => {
      const existing = current.find((item) => item.id === newItem.id);

      if (existing) {
        return current.map((item) =>
          item.id === newItem.id
            ? {
                ...item,
                quantity: Number(item.quantity || 0) + 1,
              }
            : item,
        );
      }

      return [...current, newItem];
    });

    /*
     * Desktop behaviour:
     * open cart after adding.
     */
    setActiveDrawer("cart");
  }, []);

  /*
   * MOBILE QUICK ADD
   *
   * IMPORTANT:
   * This function ONLY updates cart state.
   *
   * It does NOT:
   * - open cart drawer
   * - redirect to /cart
   * - call openCart()
   */
  const quickAddToCart = useCallback((product) => {
    if (!product) return;

    const newItem = createCartItem(product);

    if (!newItem) return;

    mutateCart((current) => {
      const existing = current.find((item) => item.id === newItem.id);

      if (existing) {
        return current.map((item) =>
          item.id === newItem.id
            ? {
                ...item,
                quantity: Number(item.quantity || 0) + 1,
              }
            : item,
        );
      }

      return [...current, newItem];
    });
  }, []);

  /*
   * Set exact product quantity.
   *
   * Quantity 0 removes product.
   */
  const updateQuantity = useCallback((id, quantity) => {
    const nextQuantity = Math.max(0, Number(quantity) || 0);

    if (nextQuantity === 0) {
      mutateCart((current) => current.filter((item) => item.id !== id));

      return;
    }

    mutateCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: nextQuantity,
            }
          : item,
      ),
    );
  }, []);

  /*
   * Remove product completely
   */
  const removeFromCart = useCallback((id) => {
    mutateCart((current) => current.filter((item) => item.id !== id));
  }, []);

  /*
   * Wishlist
   */
  const requestWishlist = useCallback(
    (product) => {
      if (!user) {
        setActiveDrawer("login");
        return;
      }

      // Wishlist API will be connected later.
    },
    [user],
  );

  /*
   * Total quantity of all products.
   *
   * Example:
   * Product A = 2
   * Product B = 3
   *
   * cartCount = 5
   */
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + Number(item.quantity || 0), 0),
    [cart],
  );

  /*
   * Total cart value
   */
  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 0),
        0,
      ),
    [cart],
  );

  const value = useMemo(
    () => ({
      activeDrawer,

      cart,
      cartCount,
      cartTotal,

      user,
      hydrated,

      setUser,

      openCart,
      openLogin,
      closeDrawer,

      /*
       * Desktop
       */
      addToCart,

      /*
       * Mobile
       */
      quickAddToCart,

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
      hydrated,
      openCart,
      openLogin,
      closeDrawer,
      addToCart,
      quickAddToCart,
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
