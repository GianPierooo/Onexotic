/**
 * FilterColores Component - OnExotic
 * 
 * Selector de colores para productos.
 * Muestra swatches de colores disponibles.
 */

import React from 'react';

export interface Color {
  /**
   * Nombre del color
   */
  name: string;
  
  /**
   * Código hexadecimal del color
   */
  hex: string;
  
  /**
   * Stock disponible para este color
   */
  stock: number;
  
  /**
   * Si el color está seleccionado
   */
  selected?: boolean;
}

export interface FilterColoresProps {
  /**
   * Lista de colores disponibles
   */
  colores: Color[];
  
  /**
   * Callback cuando se selecciona un color
   */
  onSelectColor?: (colorName: string) => void;
  
  /**
   * Color actualmente seleccionado
   */
  selectedColor?: string;
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const FilterColores: React.FC<FilterColoresProps> = ({
  colores,
  onSelectColor,
  selectedColor,
  className = '',
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-text-secondary mb-3">
        Color
      </label>
      
      <div className="flex flex-wrap gap-3">
        {colores.map((color) => {
          const isSelected = selectedColor === color.name;
          const isOutOfStock = color.stock === 0;
          
          return (
            <button
              key={color.name}
              onClick={() => !isOutOfStock && onSelectColor?.(color.name)}
              disabled={isOutOfStock}
              className={`
                relative
                w-10 h-10
                rounded-full
                border-2
                transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-accent-neon focus:ring-offset-2 focus:ring-offset-bg-card
                ${
                  isSelected
                    ? 'border-accent-neon ring-2 ring-accent-neon ring-offset-2 ring-offset-bg-card scale-110'
                    : isOutOfStock
                    ? 'border-border-primary opacity-30 cursor-not-allowed'
                    : 'border-border-primary hover:border-accent-metallic hover:scale-105'
                }
              `}
              style={{ backgroundColor: color.hex }}
              aria-label={`Color ${color.name}${isOutOfStock ? ' - Agotado' : ''}`}
              title={color.name}
            >
              {/* Indicador de selección */}
              {isSelected && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white drop-shadow-lg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
              
              {/* Indicador de agotado */}
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-status-error transform rotate-45" />
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Nombre del color seleccionado */}
      {selectedColor && (
        <div className="mt-3">
          <p className="text-sm text-text-secondary">
            Color: <span className="text-text-primary font-medium">{selectedColor}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default FilterColores;

