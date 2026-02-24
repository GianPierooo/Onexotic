/**
 * Home Page - OnExotic
 * 
 * Página principal de la tienda OnExotic.
 * Inspirada en Psylo Fashion y Dark Cottage.
 * 
 * Secciones:
 * - Hero Section (pantalla casi completa)
 * - New Drop / New In
 * - Best Sellers
 * - Collections
 * - Inside the OnExotic World
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import SectionTitle from '@/components/ui/SectionTitle';
import HeroCarousel from '@/components/ui/HeroCarousel';
import ProductGrid from '@/components/shop/ProductGrid';
import Card from '@/components/ui/Card';
import SkullIcon from '@/components/ui/SkullIcon';
import { getNewProducts, getBestSellers } from '@/data/mockProducts';

export default function HomePage() {
  // Obtener productos nuevos y más vendidos
  const newProducts = getNewProducts(4);
  const bestSellers = getBestSellers(4);
  return (
    <Layout currentPath="/">
      {/* Hero Section con carrusel de imágenes */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Carrusel de fondo: imágenes en rotación (orden aleatorio) */}
        <HeroCarousel
          images={[
            '/imagenes/ropa/polo_sin_mangas/polo_ojosdearnold.png',
            '/imagenes/ropa/polo_sin_mangas/suelo_arnold_polo.png',
            '/imagenes/ropa/polo_sin_mangas/aatras_suelo_arnold_polo.png',
            '/imagenes/ropa/polo_sin_mangas/atras_sin_mangas.png',
            '/imagenes/Logo-Onexotic_negroconblanco3.png',
            '/imagenes/Logo-Onexotic_blanco2.png',
          ]}
          interval={4500}
          randomize
          imageOpacity={0.45}
        />
        {/* Overlay oscuro para legibilidad del texto */}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-b from-black/80 via-black/70 to-black/85"
          aria-hidden
        />
        
        {/* Contenido del Hero */}
        <div className="relative z-10 container-onxotic text-center">
          {/* Título principal */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-text-primary mb-8 max-w-4xl mx-auto">
            Streetwear oscuro. Estilo premium.
          </h1>
          
          {/* Descripción */}
          <p className="text-text-muted mb-12 max-w-2xl mx-auto text-lg md:text-xl">
            Ropa réplica y urbana para el hombre moderno que busca estilo y calidad.
          </p>
          
          {/* CTA Button */}
          <Link href="/productos">
            <Button variant="primary" size="lg">
              Comprar en OnExotic
            </Button>
          </Link>
        </div>
      </section>

      {/* Sección: Nuevo Lanzamiento */}
      <section className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          <div className="flex items-center justify-between mb-12">
            <SectionTitle variant="h2" showLine>
              Nuevo Lanzamiento
            </SectionTitle>
            <Link href="/productos?filter=new">
              <Button variant="ghost" size="sm">
                Ver todos →
              </Button>
            </Link>
          </div>
          
          {/* Grid de productos nuevos */}
          {newProducts.length > 0 ? (
            <>
              <ProductGrid
                products={newProducts}
                columns={5}
                showAddToCart={false}
              />
              <div className="text-center mt-8">
                <Link href="/productos?filter=new">
                  <Button variant="outline">
                    Ver todos los nuevos →
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-text-secondary mb-4">
                No hay productos nuevos disponibles
              </p>
              <Link href="/productos">
                <Button variant="outline">
                  Ver Productos
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Sección: Más Vendidos */}
      <section className="section-onxotic bg-bg-secondary">
        <div className="container-onxotic">
          <SectionTitle variant="h2" showLine className="mb-12">
            Más Vendidos
          </SectionTitle>
          
          {/* Grid de productos más vendidos */}
          {bestSellers.length > 0 ? (
            <ProductGrid
              products={bestSellers}
              columns={5}
              showAddToCart={false}
            />
          ) : (
            <div className="text-center py-12">
              <p className="text-text-secondary mb-4">
                No hay productos más vendidos disponibles
              </p>
              <Link href="/productos">
                <Button variant="outline">
                  Ver Productos
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Sección: Colecciones */}
      <section className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          <SectionTitle variant="h2" showLine className="mb-12">
            Colecciones
          </SectionTitle>
          
          {/* Las colecciones se cargarán desde el backend */}
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">
              Las colecciones aparecerán aquí cuando se conecte con el backend
            </p>
            <Link href="/productos">
              <Button variant="outline">
                Ver Productos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sección: Dentro del Mundo OnExotic */}
      <section className="section-onxotic bg-bg-secondary">
        <div className="container-onxotic">
          <div className="flex items-center gap-4 mb-12">
            <SkullIcon size="large" color="green" />
            <SectionTitle variant="h2" showLine={false}>
              Dentro del Mundo OnExotic
            </SectionTitle>
          </div>
          
          {/* Los posts del blog se cargarán desde el backend */}
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">
              Contenido del blog aparecerá aquí cuando se conecte con el backend
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

