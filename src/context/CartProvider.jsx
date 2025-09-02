import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedUser);
    if (loggedUser) {
      const savedCart =
        JSON.parse(localStorage.getItem(`cart_${loggedUser.username}`)) || [];
      setCart(savedCart);
    } else {
      setCart([]);
    }
  }, []);

  // simpan keranjang per-user
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.username}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  // fungsi keranjang
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) {
      localStorage.setItem(`cart_${user.username}`, JSON.stringify([]));
    }
  };

  const handleLogout = () => {
    if (user) {
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem(`cart_${user.username}`);
    }
    setUser(null);
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalItems,
        handleLogout, 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
