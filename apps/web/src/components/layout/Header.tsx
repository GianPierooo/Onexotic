/**
 * Header Component - OnExotic
 * 
 * Header principal con:
 * - Logo OnExotic (izquierda)
 * - Menú de navegación (centro o derecha)
 * - Iconos de usuario y carrito (derecha)
 * 
 * Responsive: menú hamburguesa en móvil
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from './Navbar';
import { useCartContext } from '@/context/CartContext';

export interface HeaderProps {
  /**
   * Ruta actual (para destacar el item activo del menú)
   */
  currentPath?: string;
  
  /**
   * Si el usuario está autenticado
   */
  isAuthenticated?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  currentPath = '',
  isAuthenticated = false,
}) => {
  const { itemCount } = useCartContext();
  // Items del menú de navegación
  const menuItems = [
    { label: 'Tienda', href: '/productos' },
    { label: 'Colecciones', href: '/collections' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contacto', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-bg-primary border-b border-border-primary backdrop-blur-sm bg-opacity-95">
      <div className="container-onxotic">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo OnExotic (izquierda) */}
          <Link
            href="/"
            className="flex items-center space-x-3 group"
            aria-label="OnExotic Home"
          >
            {/* Logo principal - logo03_200x100.png (formato horizontal, ideal para header) */}
            <div className="relative w-40 md:w-48 h-10 md:h-12">
              <Image
                src="/imagenes/logo03_200x100.png"
                alt="OnExotic - Streetwear Oscuro Premium"
                fill
                className="object-contain object-left transition-opacity duration-300 group-hover:opacity-80"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
          </Link>

          {/* Menú de navegación (centro - desktop) */}
          <div className="hidden md:flex flex-1 justify-center">
            <Navbar items={menuItems} currentPath={currentPath} />
          </div>

          {/* Iconos de acción (derecha) */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Menú móvil (se muestra junto con los iconos en móvil) */}
            <div className="md:hidden">
              <Navbar items={menuItems} currentPath={currentPath} />
            </div>

            {/* Icono de usuario */}
            <Link
              href={isAuthenticated ? '/perfil' : '/login'}
              className="
                relative
                text-text-secondary
                hover:text-accent-neon
                transition-colors duration-300
                focus:outline-none focus:ring-2 focus:ring-accent-neon focus:ring-offset-2 focus:ring-offset-bg-primary rounded-onx-md p-2
              "
              aria-label={isAuthenticated ? 'Mi perfil' : 'Iniciar sesión'}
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </Link>

            {/* Icono de carrito con contador */}
            <Link
              href="/carrito"
              className="
                relative
                text-text-secondary
                hover:text-accent-neon
                transition-colors duration-300
                focus:outline-none focus:ring-2 focus:ring-accent-neon focus:ring-offset-2 focus:ring-offset-bg-primary rounded-onx-md p-2
              "
              aria-label="Carrito de compras"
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
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              
              {/* Contador de items en el carrito */}
              {itemCount > 0 && (
                <span
                  className="
                    absolute -top-1 -right-1
                    flex items-center justify-center
                    w-5 h-5
                    bg-accent-neon text-bg-primary
                    text-xs font-bold
                    rounded-full
                  "
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

