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

const ASSET = "https://static-assets-prod.fnp.qa/images/";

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

export function ShopProvider({ children }) {
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  /*
   * Restore cart from localStorage
   */
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("Touch of kindness -cart");

      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);

        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      }
    } catch {
      localStorage.removeItem("Touch of kindness -cart");
    } finally {
      setHydrated(true);
    }
  }, []);

  /*
   * Save cart to localStorage
   */
  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem("Touch of kindness -cart", JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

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

    setCart((current) => {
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

    setCart((current) => {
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
      setCart((current) => current.filter((item) => item.id !== id));

      return;
    }

    setCart((current) =>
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
    setCart((current) => current.filter((item) => item.id !== id));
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
