/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Colores personalizados de OnExotic
      colors: {
        // Fondos
        bg: {
          primary: '#050505',
          secondary: '#0a0a0a',
          card: '#111111',
          hover: '#1a1a1a',
        },
        // Texto
        text: {
          primary: '#FFFFFF',
          secondary: '#E5E5E5',
          muted: '#999999',
        },
        // Acentos
        accent: {
          neon: '#00FF88',
          'neon-dark': '#00CC6A',
          metallic: '#C0C0C0',
          'metallic-dark': '#808080',
        },
        // Estados
        status: {
          success: '#00FF88',
          error: '#FF4444',
          warning: '#FFAA00',
          info: '#00AAFF',
        },
        // Bordes
        border: {
          primary: '#333333',
          secondary: '#1a1a1a',
          accent: '#00FF88',
          metallic: '#C0C0C0',
        },
      },
      // Tipografías personalizadas
      fontFamily: {
        // Títulos y logo - Gótica/Moderna
        heading: ['Bebas Neue', 'Oswald', 'sans-serif'],
        // Texto general - Legible
        body: ['Inter', 'Roboto', 'sans-serif'],
        // Alternativa gótica (solo para logo si se necesita)
        gothic: ['Creepster', 'Nosifer', 'cursive'],
      },
      // Espaciados personalizados
      spacing: {
        'onx-xs': '0.5rem',   // 8px
        'onx-sm': '0.75rem',  // 12px
        'onx-md': '1rem',     // 16px
        'onx-lg': '1.5rem',   // 24px
        'onx-xl': '2rem',     // 32px
        'onx-2xl': '3rem',    // 48px
        'onx-3xl': '4rem',    // 64px
        'onx-4xl': '6rem',    // 96px
        'onx-5xl': '8rem',    // 128px
      },
      // Radios de borde personalizados
      borderRadius: {
        'onx-sm': '0.25rem',  // 4px
        'onx-md': '0.5rem',   // 8px
        'onx-lg': '0.75rem',  // 12px
        'onx-xl': '1rem',     // 16px
      },
      // Sombras personalizadas
      boxShadow: {
        'onx-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.5)',
        'onx-md': '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
        'onx-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        'onx-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
        // Sombra especial con efecto neón verde
        'onx-neon': '0 0 10px rgba(0, 255, 136, 0.3)',
        'onx-neon-lg': '0 0 20px rgba(0, 255, 136, 0.5)',
      },
      // Transiciones personalizadas
      transitionDuration: {
        'onx-fast': '150ms',
        'onx-normal': '300ms',
        'onx-slow': '500ms',
      },
      // Breakpoints personalizados (ya están incluidos por defecto, pero los documentamos)
      screens: {
        'sm': '640px',   // Móvil grande
        'md': '768px',   // Tablet
        'lg': '1024px',  // Desktop pequeño
        'xl': '1280px',  // Desktop
        '2xl': '1536px', // Desktop grande
      },
    },
  },
  plugins: [],
}

