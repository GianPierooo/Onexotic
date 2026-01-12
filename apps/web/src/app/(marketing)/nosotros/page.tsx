/**
 * Nosotros Page - OnExotic
 * 
 * Página "Sobre Nosotros" de la marca OnExotic.
 */

'use client';

import React from 'react';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Card from '@/components/ui/Card';
import SkullIcon from '@/components/ui/SkullIcon';

export default function NosotrosPage() {
  return (
    <Layout currentPath="/nosotros">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic max-w-6xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            {/* Logo principal - logo03_200x100.png */}
            <div className="relative w-full max-w-lg mx-auto mb-6 h-16 md:h-20">
              <Image
                src="/imagenes/logo03_200x100.png"
                alt="OnExotic - Streetwear Oscuro Premium"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 576px"
              />
            </div>
            <p className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto">
              Streetwear oscuro. Estilo premium.
            </p>
          </div>

          {/* Contenido */}
          <div className="space-y-12">
            {/* Sección: Nuestra Historia */}
            <Card variant="bordered">
              <div className="p-8">
                <h2 className="font-heading text-3xl text-text-primary mb-4">
                  Nuestra Historia
                </h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-text-secondary leading-relaxed mb-4">
                    OnExotic nació de la pasión por el streetwear oscuro y el estilo urbano
                    premium. Fundada para hombres jóvenes que buscan expresar su individualidad
                    a través de la moda.
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    Nos especializamos en ropa réplica y urbana de alta calidad, combinando
                    estética gótica con elegancia moderna. Cada prenda está diseñada para
                    aquellos que no siguen las tendencias, sino que las crean.
                  </p>
                </div>
              </div>
            </Card>

            {/* Sección: Nuestra Misión */}
            <Card variant="bordered">
              <div className="p-8">
                <h2 className="font-heading text-3xl text-text-primary mb-4">
                  Nuestra Misión
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  Ofrecer prendas de calidad premium que reflejen el estilo único de cada
                  cliente. Creemos en la moda como forma de expresión personal, donde el
                  dark streetwear se encuentra con la elegancia y la sofisticación.
                </p>
              </div>
            </Card>

            {/* Sección: Valores */}
            <Card variant="bordered">
              <div className="p-8">
                <h2 className="font-heading text-3xl text-text-primary mb-6">
                  Nuestros Valores
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="font-heading text-xl text-accent-neon mb-2">
                      Calidad
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Solo trabajamos con materiales y procesos de la más alta calidad.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-accent-neon mb-2">
                      Autenticidad
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Cada diseño refleja la esencia única de OnExotic y nuestros clientes.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-accent-neon mb-2">
                      Innovación
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Constantemente exploramos nuevas formas de combinar estilo y funcionalidad.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

