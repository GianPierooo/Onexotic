/**
 * Button Component - OnExotic
 * 
 * Botón reutilizable con múltiples variantes y estados.
 * Diseñado para el estilo dark/gótico premium de OnExotic.
 * 
 * Variantes:
 * - primary: Verde neón sobre negro (CTAs principales)
 * - secondary: Metálico sobre negro (acciones secundarias)
 * - outline: Borde verde neón, fondo transparente
 * - ghost: Sin borde, solo texto
 */

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Variante del botón
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  
  /**
   * Tamaño del botón
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Muestra un spinner de carga
   * @default false
   */
  loading?: boolean;
  
  /**
   * Contenido del botón
   */
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}) => {
  // Clases base comunes a todos los botones
  const baseClasses = `
    font-body font-medium
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary
    disabled:opacity-50 disabled:cursor-not-allowed
    relative
  `;

  // Clases por variante
  const variantClasses = {
    primary: `
      bg-accent-neon text-bg-primary
      hover:bg-accent-neon-dark
      focus:ring-accent-neon
      active:scale-95
    `,
    secondary: `
      bg-accent-metallic text-bg-primary
      hover:bg-accent-metallic-dark
      focus:ring-accent-metallic
      active:scale-95
    `,
    outline: `
      border-2 border-accent-neon text-accent-neon
      bg-transparent
      hover:bg-accent-neon hover:text-bg-primary
      focus:ring-accent-neon
      active:scale-95
    `,
    ghost: `
      text-text-primary
      hover:text-accent-neon
      hover:bg-bg-hover
      focus:ring-accent-neon
      active:scale-95
    `,
  };

  // Clases por tamaño
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm rounded-onx-md',
    md: 'px-6 py-2.5 text-base rounded-onx-md',
    lg: 'px-8 py-3.5 text-lg rounded-onx-lg',
  };

  // Combinar todas las clases
  const combinedClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <button
      className={combinedClasses}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}
      <span className={loading ? 'invisible' : ''}>
        {children}
      </span>
    </button>
  );
};

export default Button;

