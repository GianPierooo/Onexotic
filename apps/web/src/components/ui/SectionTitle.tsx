/**
 * SectionTitle Component - OnExotic
 * 
 * Título de sección con estilo gótico/moderno.
 * Opción de icono/calavera a la izquierda y línea decorativa.
 */

import React from 'react';

export interface SectionTitleProps {
  /**
   * Texto del título
   */
  children: React.ReactNode;
  
  /**
   * Variante del tamaño
   * @default 'h2'
   */
  variant?: 'h1' | 'h2' | 'h3';
  
  /**
   * Icono a la izquierda (opcional, puede ser SkullIcon)
   */
  icon?: React.ReactNode;
  
  /**
   * Muestra línea decorativa debajo
   * @default false
   */
  showLine?: boolean;
  
  /**
   * Alineación del texto
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right';
  
  /**
   * Clases adicionales
   */
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  variant = 'h2',
  icon,
  showLine = false,
  align = 'left',
  className = '',
}) => {
  // Clases base
  const baseClasses = 'font-heading text-text-primary';

  // Clases por variante (tamaño)
  const variantClasses = {
    h1: 'text-4xl md:text-5xl lg:text-6xl',
    h2: 'text-3xl md:text-4xl lg:text-5xl',
    h3: 'text-2xl md:text-3xl lg:text-4xl',
  };

  // Clases por alineación
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  // Componente HTML según variante
  const Tag = variant;

  const combinedClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${alignClasses[align]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className={`${alignClasses[align]}`}>
      <Tag className={combinedClasses}>
        <div className="flex items-center gap-4">
          {icon && (
            <span className="flex-shrink-0">
              {icon}
            </span>
          )}
          <span>{children}</span>
        </div>
      </Tag>
      
      {showLine && (
        <div
          className={`
            mt-4 h-0.5
            bg-gradient-to-r
            ${align === 'center' ? 'from-transparent via-accent-neon to-transparent' : ''}
            ${align === 'left' ? 'from-accent-neon to-transparent' : ''}
            ${align === 'right' ? 'from-transparent to-accent-neon' : ''}
            max-w-xs
          `}
        />
      )}
    </div>
  );
};

export default SectionTitle;

