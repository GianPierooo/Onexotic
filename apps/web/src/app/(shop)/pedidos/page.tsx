/**
 * Pedidos Page - OnExotic
 * 
 * Página de listado de pedidos del usuario.
 * Placeholder - se conectará con el backend después.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function PedidosPage() {
  return (
    <Layout currentPath="/pedidos">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic max-w-4xl">
          <SectionTitle variant="h1" className="mb-8 md:mb-12">
            Mis Pedidos
          </SectionTitle>

          <Card variant="bordered" className="max-w-2xl mx-auto">
            <div className="p-8 text-center">
              <p className="text-text-secondary mb-4">
                La lista de pedidos se conectará con el backend en la siguiente fase.
              </p>
              <p className="text-text-muted text-sm mb-6">
                Aquí se mostrarán todos tus pedidos con su estado, fecha, total y opciones
                para ver detalles y hacer seguimiento.
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/productos">
                  <Button variant="outline">
                    Ver Productos
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

