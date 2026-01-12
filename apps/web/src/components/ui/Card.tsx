/**
 * Card Component - OnExotic
 * 
 * Card reutilizable con variantes y secciones opcionales (header, body, footer).
 * Fondo oscuro con bordes sutiles, estilo premium.
 */

import React from 'react';

export interface CardProps {
  /**
   * Contenido principal del card
   */
  children: React.ReactNode;
  
  /**
   * Contenido del header (opcional)
   */
  header?: React.ReactNode;
  
  /**
   * Contenido del footer (opcional)
   */
  footer?: React.ReactNode;
  
  /**
   * Variante del card
   * @default 'default'
   */
  variant?: 'default' | 'hover' | 'bordered';
  
  /**
   * Clases adicionales
   */
  className?: string;
  
  /**
   * Click handler (opcional)
   */
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  header,
  footer,
  variant = 'default',
  className = '',
  onClick,
}) => {
  // Clases base
  const baseClasses = `
    bg-bg-card
    rounded-onx-lg
    overflow-hidden
    transition-all duration-300
  `;

  // Clases por variante
  const variantClasses = {
    default: 'border border-border-primary',
    hover: `
      border border-border-primary
      hover:border-accent-neon
      hover:shadow-onx-neon
      cursor-pointer
      ${onClick ? 'hover:transform hover:-translate-y-1' : ''}
    `,
    bordered: 'border-2 border-border-metallic',
  };

  // Clases cuando es clickeable
  const clickableClasses = onClick ? 'cursor-pointer' : '';

  const combinedClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${clickableClasses}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div
      className={combinedClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Header */}
      {header && (
        <div className="px-6 py-4 border-b border-border-secondary">
          {header}
        </div>
      )}

      {/* Body */}
      <div className="px-6 py-4">
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className="px-6 py-4 border-t border-border-secondary bg-bg-secondary">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;

