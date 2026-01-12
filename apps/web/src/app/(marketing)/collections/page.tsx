/**
 * Collections Page - OnExotic
 * 
 * Página de colecciones de productos.
 * Muestra diferentes colecciones temáticas.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function CollectionsPage() {
  // Colecciones mock - se cargarán desde el backend
  const collections = [
    {
      id: 'street',
      name: 'Street Collection',
      description: 'Ropa urbana y streetwear para el día a día',
      imageUrl: '/imagenes/ropa/casacas/street-collection.jpg',
      href: '/productos?collection=street',
    },
    {
      id: 'gothic',
      name: 'Gothic Collection',
      description: 'Estilo gótico oscuro y elegante',
      imageUrl: '/imagenes/ropa/casacas/gothic-collection.jpg',
      href: '/productos?collection=gothic',
    },
    {
      id: 'essentials',
      name: 'Essentials',
      description: 'Piezas básicas y esenciales para tu guardarropa',
      imageUrl: '/imagenes/ropa/casacas/essentials-collection.jpg',
      href: '/productos?collection=essentials',
    },
  ];

  return (
    <Layout currentPath="/collections">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          <SectionTitle variant="h1" className="mb-8 md:mb-12">
            Colecciones
          </SectionTitle>

          <p className="text-text-secondary text-center mb-12 max-w-3xl mx-auto text-lg">
            Explora nuestras colecciones temáticas cuidadosamente curadas. 
            Cada colección representa un estilo único dentro del universo OnExotic.
          </p>

          {/* Grid de colecciones */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {collections.map((collection) => (
              <Link key={collection.id} href={collection.href}>
                <Card variant="hover" className="h-full overflow-hidden group">
                  {/* Imagen de la colección */}
                  <div className="relative w-full aspect-[4/5] bg-bg-secondary overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-secondary to-bg-hover">
                      <span className="text-text-muted text-sm">Imagen de Colección</span>
                    </div>
                    
                    {/* Overlay en hover */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300" />
                  </div>

                  {/* Información de la colección */}
                  <div className="p-6">
                    <h3 className="font-heading text-2xl text-text-primary mb-2 group-hover:text-accent-neon transition-colors">
                      {collection.name}
                    </h3>
                    <p className="text-text-secondary text-sm mb-4">
                      {collection.description}
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Ver Colección →
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {/* Mensaje informativo */}
          <div className="mt-16 text-center">
            <Card variant="bordered" className="max-w-2xl mx-auto">
              <div className="p-8">
                <p className="text-text-secondary mb-4">
                  Las colecciones se cargarán dinámicamente desde el backend cuando esté conectado.
                </p>
                <Link href="/productos">
                  <Button variant="primary">
                    Ver Todos los Productos
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

