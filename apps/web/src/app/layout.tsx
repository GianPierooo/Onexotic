/**
 * Root Layout - OnExotic
 * 
 * Layout raíz de Next.js App Router.
 * Incluye metadatos, fuentes de Google Fonts y estilos globales.
 * 
 * Nota: El Layout con Header y Footer se aplica en cada página individual
 * para tener control sobre el currentPath y otros props.
 */

import type { Metadata } from 'next';
import '../styles/globals.css';
import CartProviderWrapper from '@/components/providers/CartProviderWrapper';

export const metadata: Metadata = {
  title: 'OnExotic - Streetwear Oscuro Premium',
  description: 'Ropa réplica y urbana para el hombre moderno. Streetwear oscuro con estilo premium.',
  keywords: ['streetwear', 'ropa urbana', 'moda masculina', 'ropa réplica', 'onExotic'],
  icons: {
    icon: '/imagenes/favicon.png',
    shortcut: '/imagenes/favicon.png',
    apple: '/imagenes/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/imagenes/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/imagenes/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/imagenes/favicon.png" />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <CartProviderWrapper>
          {children}
        </CartProviderWrapper>
      </body>
    </html>
  );
}

