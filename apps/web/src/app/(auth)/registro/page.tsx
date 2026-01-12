/**
 * Registro Page - OnExotic
 * 
 * Página de registro de usuario.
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

export default function RegistroPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registro:', formData);
    // TODO: Implementar lógica de registro
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Layout currentPath="/registro">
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
              Crear Cuenta
            </SectionTitle>
            <p className="text-text-secondary">
              Únete a OnExotic y disfruta de beneficios exclusivos
            </p>
          </div>

          <Card variant="bordered">
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="text"
                  label="Nombre"
                  placeholder="Juan"
                  value={formData.nombre}
                  onChange={(e) => handleChange('nombre', e.target.value)}
                  required
                />
                <Input
                  type="text"
                  label="Apellido"
                  placeholder="Pérez"
                  value={formData.apellido}
                  onChange={(e) => handleChange('apellido', e.target.value)}
                  required
                />
              </div>

              <Input
                type="email"
                label="Correo Electrónico"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />

              <Input
                type="password"
                label="Contraseña"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
              />

              <Input
                type="password"
                label="Confirmar Contraseña"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                required
              />

              <div className="text-xs text-text-muted">
                Al registrarte, aceptas nuestros{' '}
                <Link href="/terminos" className="text-accent-neon hover:underline">
                  Términos y Condiciones
                </Link>{' '}
                y{' '}
                <Link href="/privacidad" className="text-accent-neon hover:underline">
                  Política de Privacidad
                </Link>
                .
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Crear Cuenta
              </Button>

              <div className="text-center text-sm text-text-secondary">
                ¿Ya tienes cuenta?{' '}
                <Link
                  href="/login"
                  className="text-accent-neon hover:text-accent-neon-dark transition-colors font-medium"
                >
                  Inicia sesión aquí
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

