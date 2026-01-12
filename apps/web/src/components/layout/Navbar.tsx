/**
 * Navbar Component - OnExotic
 * 
 * Barra de navegación con menú de links.
 * Responsive: menú hamburguesa en móvil.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export interface NavbarProps {
  /**
   * Items del menú
   */
  items: Array<{
    label: string;
    href: string;
  }>;
  
  /**
   * Ruta actual (para destacar el item activo)
   */
  currentPath?: string;
}

const Navbar: React.FC<NavbarProps> = ({ items, currentPath = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Menú Desktop */}
      <nav className="hidden md:flex items-center space-x-8">
        {items.map((item) => {
          const isActive = currentPath === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                font-body text-sm font-medium
                transition-colors duration-300
                relative
                ${
                  isActive
                    ? 'text-accent-neon'
                    : 'text-text-secondary hover:text-accent-neon'
                }
              `}
            >
              {item.label}
              {isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-neon" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Botón hamburguesa (móvil) */}
      <button
        className="md:hidden text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-neon rounded-onx-md p-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir menú"
        aria-expanded={isOpen}
      >
        {isOpen ? (
          // Icono X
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
        ) : (
          // Icono hamburguesa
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
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* Menú móvil (overlay) */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Overlay oscuro */}
          <div
            className="absolute inset-0 bg-black bg-opacity-75"
            onClick={() => setIsOpen(false)}
          />

          {/* Menú móvil */}
          <div className="absolute right-0 top-0 h-full w-64 bg-bg-card border-l border-border-primary shadow-onx-xl">
            <div className="flex flex-col p-6">
              {/* Header del menú móvil */}
              <div className="flex items-center justify-between mb-8">
                <span className="font-heading text-xl text-accent-neon">
                  MENÚ
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-text-muted hover:text-text-primary transition-colors"
                  aria-label="Cerrar menú"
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
              </div>

              {/* Items del menú móvil */}
              <nav className="flex flex-col space-y-4">
                {items.map((item) => {
                  const isActive = currentPath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`
                        font-body text-lg font-medium
                        py-2 px-4 rounded-onx-md
                        transition-colors duration-300
                        ${
                          isActive
                            ? 'text-accent-neon bg-bg-hover'
                            : 'text-text-secondary hover:text-accent-neon hover:bg-bg-hover'
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

