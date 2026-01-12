/**
 * Input Component - OnExotic
 * 
 * Input reutilizable con estados (default, focus, error, disabled).
 * Diseñado para el estilo dark de OnExotic con bordes metálicos.
 */

'use client';

import React, { useId } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Label del input
   */
  label?: string;
  
  /**
   * Mensaje de error
   */
  error?: string;
  
  /**
   * Texto de ayuda
   */
  helperText?: string;
  
  /**
   * Icono a la izquierda (opcional)
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Icono a la derecha (opcional)
   */
  rightIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}) => {
  // Generar ID único estable usando useId (compatible con SSR)
  const generatedId = useId();
  const inputId = id || generatedId;

  // Clases base del input
  const inputBaseClasses = `
    w-full
    px-4 py-2.5
    bg-bg-card
    border border-border-primary
    text-text-primary
    placeholder:text-text-muted
    rounded-onx-md
    transition-all duration-300
    focus:outline-none focus:border-accent-neon focus:ring-2 focus:ring-accent-neon focus:ring-opacity-20
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  // Clases cuando hay error
  const errorClasses = error
    ? 'border-status-error focus:border-status-error focus:ring-status-error'
    : '';

  // Clases cuando hay iconos
  const withLeftIcon = leftIcon ? 'pl-10' : '';
  const withRightIcon = rightIcon ? 'pr-10' : '';

  const combinedInputClasses = `
    ${inputBaseClasses}
    ${errorClasses}
    ${withLeftIcon}
    ${withRightIcon}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-secondary mb-2"
        >
          {label}
        </label>
      )}

      {/* Contenedor del input con iconos */}
      <div className="relative">
        {/* Icono izquierdo */}
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {leftIcon}
          </div>
        )}

        {/* Input */}
        <input
          id={inputId}
          className={combinedInputClasses}
          {...props}
        />

        {/* Icono derecho */}
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
            {rightIcon}
          </div>
        )}
      </div>

      {/* Mensaje de error o ayuda */}
      {(error || helperText) && (
        <p
          className={`mt-2 text-sm ${
            error ? 'text-status-error' : 'text-text-muted'
          }`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;

