'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

export interface HeroCarouselProps {
  /** Rutas de imágenes (desde public). Se muestran en orden o barajado si randomize=true */
  images: string[];
  /** Intervalo en ms entre cambios (default 4500) */
  interval?: number;
  /** Si true, el orden de las imágenes se baraja al montar (default true) */
  randomize?: boolean;
  /** Clases adicionales para el contenedor */
  className?: string;
  /** Opacidad de cada imagen de fondo 0-1 (default 0.5) */
  imageOpacity?: number;
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({
  images,
  interval = 4500,
  randomize = true,
  className = '',
  imageOpacity = 0.5,
}) => {
  const ordered = useMemo(
    () => (randomize && images.length > 1 ? shuffle(images) : images),
    [images, randomize]
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (ordered.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % ordered.length);
    }, interval);
    return () => clearInterval(timer);
  }, [ordered.length, interval]);

  if (!ordered.length) return null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {ordered.map((src, index) => (
        <div
          key={src + index}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            opacity: index === currentIndex ? 1 : 0,
            zIndex: index === currentIndex ? 1 : 0,
          }}
        >
          <div className="absolute inset-0" style={{ opacity: imageOpacity }}>
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority={index === 0}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroCarousel;
