/**
 * useCart Hook - OnExotic
 * 
 * Hook para manejar el carrito de compras con localStorage.
 * Gestiona agregar, eliminar, actualizar cantidad y obtener items del carrito.
 */

import { useState, useEffect } from 'react';
import { getProductById, ProductDetail } from '@/data/mockProducts';

export interface CartItem {
  id: string; // ID único del item en el carrito
  productId: string;
  variantId: string;
  size: string;
  color: string;
  quantity: number;
  price: number; // Precio al momento de agregar (para evitar cambios)
}

interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

const CART_STORAGE_KEY = 'onexotic_cart';

/**
 * Generar ID único para item del carrito
 */
const generateCartItemId = (): string => {
  return `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Obtener carrito desde localStorage
 */
const getCartFromStorage = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error al leer carrito desde localStorage:', error);
    return [];
  }
};

/**
 * Guardar carrito en localStorage
 */
const saveCartToStorage = (items: CartItem[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error al guardar carrito en localStorage:', error);
  }
};

/**
 * Calcular total del carrito
 */
const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

/**
 * Calcular cantidad total de items
 */
const calculateItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar carrito al montar el componente
  useEffect(() => {
    const storedItems = getCartFromStorage();
    setItems(storedItems);
    setIsLoading(false);
  }, []);

  // Guardar carrito cuando cambie
  useEffect(() => {
    if (!isLoading) {
      saveCartToStorage(items);
    }
  }, [items, isLoading]);

  /**
   * Agregar producto al carrito
   */
  const addToCart = (
    productId: string,
    variantId: string,
    size: string,
    color: string,
    quantity: number = 1
  ): boolean => {
    const product = getProductById(productId);
    if (!product) {
      console.error('Producto no encontrado:', productId);
      return false;
    }

    const variant = product.variants.find((v) => v.id === variantId);
    if (!variant) {
      console.error('Variante no encontrada:', variantId);
      return false;
    }

    // Verificar stock
    if (variant.stock < quantity) {
      console.error('Stock insuficiente');
      return false;
    }

    // Calcular precio final (con descuento si aplica)
    const finalPrice = product.discount
      ? product.price * (1 - product.discount / 100)
      : product.price;

    // Verificar si el item ya existe en el carrito
    const existingItemIndex = items.findIndex(
      (item) => item.productId === productId && item.variantId === variantId
    );

    if (existingItemIndex >= 0) {
      // Actualizar cantidad del item existente
      const existingItem = items[existingItemIndex];
      const newQuantity = existingItem.quantity + quantity;

      // Verificar stock total
      if (variant.stock < newQuantity) {
        console.error('Stock insuficiente para la cantidad solicitada');
        return false;
      }

      setItems((prevItems) => {
        const updated = [...prevItems];
        updated[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity,
        };
        return updated;
      });
    } else {
      // Agregar nuevo item
      const newItem: CartItem = {
        id: generateCartItemId(),
        productId,
        variantId,
        size,
        color,
        quantity,
        price: finalPrice,
      };

      setItems((prevItems) => [...prevItems, newItem]);
    }

    return true;
  };

  /**
   * Eliminar item del carrito
   */
  const removeFromCart = (itemId: string): void => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  /**
   * Actualizar cantidad de un item
   */
  const updateQuantity = (itemId: string, quantity: number): boolean => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return true;
    }

    const item = items.find((i) => i.id === itemId);
    if (!item) {
      console.error('Item no encontrado:', itemId);
      return false;
    }

    const product = getProductById(item.productId);
    if (!product) {
      console.error('Producto no encontrado:', item.productId);
      return false;
    }

    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) {
      console.error('Variante no encontrada:', item.variantId);
      return false;
    }

    // Verificar stock
    if (variant.stock < quantity) {
      console.error('Stock insuficiente');
      return false;
    }

    setItems((prevItems) =>
      prevItems.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );

    return true;
  };

  /**
   * Vaciar carrito
   */
  const clearCart = (): void => {
    setItems([]);
  };

  /**
   * Obtener información completa de un item del carrito
   */
  const getCartItemDetails = (item: CartItem) => {
    const product = getProductById(item.productId);
    if (!product) return null;

    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) return null;

    return {
      product,
      variant,
      item,
    };
  };

  // Calcular valores derivados
  const total = calculateTotal(items);
  const itemCount = calculateItemCount(items);

  return {
    items,
    total,
    itemCount,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItemDetails,
  };
};

