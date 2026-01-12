/**
 * CartContext - OnExotic
 * 
 * Contexto global para el carrito de compras.
 * Proporciona acceso al carrito en toda la aplicación.
 */

'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useCart, CartItem } from '@/hooks/useCart';

interface CartContextType {
  items: CartItem[];
  total: number;
  itemCount: number;
  isLoading: boolean;
  addToCart: (
    productId: string,
    variantId: string,
    size: string,
    color: string,
    quantity?: number
  ) => boolean;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => boolean;
  clearCart: () => void;
  getCartItemDetails: (item: CartItem) => any;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cart = useCart();

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
};

export const useCartContext = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCartContext debe usarse dentro de un CartProvider');
  }
  return context;
};

