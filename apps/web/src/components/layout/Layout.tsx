/**
 * Layout Component - OnExotic
 * 
 * Layout principal que envuelve todas las páginas.
 * Incluye Header y Footer.
 */

'use client';

import React from 'react';
import Header from './Header';
import Footer from './Footer';

export interface LayoutProps {
  /**
   * Contenido de la página
   */
  children: React.ReactNode;
  
  /**
   * Ruta actual (para destacar el item activo del menú)
   */
  currentPath?: string;
  
  /**
   * Si el usuario está autenticado
   */
  isAuthenticated?: boolean;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  currentPath = '',
  isAuthenticated = false,
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header
        currentPath={currentPath}
        isAuthenticated={isAuthenticated}
      />

      {/* Contenido principal */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;

