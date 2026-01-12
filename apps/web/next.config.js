/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  // Configuración para silenciar el warning de múltiples lockfiles
  // En Next.js 16, usar __dirname directamente es seguro
  outputFileTracingRoot: path.resolve(__dirname),
  
  // Configuración de imágenes (actualizado para Next.js 16)
  images: {
    // Usar remotePatterns en lugar de domains (deprecado)
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '',
        pathname: '/**',
      },
    ],
    // Permitir imágenes locales sin optimización en desarrollo
    unoptimized: process.env.NODE_ENV === 'development',
  },
  
  // Configuración de TypeScript
  typescript: {
    // Permitir continuar en desarrollo aunque haya errores de TypeScript
    ignoreBuildErrors: false,
  },
  
  // Nota: La configuración de ESLint ahora se hace en .eslintrc.json
  // No se configura aquí en Next.js 16+
};

module.exports = nextConfig;

