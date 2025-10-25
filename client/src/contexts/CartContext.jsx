import { createContext, useState, useContext, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import {
  addToCart as addToCartService,
  getCart as getCartService,
  removeFromCart as removeFromCartService,
  updateCartQuantity as updateCartQuantityService,
} from "../services/cartService";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchCart = async () => {
      if (user) {
        try {
          const cartData = await getCartService(user.id);
          setCart(cartData.cart);
        } catch (error) {
          console.error("Failed to fetch cart", error);
        }
      } else {
        setCart([]);
      }
    };
    fetchCart();
  }, [user]);

  const addToCart = async (product) => {
    console.log("addToCart called with product:", product);
    console.log("Current user:", user);
    if (!user) {
      console.error("User not logged in");
      return;
    }
    try {
      console.log("Calling addToCartService with:", user.id, product._id);
      const updatedCart = await addToCartService(user.id, product._id, 1);
      console.log("Received updated cart:", updatedCart);
      setCart(updatedCart.cart);
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) {
      console.error("User not logged in");
      return;
    }
    try {
      const updatedCart = await removeFromCartService(user.id, productId);
      setCart(updatedCart.cart);
    } catch (error) {
      console.error("Failed to remove from cart", error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (!user) {
      console.error("User not logged in");
      return;
    }
    if (quantity < 1) {
        removeFromCart(productId);
        return;
    }
    try {
      const updatedCart = await updateCartQuantityService(user.id, productId, quantity);
      setCart(updatedCart.cart);
    } catch (error) {
      console.error("Failed to update cart quantity", error);
    }
  };

  const increaseQty = (productId) => {
    const item = cart.find(item => item.product._id === productId);
    if (item) {
        updateQuantity(productId, item.quantity + 1);
    }
  };

  const decreaseQty = (productId) => {
    const item = cart.find(item => item.product._id === productId);
    if (item) {
        updateQuantity(productId, item.quantity - 1);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQty, decreaseQty }}>
      {children}
    </CartContext.Provider>
  );
};