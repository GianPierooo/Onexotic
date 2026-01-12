/**
 * Modal Component - OnExotic
 * 
 * Modal reutilizable con overlay oscuro.
 * Se cierra con X, click fuera o ESC.
 */

import React, { useEffect } from 'react';

export interface ModalProps {
  /**
   * Controla si el modal está abierto
   */
  isOpen: boolean;
  
  /**
   * Función para cerrar el modal
   */
  onClose: () => void;
  
  /**
   * Título del modal
   */
  title?: string;
  
  /**
   * Contenido del modal
   */
  children: React.ReactNode;
  
  /**
   * Tamaño del modal
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /**
   * Muestra el botón de cerrar
   * @default true
   */
  showCloseButton?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
}) => {
  // Cerrar con ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevenir scroll del body cuando el modal está abierto
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Tamaños del modal
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose} // Cerrar al hacer click fuera
    >
      {/* Overlay oscuro */}
      <div
        className="absolute inset-0 bg-black bg-opacity-75 transition-opacity"
        aria-hidden="true"
      />

      {/* Contenedor del modal */}
      <div
        className={`
          relative
          bg-bg-card
          border border-border-primary
          rounded-onx-lg
          shadow-onx-xl
          w-full ${sizeClasses[size]}
          max-h-[90vh] overflow-y-auto
          transform transition-all duration-300
          ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
        `}
        onClick={(e) => e.stopPropagation()} // Prevenir cierre al hacer click dentro
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-border-secondary">
            {title && (
              <h2 className="font-heading text-2xl text-text-primary">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="
                  text-text-muted
                  hover:text-text-primary
                  transition-colors duration-200
                  focus:outline-none focus:ring-2 focus:ring-accent-neon focus:ring-offset-2 focus:ring-offset-bg-card
                  rounded-onx-md p-1
                "
                aria-label="Cerrar modal"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;

