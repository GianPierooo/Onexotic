/**
 * Contact Page - OnExotic
 * 
 * Página de contacto de OnExotic.
 * Formulario de contacto e información de la empresa.
 */

'use client';

import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import SkullIcon from '@/components/ui/SkullIcon';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contacto:', formData);
    // TODO: Implementar envío de formulario cuando se conecte con el backend
    alert('Gracias por tu mensaje. Te responderemos pronto.');
    setFormData({ nombre: '', email: '', asunto: '', mensaje: '' });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Layout currentPath="/contact">
      <div className="section-onxotic bg-bg-primary">
        <div className="container-onxotic max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <SkullIcon size="large" color="green" />
              <SectionTitle variant="h1" showLine={false}>
                Contacto
              </SectionTitle>
            </div>
            <p className="text-text-secondary text-lg max-w-3xl mx-auto">
              ¿Tienes alguna pregunta? ¿Necesitas ayuda? Estamos aquí para ayudarte.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulario de contacto */}
            <Card variant="bordered">
              <div className="p-8">
                <h2 className="font-heading text-2xl text-text-primary mb-6">
                  Envíanos un Mensaje
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      type="text"
                      label="Nombre"
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      onChange={(e) => handleChange('nombre', e.target.value)}
                      required
                    />
                    <Input
                      type="email"
                      label="Email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <Input
                    type="text"
                    label="Asunto"
                    placeholder="¿Sobre qué quieres contactarnos?"
                    value={formData.asunto}
                    onChange={(e) => handleChange('asunto', e.target.value)}
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Mensaje
                    </label>
                    <textarea
                      value={formData.mensaje}
                      onChange={(e) => handleChange('mensaje', e.target.value)}
                      placeholder="Escribe tu mensaje aquí..."
                      rows={6}
                      required
                      className="
                        w-full
                        px-4 py-3
                        bg-bg-card border border-border-primary
                        text-text-primary
                        placeholder:text-text-muted
                        rounded-onx-md
                        transition-all duration-300
                        focus:outline-none focus:border-accent-neon focus:ring-2 focus:ring-accent-neon focus:ring-opacity-20
                        resize-none
                      "
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Enviar Mensaje
                  </Button>
                </form>
              </div>
            </Card>

            {/* Información de contacto */}
            <div className="space-y-8">
              <Card variant="bordered">
                <div className="p-8">
                  <h3 className="font-heading text-xl text-text-primary mb-6">
                    Información de Contacto
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-heading text-lg text-accent-neon mb-2">
                        Email
                      </h4>
                      <a
                        href="mailto:info@onexotic.com"
                        className="text-text-secondary hover:text-accent-neon transition-colors"
                      >
                        info@onexotic.com
                      </a>
                    </div>

                    <div>
                      <h4 className="font-heading text-lg text-accent-neon mb-2">
                        Horario de Atención
                      </h4>
                      <p className="text-text-secondary">
                        Lunes - Viernes: 9:00 - 18:00<br />
                        Sábados: 10:00 - 14:00<br />
                        Domingos: Cerrado
                      </p>
                    </div>

                    <div>
                      <h4 className="font-heading text-lg text-accent-neon mb-2">
                        Tiempo de Respuesta
                      </h4>
                      <p className="text-text-secondary">
                        Respondemos a todos los mensajes en un plazo de 24-48 horas.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card variant="bordered">
                <div className="p-8">
                  <h3 className="font-heading text-xl text-text-primary mb-6">
                    Preguntas Frecuentes
                  </h3>
                  
                  <div className="space-y-4 text-sm">
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">
                        ¿Cuánto tarda el envío?
                      </h4>
                      <p className="text-text-secondary">
                        Los envíos suelen tardar entre 3-5 días laborables.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">
                        ¿Hacen devoluciones?
                      </h4>
                      <p className="text-text-secondary">
                        Sí, aceptamos devoluciones en un plazo de 30 días.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">
                        ¿Dónde están ubicados?
                      </h4>
                      <p className="text-text-secondary">
                        Somos una tienda online, pero puedes contactarnos por email.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Button variant="outline" size="sm" className="w-full">
                      Ver Más Preguntas Frecuentes
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

