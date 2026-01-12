/**
 * Recuperar Clave Page - OnExotic
 * 
 * Página para recuperar contraseña.
 * Placeholder - se conectará con el backend después.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

export default function RecuperarClavePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Recuperar contraseña:', email);
    setSubmitted(true);
    // TODO: Implementar lógica de recuperación de contraseña
  };

  return (
    <Layout currentPath="/recuperar-clave">
      <div className="section-onxotic bg-bg-primary min-h-[80vh] flex items-center">
        <div className="container-onxotic max-w-md w-full">
          <div className="text-center mb-8">
            {/* Logo pequeño */}
            <div className="relative w-32 h-10 mx-auto mb-6">
              <Image
                src="/imagenes/logo03.png"
                alt="OnExotic"
                fill
                className="object-contain"
                priority
                sizes="128px"
              />
            </div>
            <SectionTitle variant="h2" className="mb-4">
              Recuperar Contraseña
            </SectionTitle>
            <p className="text-text-secondary">
              Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña
            </p>
          </div>

          <Card variant="bordered">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <Input
                  type="email"
                  label="Correo Electrónico"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Enviar Enlace de Recuperación
                </Button>

                <div className="text-center text-sm text-text-secondary">
                  <Link
                    href="/login"
                    className="text-accent-neon hover:text-accent-neon-dark transition-colors"
                  >
                    ← Volver al inicio de sesión
                  </Link>
                </div>
              </form>
            ) : (
              <div className="p-6 text-center">
                <div className="mb-4">
                  <svg
                    className="w-16 h-16 text-accent-neon mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-heading text-xl text-text-primary mb-2">
                  Correo Enviado
                </h3>
                <p className="text-text-secondary mb-6">
                  Si existe una cuenta asociada a <strong>{email}</strong>, recibirás un
                  enlace para restablecer tu contraseña.
                </p>
                <Link href="/login">
                  <Button variant="outline">Volver al Inicio de Sesión</Button>
                </Link>
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  );
}

