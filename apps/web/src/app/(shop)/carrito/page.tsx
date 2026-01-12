/**
 * Carrito Page - OnExotic
 * 
 * Página del carrito de compras con funcionalidad completa.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useCartContext } from '@/context/CartContext';
import { formatPrice } from '@/utils/formatters';

export default function CarritoPage() {
  const { items, total, itemCount, removeFromCart, updateQuantity, getCartItemDetails, clearCart } = useCartContext();

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <Layout currentPath="/carrito">
        <div className="section-onxotic bg-bg-primary min-h-[60vh]">
          <div className="container-onxotic">
            <SectionTitle variant="h1" className="mb-8 md:mb-12">
              Carrito de Compras
            </SectionTitle>

            <Card variant="bordered" className="max-w-2xl mx-auto">
              <div className="p-12 text-center">
                <div className="mb-6">
                  <svg
                    className="w-24 h-24 mx-auto text-text-muted"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h2 className="font-heading text-2xl text-text-primary mb-4">
                  Tu carrito está vacío
                </h2>
                <p className="text-text-secondary mb-8">
                  Agrega productos al carrito para comenzar tu compra.
                </p>
                <Link href="/productos">
                  <Button variant="primary" size="lg">
                    Ver Productos
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout currentPath="/carrito">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          <SectionTitle variant="h1" className="mb-8 md:mb-12">
            Carrito de Compras
          </SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12">
            {/* Lista de items del carrito */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const details = getCartItemDetails(item);
                if (!details) return null;

                const { product, variant, item: cartItem } = details;

                return (
                  <Card key={item.id} variant="bordered" className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Imagen del producto */}
                      <Link
                        href={`/productos/${product.id}`}
                        className="relative w-full md:w-32 h-32 bg-bg-secondary rounded-onx-md overflow-hidden flex-shrink-0"
                      >
                        {product.imageUrl ? (
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-text-muted text-sm">Imagen</span>
                          </div>
                        )}
                      </Link>

                      {/* Información del producto */}
                      <div className="flex-1 flex flex-col md:flex-row md:justify-between gap-4">
                        <div className="flex-1">
                          <Link
                            href={`/productos/${product.id}`}
                            className="block mb-2"
                          >
                            <h3 className="font-heading text-lg text-text-primary hover:text-accent-neon transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <div className="space-y-1 text-sm text-text-secondary">
                            <p>
                              <span className="text-text-muted">Talla:</span> {cartItem.size}
                            </p>
                            <p>
                              <span className="text-text-muted">Color:</span> {cartItem.color}
                            </p>
                            <p>
                              <span className="text-text-muted">Precio unitario:</span>{' '}
                              {formatPrice(cartItem.price)}
                            </p>
                          </div>
                        </div>

                        {/* Controles de cantidad y precio */}
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                          {/* Selector de cantidad */}
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, cartItem.quantity - 1)}
                              className="
                                w-8 h-8
                                flex items-center justify-center
                                bg-bg-card border border-border-primary
                                text-text-primary rounded-onx-md
                                hover:border-accent-neon hover:bg-bg-hover
                                transition-all duration-300
                              "
                            >
                              -
                            </button>
                            <span className="text-text-primary font-medium w-8 text-center">
                              {cartItem.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, cartItem.quantity + 1)}
                              disabled={variant.stock <= cartItem.quantity}
                              className="
                                w-8 h-8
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

                          {/* Precio total del item */}
                          <div className="text-right">
                            <p className="font-body text-lg font-bold text-accent-neon">
                              {formatPrice(cartItem.price * cartItem.quantity)}
                            </p>
                          </div>

                          {/* Botón eliminar */}
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="
                              text-status-error
                              hover:text-status-error/80
                              transition-colors
                              p-2
                            "
                            aria-label="Eliminar del carrito"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}

              {/* Botón vaciar carrito */}
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (confirm('¿Estás seguro de vaciar el carrito?')) {
                      clearCart();
                    }
                  }}
                >
                  Vaciar Carrito
                </Button>
              </div>
            </div>

            {/* Resumen del pedido */}
            <div className="lg:col-span-1">
              <Card variant="bordered" className="p-6 xl:p-8 sticky top-24">
                <h2 className="font-heading text-xl text-text-primary mb-6">
                  Resumen del Pedido
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-text-secondary">
                    <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-text-secondary">
                    <span>Envío</span>
                    <span className="text-accent-neon">Gratis</span>
                  </div>
                  <div className="border-t border-border-primary pt-4">
                    <div className="flex justify-between">
                      <span className="font-heading text-lg text-text-primary">Total</span>
                      <span className="font-heading text-xl text-accent-neon">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link href="/checkout" className="block">
                    <Button variant="primary" size="lg" className="w-full">
                      Proceder al Checkout
                    </Button>
                  </Link>
                  <Link href="/productos">
                    <Button variant="outline" size="md" className="w-full">
                      Continuar Comprando
                    </Button>
                  </Link>
                </div>

                {/* Información adicional */}
                <div className="mt-6 pt-6 border-t border-border-primary space-y-2 text-xs text-text-muted">
                  <p>✓ Envío gratis en pedidos superiores a S/ 50</p>
                  <p>✓ Devoluciones gratuitas en 30 días</p>
                  <p>✓ Pago seguro</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
