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

/**
 * Productos reales
 */
export const mockProducts: ProductDetail[] = [
  {
    id: 'rompefrio-001',
    name: 'Casaca Rompefrío Acolchada con Capucha',
    price: 110,
    imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/casacas.jpg',
    category: 'Jackets',
    brand: 'OnExotic',
    isNew: true,
    isBestSeller: true,
    description: 'Casaca rompefrío acolchada premium con capucha ajustable. Diseño moderno y funcional, perfecta para el invierno. Material de alta calidad con relleno acolchado que te mantiene abrigado sin sacrificar el estilo. Ideal para el streetwear urbano con protección contra el frío.',
    images: [
      '/imagenes/ropa/casacas rompefrío acolchadas con capucha/casacas.jpg',
      '/imagenes/ropa/casacas rompefrío acolchadas con capucha/casacas1.jpg',
      '/imagenes/ropa/casacas rompefrío acolchadas con capucha/casacas2.jpg',
      '/imagenes/ropa/casacas rompefrío acolchadas con capucha/interno casaca.jpg',
    ],
    variants: [
      // Variante Negro
      { id: 'rompefrio-001-1', size: 'S', color: 'Negro', colorHex: '#000000', stock: 8, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { id: 'rompefrio-001-2', size: 'M', color: 'Negro', colorHex: '#000000', stock: 12, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { id: 'rompefrio-001-3', size: 'L', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { id: 'rompefrio-001-4', size: 'XL', color: 'Negro', colorHex: '#000000', stock: 6, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      // Variante Azul
      { id: 'rompefrio-001-5', size: 'S', color: 'Azul', colorHex: '#1e3a8a', stock: 5, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/azul.jpg' },
      { id: 'rompefrio-001-6', size: 'M', color: 'Azul', colorHex: '#1e3a8a', stock: 8, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/azul.jpg' },
      { id: 'rompefrio-001-7', size: 'L', color: 'Azul', colorHex: '#1e3a8a', stock: 7, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/azul.jpg' },
      { id: 'rompefrio-001-8', size: 'XL', color: 'Azul', colorHex: '#1e3a8a', stock: 4, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/azul.jpg' },
      // Variante Blanca
      { id: 'rompefrio-001-9', size: 'S', color: 'Blanca', colorHex: '#ffffff', stock: 6, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/blanca.jpg' },
      { id: 'rompefrio-001-10', size: 'M', color: 'Blanca', colorHex: '#ffffff', stock: 9, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/blanca.jpg' },
      { id: 'rompefrio-001-11', size: 'L', color: 'Blanca', colorHex: '#ffffff', stock: 8, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/blanca.jpg' },
      { id: 'rompefrio-001-12', size: 'XL', color: 'Blanca', colorHex: '#ffffff', stock: 5, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/blanca.jpg' },
      // Variante Verde
      { id: 'rompefrio-001-13', size: 'S', color: 'Verde', colorHex: '#166534', stock: 4, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/verde.jpg' },
      { id: 'rompefrio-001-14', size: 'M', color: 'Verde', colorHex: '#166534', stock: 7, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/verde.jpg' },
      { id: 'rompefrio-001-15', size: 'L', color: 'Verde', colorHex: '#166534', stock: 6, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/verde.jpg' },
      { id: 'rompefrio-001-16', size: 'XL', color: 'Verde', colorHex: '#166534', stock: 3, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/verde.jpg' },
      // Variante Celeste
      { id: 'rompefrio-001-17', size: 'S', color: 'Celeste', colorHex: '#0ea5e9', stock: 5, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/celeste.jpg' },
      { id: 'rompefrio-001-18', size: 'M', color: 'Celeste', colorHex: '#0ea5e9', stock: 8, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/celeste.jpg' },
      { id: 'rompefrio-001-19', size: 'L', color: 'Celeste', colorHex: '#0ea5e9', stock: 7, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/celeste.jpg' },
      { id: 'rompefrio-001-20', size: 'XL', color: 'Celeste', colorHex: '#0ea5e9', stock: 4, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/celeste.jpg' },
      // Variante Miel
      { id: 'rompefrio-001-21', size: 'S', color: 'Miel', colorHex: '#d97706', stock: 3, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/miel.jpg' },
      { id: 'rompefrio-001-22', size: 'M', color: 'Miel', colorHex: '#d97706', stock: 6, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/miel.jpg' },
      { id: 'rompefrio-001-23', size: 'L', color: 'Miel', colorHex: '#d97706', stock: 5, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/miel.jpg' },
      { id: 'rompefrio-001-24', size: 'XL', color: 'Miel', colorHex: '#d97706', stock: 2, imageUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/miel.jpg' },
    ],
  },
  {
    id: 'buzo-casaca-nike-001',
    name: 'Buzo Casaca Nike',
    price: 99,
    imageUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG',
    category: 'Hoodies',
    brand: 'Nike',
    isNew: true,
    isBestSeller: true,
    description: 'Buzo casaca Nike de alta calidad con diseño moderno y urbano. Perfecto para el estilo streetwear. Material premium con ajuste cómodo y estilo premium.',
    images: [
      '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG',
    ],
    variants: [
      { id: 'buzo-casaca-nike-001-1', size: 'S', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG' },
      { id: 'buzo-casaca-nike-001-2', size: 'M', color: 'Negro', colorHex: '#000000', stock: 15, imageUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG' },
      { id: 'buzo-casaca-nike-001-3', size: 'L', color: 'Negro', colorHex: '#000000', stock: 12, imageUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG' },
      { id: 'buzo-casaca-nike-001-4', size: 'XL', color: 'Negro', colorHex: '#000000', stock: 8, imageUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.DNG' },
    ],
  },
  {
    id: 'buzo-baggy-nike-001',
    name: 'Buzo Baggy Nike',
    price: 80,
    imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG',
    category: 'Hoodies',
    brand: 'Nike',
    isNew: true,
    isBestSeller: true,
    description: 'Buzo baggy Nike con corte holgado y estilo urbano. Diseño moderno y cómodo, perfecto para el streetwear. Material de alta calidad con ajuste relajado.',
    images: [
      '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG',
      '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.DNG',
      '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.DNG',
      '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.DNG',
    ],
    variants: [
      { id: 'buzo-baggy-nike-001-1', size: 'S', color: 'Negro', colorHex: '#000000', stock: 8, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-2', size: 'M', color: 'Negro', colorHex: '#000000', stock: 12, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-3', size: 'L', color: 'Negro', colorHex: '#000000', stock: 10, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-4', size: 'XL', color: 'Negro', colorHex: '#000000', stock: 6, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-5', size: 'S', color: 'Negro y Plomo', colorHex: '#2a2a2a', stock: 5, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-6', size: 'M', color: 'Negro y Plomo', colorHex: '#2a2a2a', stock: 8, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-7', size: 'L', color: 'Negro y Plomo', colorHex: '#2a2a2a', stock: 7, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-8', size: 'XL', color: 'Negro y Plomo', colorHex: '#2a2a2a', stock: 4, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-9', size: 'S', color: 'Plomo', colorHex: '#6b7280', stock: 6, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-10', size: 'M', color: 'Plomo', colorHex: '#6b7280', stock: 9, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-11', size: 'L', color: 'Plomo', colorHex: '#6b7280', stock: 8, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-12', size: 'XL', color: 'Plomo', colorHex: '#6b7280', stock: 5, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.DNG' },
      { id: 'buzo-baggy-nike-001-13', size: 'S', color: 'Plomo y Negro', colorHex: '#4b5563', stock: 4, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-14', size: 'M', color: 'Plomo y Negro', colorHex: '#4b5563', stock: 7, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-15', size: 'L', color: 'Plomo y Negro', colorHex: '#4b5563', stock: 6, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.DNG' },
      { id: 'buzo-baggy-nike-001-16', size: 'XL', color: 'Plomo y Negro', colorHex: '#4b5563', stock: 3, imageUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.DNG' },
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

