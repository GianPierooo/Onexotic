/**
 * ProductGrid Component - OnExotic
 * 
 * Grid responsive para mostrar múltiples productos.
 * Adapta el número de columnas según el tamaño de pantalla.
 */

import React from 'react';
import ProductCard, { Product } from './ProductCard';

export interface ProductGridProps {
  /**
   * Lista de productos a mostrar
   */
  products: Product[];
  
  /**
   * Número de columnas en desktop
   * @default 4
   */
  columns?: 2 | 3 | 4 | 5 | 6;
  
  /**
   * Mostrar botón "Agregar al Carrito" en las cards
   * @default false
   */
  showAddToCart?: boolean;
  
  /**
   * Callback cuando se hace click en "Agregar al Carrito"
   */
  onAddToCart?: (productId: string) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  columns = 4,
  showAddToCart = false,
  onAddToCart,
}) => {
  // Clases de grid según número de columnas - Usa todo el ancho disponible
  const gridClasses = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5',
    5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6',
    6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6',
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-muted">No hay productos disponibles</p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridClasses[columns]} gap-6 md:gap-8`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showAddToCart={showAddToCart}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;

