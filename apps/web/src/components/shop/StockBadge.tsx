/**
 * StockBadge Component - OnExotic
 * 
 * Badge que muestra el stock disponible de un producto/variante.
 * Cambia de color según la disponibilidad.
 */

import React from 'react';
import Badge from '../ui/Badge';

export interface StockBadgeProps {
  /**
   * Cantidad de stock disponible
   */
  stock: number;
  
  /**
   * Umbral para considerar stock bajo (default: 5)
   */
  lowStockThreshold?: number;
  
  /**
   * Mostrar número exacto o solo estado
   * @default true
   */
  showNumber?: boolean;
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const StockBadge: React.FC<StockBadgeProps> = ({
  stock,
  lowStockThreshold = 5,
  showNumber = true,
  className = '',
}) => {
  // Determinar variante según stock
  const getVariant = (): 'success' | 'warning' | 'error' => {
    if (stock === 0) return 'error';
    if (stock <= lowStockThreshold) return 'warning';
    return 'success';
  };

  // Texto a mostrar
  const getText = (): string => {
    if (stock === 0) return 'Agotado';
    if (showNumber) {
      return stock <= lowStockThreshold
        ? `Últimas ${stock} unidades`
        : `${stock} disponibles`;
    }
    return stock <= lowStockThreshold ? 'Stock bajo' : 'Disponible';
  };

  return (
    <Badge variant={getVariant()} size="md" className={className}>
      {getText()}
    </Badge>
  );
};

export default StockBadge;

