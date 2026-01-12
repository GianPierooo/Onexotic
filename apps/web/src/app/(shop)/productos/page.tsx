/**
 * Productos Page - OnExotic
 * 
 * Página de listado de productos con filtros y búsqueda.
 */

'use client';

import React, { useState, useMemo } from 'react';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import ProductGrid from '@/components/shop/ProductGrid';
import Input from '@/components/ui/Input';
import { Product } from '@/components/shop/ProductCard';
import { getAllProducts, filterProductsByCategory, searchProducts, getProductById } from '@/data/mockProducts';
import { useCartContext } from '@/context/CartContext';

const categories = ['Todas', 'Hoodies', 'T-Shirts', 'Jeans', 'Sneakers', 'Jackets', 'Pants', 'Accessories', 'Sweaters'];

export default function ProductosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name' | 'newest'>('newest');
  
  const { addToCart } = useCartContext();

  // Obtener todos los productos mock
  const allProducts = getAllProducts();

  // Filtrar y ordenar productos
  const filteredProducts = useMemo(() => {
    let products = allProducts;

    // Filtro por categoría
    if (selectedCategory !== 'Todas') {
      products = filterProductsByCategory(selectedCategory);
    }

    // Filtro por búsqueda
    if (searchQuery.trim()) {
      products = searchProducts(searchQuery);
      // También aplicar filtro de categoría si está seleccionada
      if (selectedCategory !== 'Todas') {
        products = products.filter((p) => p.category === selectedCategory);
      }
    }

    // Ordenar productos
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceA - priceB;
        case 'price-desc':
          const priceADesc = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceBDesc = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceBDesc - priceADesc;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
        default:
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
    });
  }, [allProducts, selectedCategory, searchQuery, sortBy]);

  return (
    <Layout currentPath="/productos">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          {/* Título de página */}
          <SectionTitle variant="h1" className="mb-8 md:mb-12">
            Productos
          </SectionTitle>

          {/* Filtros y búsqueda */}
          <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
            {/* Búsqueda */}
            <div className="flex-1 md:max-w-md">
              <Input
                type="search"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>

            {/* Filtros */}
            <div className="flex flex-wrap gap-4">
              {/* Filtro por categoría */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="
                  px-4 py-2
                  bg-bg-card border border-border-primary
                  text-text-primary rounded-onx-md
                  focus:outline-none focus:border-accent-neon focus:ring-2 focus:ring-accent-neon focus:ring-opacity-20
                "
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              {/* Ordenamiento */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="
                  px-4 py-2
                  bg-bg-card border border-border-primary
                  text-text-primary rounded-onx-md
                  focus:outline-none focus:border-accent-neon focus:ring-2 focus:ring-accent-neon focus:ring-opacity-20
                "
              >
                <option value="newest">Más recientes</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="name">Nombre A-Z</option>
              </select>
            </div>
          </div>

          {/* Resultados */}
          <div className="mb-6">
            <p className="text-text-secondary text-sm">
              {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Grid de productos */}
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              columns={5}
              showAddToCart={true}
              onAddToCart={(productId) => {
                const product = getProductById(productId);
                if (!product || product.variants.length === 0) {
                  alert('Producto no disponible');
                  return;
                }
                
                // Usar la primera variante disponible
                const firstVariant = product.variants[0];
                const success = addToCart(
                  productId,
                  firstVariant.id,
                  firstVariant.size,
                  firstVariant.color,
                  1
                );
                
                if (success) {
                  alert('Producto agregado al carrito');
                } else {
                  alert('Error al agregar al carrito');
                }
              }}
            />
          ) : (
            <div className="text-center py-12">
              <p className="text-text-secondary mb-4">
                No hay productos disponibles. Los productos aparecerán aquí cuando se conecte con el backend.
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

