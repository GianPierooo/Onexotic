/**
 * Pedido Detail Page - OnExotic
 * 
 * Página de detalle de un pedido específico.
 * Placeholder - se conectará con el backend después.
 */

'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function PedidoDetailPage() {
  const params = useParams();
  const pedidoId = params.id as string;

  return (
    <Layout currentPath="/pedidos">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic max-w-4xl">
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
                <Link href="/pedidos" className="hover:text-accent-neon transition-colors">
                  Pedidos
                </Link>
              </li>
              <li>/</li>
              <li className="text-text-secondary">Pedido #{pedidoId}</li>
            </ol>
          </nav>

          <SectionTitle variant="h1" className="mb-8">
            Detalle del Pedido
          </SectionTitle>

          <Card variant="bordered" className="max-w-2xl mx-auto">
            <div className="p-8 text-center">
              <p className="text-text-secondary mb-4">
                El detalle del pedido se conectará con el backend en la siguiente fase.
              </p>
              <p className="text-text-muted text-sm mb-6">
                Aquí se mostrará la información completa del pedido: items, totales,
                dirección de envío, estado, información de pago y tracking.
              </p>
              <Link href="/pedidos">
                <Button variant="outline">
                  Volver a Mis Pedidos
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

