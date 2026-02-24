/**
 * Products Data - OnExotic
 * 
 * Datos de productos reales.
 * Estos productos se reemplazarán cuando se conecte con el backend.
 */

import { Product } from '@/components/shop/ProductCard';

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  stock: number;
  imageUrl?: string;
}

export interface ProductDetail extends Product {
  description: string;
  brand?: string;
  variants: ProductVariant[];
  images: string[];
}

const POLO_IMAGES = [
  '/imagenes/ropa/polo_sin_mangas/polo_ojosdearnold.png',
  '/imagenes/ropa/polo_sin_mangas/suelo_arnold_polo.png',
  '/imagenes/ropa/polo_sin_mangas/aatras_suelo_arnold_polo.png',
  '/imagenes/ropa/polo_sin_mangas/atras_sin_mangas.png',
];

/**
 * Productos reales (por ahora solo el polo Arnold)
 */
export const mockProducts: ProductDetail[] = [
  {
    id: 'polo-sin-mangas-arnold-001',
    name: 'Polo sin mangas inspirado en Arnold Schwarzenegger',
    price: 60,
    imageUrl: POLO_IMAGES[0],
    category: 'Polos',
    brand: 'OnExotic',
    isNew: true,
    isBestSeller: true,
    description: 'Polo sin mangas estilo bodybuilding, inspirado en el look icónico de Arnold Schwarzenegger. Corte deportivo, ideal para gym y streetwear. Calidad premium.',
    images: [...POLO_IMAGES],
    variants: [
      { id: 'polo-arnold-001-s', size: 'S', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: POLO_IMAGES[0] },
      { id: 'polo-arnold-001-m', size: 'M', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: POLO_IMAGES[0] },
      { id: 'polo-arnold-001-l', size: 'L', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: POLO_IMAGES[0] },
      { id: 'polo-arnold-001-xl', size: 'XL', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: POLO_IMAGES[0] },
    ],
  },
];

/**
 * Obtener todos los productos
 */
export const getAllProducts = (): Product[] => {
  return mockProducts.map(({ variants, images, description, brand, ...product }) => product);
};

/**
 * Obtener producto por ID
 */
export const getProductById = (id: string): ProductDetail | undefined => {
  return mockProducts.find((p) => p.id === id);
};

/**
 * Obtener productos nuevos
 */
export const getNewProducts = (limit: number = 4): Product[] => {
  return getAllProducts()
    .filter((p) => p.isNew)
    .slice(0, limit);
};

/**
 * Obtener productos más vendidos
 */
export const getBestSellers = (limit: number = 4): Product[] => {
  return getAllProducts()
    .filter((p) => p.isBestSeller)
    .slice(0, limit);
};

/**
 * Buscar productos
 */
export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return getAllProducts().filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.category?.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Filtrar productos por categoría
 */
export const filterProductsByCategory = (category: string): Product[] => {
  if (category === 'Todas' || !category) {
    return getAllProducts();
  }
  return getAllProducts().filter((p) => p.category === category);
};

