/**
 * Producto Detail Page - OnExotic
 * 
 * Página de detalle de producto con galería, descripción, tallas, colores y stock.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import FilterTallas from '@/components/shop/FilterTallas';
import FilterColores from '@/components/shop/FilterColores';
import StockBadge from '@/components/shop/StockBadge';
import { getProductById, ProductDetail } from '@/data/mockProducts';
import { formatPrice } from '@/utils/formatters';
import { useCartContext } from '@/context/CartContext';

export default function ProductoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  
  const [product, setProduct] = useState<ProductDetail | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const { addToCart } = useCartContext();

  useEffect(() => {
    const foundProduct = getProductById(productId);
    if (!foundProduct) {
      // Producto no encontrado, redirigir a productos
      router.push('/productos');
      return;
    }
    setProduct(foundProduct);
    
    // Seleccionar primera variante disponible por defecto
    if (foundProduct.variants.length > 0) {
      const firstVariant = foundProduct.variants[0];
      setSelectedSize(firstVariant.size);
      setSelectedColor(firstVariant.color);
      setSelectedVariant(firstVariant.id);
    }
  }, [productId, router]);

  // Actualizar variante seleccionada cuando cambian talla o color
  useEffect(() => {
    if (!product || !selectedSize || !selectedColor) return;
    
    const variant = product.variants.find(
      (v) => v.size === selectedSize && v.color === selectedColor
    );
    
    if (variant) {
      setSelectedVariant(variant.id);
    }
  }, [product, selectedSize, selectedColor]);

  // Obtener variante actual
  const currentVariant = product?.variants.find((v) => v.id === selectedVariant);
  
  // Obtener tallas disponibles para el color seleccionado
  const availableSizes = product
    ? [...new Set(product.variants.filter((v) => v.color === selectedColor).map((v) => v.size))]
    : [];
  
  // Obtener colores disponibles
  const availableColors = product
    ? [...new Set(product.variants.map((v) => ({ name: v.color, hex: v.colorHex })))]
        .filter((color, index, self) => 
          index === self.findIndex((c) => c.name === color.name)
        )
    : [];

  const handleAddToCart = async () => {
    if (!product || !currentVariant) {
      alert('Por favor selecciona una talla y color');
      return;
    }
    
    if (currentVariant.stock < quantity) {
      alert(`Solo hay ${currentVariant.stock} unidades disponibles`);
      return;
    }
    
    setIsAddingToCart(true);
    
    const success = addToCart(
      product.id,
      selectedVariant,
      selectedSize,
      selectedColor,
      quantity
    );
    
    setIsAddingToCart(false);
    
    if (success) {
      alert(`Se agregaron ${quantity} unidad(es) al carrito`);
      // Opcional: resetear cantidad
      setQuantity(1);
    } else {
      alert('Error al agregar al carrito. Por favor intenta de nuevo.');
    }
  };

  if (!product) {
    return (
      <Layout currentPath="/productos">
        <div className="section-onxotic bg-bg-primary min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-text-secondary mb-4">Cargando producto...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <Layout currentPath="/productos">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-text-muted">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-accent-neon transition-colors">
                  Inicio
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/productos" className="hover:text-accent-neon transition-colors">
                  Productos
                </Link>
              </li>
              <li>/</li>
              <li className="text-text-secondary">{product.name}</li>
            </ol>
          </nav>

          {/* Contenido principal - Grid de 2 columnas - Usa más ancho */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 max-w-7xl mx-auto">
            {/* Columna izquierda: Galería de imágenes */}
            <div className="space-y-4">
              {/* Imagen principal */}
              <div className="relative w-full aspect-square bg-bg-card border border-border-primary rounded-onx-lg overflow-hidden">
                {(() => {
                  // Si hay una variante seleccionada con imagen, usarla
                  const variantImage = currentVariant?.imageUrl;
                  // Si no, usar la imagen seleccionada del array de imágenes
                  const mainImage = variantImage 
                    ? variantImage 
                    : (product.images && product.images.length > 0 
                        ? product.images[selectedImageIndex] || product.imageUrl 
                        : product.imageUrl);
                  
                  return mainImage ? (
                    <Image
                      src={mainImage}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-secondary to-bg-hover">
                      <span className="text-text-muted">Imagen no disponible</span>
                    </div>
                  );
                })()}
              </div>

              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`
                        relative aspect-square
                        border-2 rounded-onx-md overflow-hidden
                        transition-all duration-300
                        ${
                          selectedImageIndex === index
                            ? 'border-accent-neon'
                            : 'border-border-primary hover:border-border-accent'
                        }
                      `}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - Vista ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Columna derecha: Información del producto */}
            <div className="space-y-6">
              {/* Categoría y badges */}
              <div className="flex items-center gap-3 flex-wrap">
                {product.category && (
                  <span className="text-text-muted text-sm uppercase tracking-wide">
                    {product.category}
                  </span>
                )}
                {product.isNew && (
                  <Badge variant="success" size="sm">
                    Nuevo
                  </Badge>
                )}
                {product.isBestSeller && (
                  <Badge variant="warning" size="sm">
                    Más Vendido
                  </Badge>
                )}
                {product.discount && (
                  <Badge variant="error" size="sm">
                    -{product.discount}%
                  </Badge>
                )}
              </div>

              {/* Nombre */}
              <h1 className="font-heading text-3xl md:text-4xl text-text-primary">
                {product.name}
              </h1>

              {/* Precio */}
              <div className="flex items-baseline gap-3">
                <span className="font-body text-3xl font-bold text-accent-neon">
                  {formatPrice(finalPrice)}
                </span>
                {product.discount && (
                  <>
                    <span className="font-body text-lg text-text-muted line-through">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-status-error text-sm font-medium">
                      Ahorras {formatPrice(product.price - finalPrice)}
                    </span>
                  </>
                )}
              </div>

              {/* Descripción */}
              <div>
                <h2 className="font-heading text-xl text-text-primary mb-2">
                  Descripción
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Selector de color */}
              {availableColors.length > 0 && (
                <FilterColores
                  colores={availableColors.map((c) => {
                    // Calcular stock total para este color
                    const colorVariants = product.variants.filter((v) => v.color === c.name);
                    const totalStock = colorVariants.reduce((sum, v) => sum + v.stock, 0);
                    
                    return {
                      name: c.name,
                      hex: c.hex,
                      stock: totalStock,
                    };
                  })}
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                />
              )}

              {/* Selector de talla */}
              {availableSizes.length > 0 && (
                <FilterTallas
                  tallas={availableSizes.map((size) => {
                    // Encontrar la variante para esta talla y color
                    const variant = product.variants.find(
                      (v) => v.size === size && v.color === selectedColor
                    );
                    
                    return {
                      code: size,
                      stock: variant?.stock || 0,
                    };
                  })}
                  selectedTalla={selectedSize}
                  onSelectTalla={setSelectedSize}
                />
              )}

              {/* Stock disponible */}
              {currentVariant && (
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Stock Disponible
                  </label>
                  <StockBadge stock={currentVariant.stock} showNumber />
                </div>
              )}

              {/* Selector de cantidad */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  Cantidad
                </label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="
                      w-10 h-10
                      flex items-center justify-center
                      bg-bg-card border border-border-primary
                      text-text-primary rounded-onx-md
                      hover:border-accent-neon hover:bg-bg-hover
                      transition-all duration-300
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                  >
                    -
                  </button>
                  <span className="text-text-primary text-lg font-medium w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(
                        currentVariant
                          ? Math.min(currentVariant.stock, quantity + 1)
                          : quantity + 1
                      )
                    }
                    disabled={
                      !currentVariant || quantity >= currentVariant.stock
                    }
                    className="
                      w-10 h-10
                      flex items-center justify-center
                      bg-bg-card border border-border-primary
                      text-text-primary rounded-onx-md
                      hover:border-accent-neon hover:bg-bg-hover
                      transition-all duration-300
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botón agregar al carrito */}
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor || !currentVariant || currentVariant.stock === 0 || isAddingToCart}
                loading={isAddingToCart}
              >
                {currentVariant && currentVariant.stock === 0
                  ? 'Agotado'
                  : 'Agregar al Carrito'}
              </Button>

              {/* Información adicional */}
              <div className="pt-6 border-t border-border-primary space-y-3 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Envío gratis en pedidos superiores a 50€</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Devoluciones gratuitas en 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Garantía de calidad OnExotic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
