/**
 * FilterTallas Component - OnExotic
 * 
 * Selector de tallas para productos.
 * Muestra botones de tallas disponibles y deshabilita las que no tienen stock.
 */

import React from 'react';
import Badge from '../ui/Badge';

export interface Talla {
  /**
   * Código de la talla (S, M, L, XL, etc.)
   */
  code: string;
  
  /**
   * Stock disponible
   */
  stock: number;
  
  /**
   * Si la talla está seleccionada
   */
  selected?: boolean;
}

export interface FilterTallasProps {
  /**
   * Lista de tallas disponibles
   */
  tallas: Talla[];
  
  /**
   * Callback cuando se selecciona una talla
   */
  onSelectTalla?: (tallaCode: string) => void;
  
  /**
   * Talla actualmente seleccionada
   */
  selectedTalla?: string;
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const FilterTallas: React.FC<FilterTallasProps> = ({
  tallas,
  onSelectTalla,
  selectedTalla,
  className = '',
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-text-secondary mb-3">
        Talla
      </label>
      
      <div className="flex flex-wrap gap-2">
        {tallas.map((talla) => {
          const isSelected = selectedTalla === talla.code;
          const isOutOfStock = talla.stock === 0;
          
          return (
            <button
              key={talla.code}
              onClick={() => !isOutOfStock && onSelectTalla?.(talla.code)}
              disabled={isOutOfStock}
              className={`
                relative
                px-4 py-2
                border-2 rounded-onx-md
                font-body font-medium text-sm
                transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-accent-neon focus:ring-offset-2 focus:ring-offset-bg-card
                ${
                  isSelected
                    ? 'border-accent-neon bg-accent-neon bg-opacity-20 text-accent-neon'
                    : isOutOfStock
                    ? 'border-border-primary text-text-muted opacity-50 cursor-not-allowed'
                    : 'border-border-primary text-text-secondary hover:border-accent-neon hover:text-accent-neon'
                }
              `}
              aria-label={`Talla ${talla.code}${isOutOfStock ? ' - Agotado' : ''}`}
            >
              {talla.code}
              
              {/* Indicador de stock bajo */}
              {talla.stock > 0 && talla.stock < 5 && !isSelected && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-status-warning rounded-full" />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Información de stock de la talla seleccionada */}
      {selectedTalla && (
        <div className="mt-3">
          {(() => {
            const selectedTallaData = tallas.find((t) => t.code === selectedTalla);
            if (!selectedTallaData) return null;
            
            return (
              <p className="text-xs text-text-muted">
                Stock disponible: {selectedTallaData.stock} unidades
              </p>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default FilterTallas;

