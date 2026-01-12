/**
 * ProductCard Component - OnExotic
 * 
 * Card para mostrar un producto en grids y listados.
 * Muestra imagen, nombre, precio y botón de acción.
 */

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
}

export interface ProductCardProps {
  /**
   * Datos del producto
   */
  product: Product;
  
  /**
   * Mostrar botón "Agregar al Carrito" en lugar de "Ver Detalle"
   * @default false
   */
  showAddToCart?: boolean;
  
  /**
   * Callback cuando se hace click en "Agregar al Carrito"
   */
  onAddToCart?: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showAddToCart = false,
  onAddToCart,
}) => {
  // Calcular precio con descuento si existe
  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  // Formatear precio
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="group relative">
      <Link href={`/productos/${product.id}`}>
        <div className="
          bg-bg-card
          border border-border-primary
          rounded-onx-lg
          overflow-hidden
          transition-all duration-300
          hover:border-accent-neon
          hover:shadow-onx-neon
          cursor-pointer
          h-full
          flex flex-col
        ">
          {/* Imagen del producto */}
          <div className="relative w-full aspect-square overflow-hidden bg-bg-secondary">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Placeholder si no hay imagen */}
                <div className="w-full h-full bg-gradient-to-br from-bg-secondary to-bg-hover flex items-center justify-center">
                  <span className="text-text-muted text-sm">Imagen</span>
                </div>
              </div>
            )}

            {/* Badges (Nuevo, Best Seller, Descuento) */}
            <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
              {product.isNew && (
                <Badge variant="success" size="sm">
                  Nuevo
                </Badge>
              )}
              {product.isBestSeller && (
                <Badge variant="warning" size="sm">
                  Más Vendido
                </Badge>
              )}
              {product.discount && (
                <Badge variant="error" size="sm">
                  -{product.discount}%
                </Badge>
              )}
            </div>

            {/* Overlay en hover */}
            <div className="
              absolute inset-0
              bg-black bg-opacity-0
              group-hover:bg-opacity-20
              transition-opacity duration-300
            " />
          </div>

          {/* Información del producto */}
          <div className="p-4 flex-1 flex flex-col">
            {/* Categoría */}
            {product.category && (
              <p className="text-text-muted text-xs mb-1 uppercase tracking-wide">
                {product.category}
              </p>
            )}

            {/* Nombre */}
            <h3 className="
              font-heading text-lg text-text-primary
              mb-2
              line-clamp-2
              group-hover:text-accent-neon
              transition-colors duration-300
            ">
              {product.name}
            </h3>

            {/* Precio */}
            <div className="mt-auto">
              <div className="flex items-baseline gap-2">
                <span className="font-body text-xl font-bold text-accent-neon">
                  {formatPrice(finalPrice)}
                </span>
                {product.discount && (
                  <span className="font-body text-sm text-text-muted line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
            </div>

            {/* Botón de acción */}
            <div className="mt-4">
              {showAddToCart ? (
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    onAddToCart?.(product.id);
                  }}
                >
                  Agregar al Carrito
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Ver Detalle
                </Button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

