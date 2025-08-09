'use client';

import { useContext } from 'react';
import { CartContext } from '@/components/CartProvider';

export function useCart() {
  const context = useContext(CartContext);
  
  if (!context) {
    // Return safe defaults when context is unavailable
    return {
      items: [],
      totalItems: 0,
      totalPrice: 0,
      addItem: () => {},
      removeItem: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      isLoading: false,
      error: null
    };
  }
  
  return context;
}