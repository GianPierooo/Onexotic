/**
 * Login Page - OnExotic
 * 
 * Página de inicio de sesión.
 * ⚠️ SUSPENDIDO: Esta funcionalidad está temporalmente deshabilitada.
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Funcionalidad suspendida
  };

  return (
    <Layout currentPath="/login">
      <div className="section-onxotic bg-bg-primary min-h-[80vh] flex items-center">
        <div className="container-onxotic max-w-md w-full">
          <div className="text-center mb-8">
            <SectionTitle variant="h2" className="mb-4">
              Iniciar Sesión
            </SectionTitle>
            <p className="text-text-secondary mb-4">
              Accede a tu cuenta OnExotic
            </p>
            
            {/* Badge de suspendido */}
            <div className="flex justify-center mb-4">
              <Badge variant="warning" size="md">
                ⚠️ Funcionalidad Suspendida
              </Badge>
            </div>
            <p className="text-text-muted text-sm">
              Esta sección está temporalmente deshabilitada. Estará disponible próximamente.
            </p>
          </div>

          <Card variant="bordered">
            <form onSubmit={handleSubmit} className="p-6 space-y-6 opacity-60 pointer-events-none">
              <Input
                type="email"
                label="Correo Electrónico"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled
                required
              />

              <Input
                type="password"
                label="Contraseña"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled
                required
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    disabled
                    className="mr-2 rounded border-border-primary bg-bg-card text-accent-neon focus:ring-accent-neon opacity-50 cursor-not-allowed"
                  />
                  <span className="text-text-secondary">Recordarme</span>
                </label>
                <Link
                  href="/recuperar-clave"
                  className="text-accent-neon hover:text-accent-neon-dark transition-colors pointer-events-auto"
                  onClick={(e) => e.preventDefault()}
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled>
                Iniciar Sesión
              </Button>

              <div className="text-center text-sm text-text-secondary">
                ¿No tienes cuenta?{' '}
                <Link
                  href="/registro"
                  className="text-accent-neon hover:text-accent-neon-dark transition-colors font-medium pointer-events-auto"
                  onClick={(e) => e.preventDefault()}
                >
                  Regístrate aquí
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

