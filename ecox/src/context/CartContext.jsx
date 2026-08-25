import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user, addSustainabilityPoints } = useAuth();
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('ecox_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [redeemPoints, setRedeemPoints] = useState(false);

  useEffect(() => {
    localStorage.setItem('ecox_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product._id === product._id);
      if (existing) {
        return prev.map(item =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.product._id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.product._id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const clearCart = () => {
    setCartItems([]);
    setRedeemPoints(false);
  };

  // Financial calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const ecoPointsDiscount = redeemPoints && user ? Math.min(subtotal * 0.2, (user.sustainabilityPoints || 0) * 0.05) : 0;
  const shipping = subtotal > 150 ? 0 : 9.99;
  const total = Math.max(0, subtotal - ecoPointsDiscount + (cartItems.length > 0 ? shipping : 0));
  const totalCo2Saved = cartItems.reduce((acc, item) => acc + ((item.product.co2OffsetKg || 10) * item.quantity), 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const processCheckout = async (shippingDetails) => {
    const orderData = {
      userId: user ? user._id : 'guest',
      items: cartItems,
      totalAmount: Number(total.toFixed(2)),
      shippingAddress: shippingDetails?.address || '123 Green Earth Way, EcoCity, EC 90210',
      paymentMethod: 'Razorpay (Simulated Online)',
      ecoPointsRedeemed: redeemPoints ? Math.round(ecoPointsDiscount * 20) : 0
    };

    const res = await api.createOrder(orderData);
    if (res.success) {
      if (user) {
        const earnedPoints = Math.round(total * 0.1);
        addSustainabilityPoints(earnedPoints, totalCo2Saved);
      }
      clearCart();
      setIsCheckoutOpen(false);

      // Trigger festive sustainable celebration confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#34d399', '#f59e0b']
        });
      } catch (e) {
        // ignore if not supported
      }
      return { success: true, order: res.data };
    }
    return { success: false, message: res.message };
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      totalItemsCount,
      subtotal,
      shipping,
      total,
      totalCo2Saved,
      redeemPoints,
      setRedeemPoints,
      ecoPointsDiscount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      processCheckout
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
