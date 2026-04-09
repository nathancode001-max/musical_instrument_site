import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const localData = localStorage.getItem("soundstock_cart");
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem("soundstock_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity, selectedVariants) => {
    setCartItems((prevItems) => {
      // Create a unique key for the product + variants combination
      const variantKey = Object.values(selectedVariants).sort().join("-");
      const existingItemIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.variantKey === variantKey
      );

      if (existingItemIndex > -1) {
        // Item with same variants exists, update quantity
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        // New item or new variant combo
        return [
          ...prevItems,
          {
            ...product,
            quantity,
            selectedVariants,
            variantKey,
          },
        ];
      }
    });
  };

  const removeFromCart = (id, variantKey) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === id && item.variantKey === variantKey))
    );
  };

  const updateQuantity = (id, variantKey, newQty) => {
    if (newQty < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.variantKey === variantKey
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
