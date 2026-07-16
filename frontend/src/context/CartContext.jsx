import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

// Cart is kept client-side (per pharmacy) until checkout, when it is
// submitted to POST /api/orders as a single order.
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ medicine, pharmacyId, qty }]

  const addToCart = (medicine, pharmacyId, qty = 1) => {
    setCart((c) => {
      const existing = c.find((x) => x.medicine.id === medicine.id && x.pharmacyId === pharmacyId);
      if (existing) {
        return c.map((x) => (x === existing ? { ...x, qty: x.qty + qty } : x));
      }
      return [...c, { medicine, pharmacyId, qty }];
    });
  };

  const updateQty = (medicineId, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((x) => x.medicine.id !== medicineId) : c.map((x) => (x.medicine.id === medicineId ? { ...x, qty } : x))));

  const removeItem = (medicineId) => setCart((c) => c.filter((x) => x.medicine.id !== medicineId));
  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((s, c) => s + c.medicine.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, clearCart, subtotal, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
