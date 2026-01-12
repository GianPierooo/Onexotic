/**
 * Badge Component - OnExotic
 * 
 * Badge para mostrar estados, categorías o etiquetas.
 * Variantes de color según el tipo de información.
 */

import React from 'react';

export interface BadgeProps {
  /**
   * Contenido del badge
   */
  children: React.ReactNode;
  
  /**
   * Variante del badge
   * @default 'default'
   */
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info';
  
  /**
   * Tamaño del badge
   * @default 'md'
   */
  size?: 'sm' | 'md';
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  // Clases base
  const baseClasses = `
    inline-flex items-center justify-center
    font-medium
    rounded-full
    transition-colors duration-200
  `;

  // Clases por variante
  const variantClasses = {
    default: 'bg-bg-hover text-text-secondary border border-border-primary',
    success: 'bg-status-success bg-opacity-20 text-status-success border border-status-success',
    error: 'bg-status-error bg-opacity-20 text-status-error border border-status-error',
    warning: 'bg-status-warning bg-opacity-20 text-status-warning border border-status-warning',
    info: 'bg-status-info bg-opacity-20 text-status-info border border-status-info',
  };

  // Clases por tamaño
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  const combinedClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <span className={combinedClasses}>
      {children}
    </span>
  );
};

export default Badge;

