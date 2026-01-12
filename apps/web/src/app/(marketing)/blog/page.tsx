/**
 * Blog Page - OnExotic
 * 
 * Página del blog de OnExotic.
 * Muestra artículos sobre moda, estilo y la marca.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import SkullIcon from '@/components/ui/SkullIcon';
import { formatDateShort } from '@/utils/formatters';

export default function BlogPage() {
  // Posts mock - se cargarán desde el backend
  const blogPosts = [
    {
      id: '1',
      title: 'La Evolución del Streetwear Oscuro',
      excerpt: 'Exploramos cómo el streetwear oscuro se ha convertido en una tendencia dominante en la moda urbana moderna.',
      imageUrl: '/imagenes/ropa/casacas/blog-post-1.jpg',
      date: new Date('2025-01-15'),
      category: 'Moda',
      readTime: '5 min',
    },
    {
      id: '2',
      title: 'Cómo Combinar Ropa Gótica con Estilo Urbano',
      excerpt: 'Guía completa para crear outfits que combinen la estética gótica con el estilo streetwear contemporáneo.',
      imageUrl: '/imagenes/ropa/casacas/blog-post-2.jpg',
      date: new Date('2025-01-10'),
      category: 'Estilo',
      readTime: '7 min',
    },
    {
      id: '3',
      title: 'OnExotic: Nuestra Historia y Visión',
      excerpt: 'Conoce cómo nació OnExotic y cuál es nuestra visión para el futuro de la moda streetwear oscura.',
      imageUrl: '/imagenes/ropa/casacas/blog-post-3.jpg',
      date: new Date('2025-01-05'),
      category: 'Marca',
      readTime: '4 min',
    },
  ];

  return (
    <Layout currentPath="/blog">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          {/* Header del blog */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <SkullIcon size="large" color="green" />
              <SectionTitle variant="h1" showLine={false}>
                Blog OnExotic
              </SectionTitle>
            </div>
            <p className="text-text-secondary text-lg max-w-3xl mx-auto">
              Descubre las últimas tendencias, consejos de estilo y noticias del mundo del streetwear oscuro.
            </p>
          </div>

          {/* Grid de posts del blog */}
          {blogPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
              {blogPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <Card variant="hover" className="h-full overflow-hidden group">
                    {/* Imagen del post */}
                    <div className="relative w-full aspect-video bg-bg-secondary overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-secondary to-bg-hover">
                        <span className="text-text-muted text-sm">Imagen del Post</span>
                      </div>
                      
                      {/* Overlay en hover */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300" />
                      
                      {/* Badge de categoría */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-accent-neon text-bg-primary text-xs font-bold rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Contenido del post */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-text-muted mb-3">
                        <span>{formatDateShort(post.date)}</span>
                        <span>•</span>
                        <span>{post.readTime} lectura</span>
                      </div>
                      
                      <h3 className="font-heading text-xl text-text-primary mb-3 group-hover:text-accent-neon transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-text-secondary text-sm line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                      
                      <span className="text-accent-neon text-sm font-medium group-hover:underline">
                        Leer más →
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card variant="bordered" className="max-w-2xl mx-auto">
              <div className="p-12 text-center">
                <p className="text-text-secondary mb-4">
                  Los posts del blog aparecerán aquí cuando se conecte con el backend.
                </p>
                <Link href="/productos">
                  <Button variant="outline">
                    Ver Productos
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Newsletter signup */}
          <Card variant="bordered" className="max-w-3xl mx-auto">
            <div className="p-8 text-center">
              <h3 className="font-heading text-2xl text-text-primary mb-4">
                Únete a la Comunidad OnExotic
              </h3>
              <p className="text-text-secondary mb-6">
                Recibe las últimas noticias, consejos de estilo y ofertas exclusivas directamente en tu email.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="
                    flex-1
                    px-4 py-3
                    bg-bg-card border border-border-primary
                    text-text-primary rounded-onx-md
                    focus:outline-none focus:border-accent-neon focus:ring-2 focus:ring-accent-neon focus:ring-opacity-20
                    placeholder:text-text-muted
                  "
                />
                <Button variant="primary" className="whitespace-nowrap">
                  Suscribirse
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

