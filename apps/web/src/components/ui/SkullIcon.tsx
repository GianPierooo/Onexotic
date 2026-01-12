/**
 * SkullIcon Component - OnExotic
 * 
 * Icono de calavera/escudo minimal, estilo emblema.
 * Usado como sello de marca en footer, badges, etc.
 */

import React from 'react';

export interface SkullIconProps {
  /**
   * Tamaño del icono
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  
  /**
   * Color del icono
   * @default 'white'
   */
  color?: 'white' | 'green' | 'metallic';
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const SkullIcon: React.FC<SkullIconProps> = ({
  size = 'medium',
  color = 'white',
  className = '',
}) => {
  // Tamaños
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  // Colores
  const colorClasses = {
    white: 'text-text-primary',
    green: 'text-accent-neon',
    metallic: 'text-accent-metallic',
  };

  const combinedClasses = `
    ${sizeClasses[size]}
    ${colorClasses[color]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <svg
      className={combinedClasses}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Escudo/Calavera minimal - diseño simple y elegante */}
      <path
        d="M12 2L4 6V12C4 17.55 7.5 22.5 12 23C16.5 22.5 20 17.55 20 12V6L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ojos de calavera */}
      <circle cx="9" cy="11" r="1.5" fill="currentColor" />
      <circle cx="15" cy="11" r="1.5" fill="currentColor" />
      {/* Sonrisa de calavera */}
      <path
        d="M9 15C9 15 10.5 17 12 17C13.5 17 15 15 15 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default SkullIcon;

