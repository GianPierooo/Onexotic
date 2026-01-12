/**
 * Checkout Page - OnExotic
 * 
 * Página de checkout/compra.
 * Placeholder - se conectará con el backend después.
 */

'use client';

import React from 'react';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

export default function CheckoutPage() {
  return (
    <Layout currentPath="/checkout">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic">
          <SectionTitle variant="h1" className="mb-8 md:mb-12">
            Finalizar Compra
          </SectionTitle>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Formulario de envío */}
            <Card variant="bordered">
              <div className="p-6">
                <h2 className="font-heading text-2xl text-text-primary mb-6">
                  Dirección de Envío
                </h2>
                <div className="space-y-4">
                  <Input label="Nombre completo" placeholder="Juan Pérez" disabled />
                  <Input label="Dirección" placeholder="Calle, número" disabled />
                  <Input label="Ciudad" placeholder="Lima" disabled />
                  <Input label="Código postal" placeholder="15001" disabled />
                  <Input label="Teléfono" placeholder="+51 999 999 999" disabled />
                </div>
                <p className="text-text-muted text-sm mt-4">
                  Este formulario se conectará con el backend para procesar el pedido.
                </p>
              </div>
            </Card>

            {/* Resumen del pedido */}
            <Card variant="bordered">
              <div className="p-6">
                <h2 className="font-heading text-2xl text-text-primary mb-6">
                  Resumen del Pedido
                </h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-text-secondary">
                    <span>Subtotal</span>
                    <span>S/ 0.00</span>
                  </div>
                  <div className="flex justify-between text-text-secondary">
                    <span>Envío</span>
                    <span>S/ 0.00</span>
                  </div>
                  <div className="border-t border-border-secondary pt-4">
                    <div className="flex justify-between font-heading text-xl text-accent-neon">
                      <span>Total</span>
                      <span>S/ 0.00</span>
                    </div>
                  </div>
                </div>
                <Button variant="primary" size="lg" className="w-full" disabled>
                  Realizar Pedido
                </Button>
                <p className="text-text-muted text-xs mt-4 text-center">
                  El proceso de pago se implementará en la siguiente fase.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

