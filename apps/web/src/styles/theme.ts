/**
 * Tema de OnExotic
 * 
 * Este archivo define la paleta de colores, tipografías y espaciados
 * para mantener consistencia en todo el diseño de la marca OnExotic.
 * 
 * Estilo: Dark/Gótico/Streetwear Premium
 * Inspiración: Psylo Fashion y Dark Cottage
 */

// ============================================
// PALETA DE COLORES
// ============================================

export const colors = {
  // Fondos - Negros con variaciones sutiles para crear profundidad
  background: {
    primary: '#050505',      // Negro casi puro (base principal)
    secondary: '#0a0a0a',     // Negro ligeramente más claro (secciones alternas)
    card: '#111111',          // Para cards y contenedores elevados
    hover: '#1a1a1a',         // Estados hover y elementos interactivos
  },
  
  // Texto - Máximo contraste para legibilidad en fondos oscuros
  text: {
    primary: '#FFFFFF',       // Blanco puro (texto principal)
    secondary: '#E5E5E5',     // Gris muy claro (texto secundario, descripciones)
    muted: '#999999',         // Gris medio (texto deshabilitado, labels)
    inverse: '#050505',       // Texto sobre fondos claros (si se necesita)
  },
  
  // Acentos - Verde neón y metálico para elementos destacados
  accent: {
    neonGreen: '#00FF88',     // Verde neón (acento principal - logo, CTAs)
    neonGreenDark: '#00CC6A', // Verde neón oscuro (hover, estados activos)
    metallic: '#C0C0C0',      // Gris metal/plateado (bordes, detalles, iconos)
    metallicDark: '#808080',  // Metal oscuro (bordes sutiles)
  },
  
  // Estados - Para feedback visual (éxito, error, etc.)
  status: {
    success: '#00FF88',       // Verde (éxito, disponible)
    error: '#FF4444',         // Rojo (error, agotado)
    warning: '#FFAA00',       // Naranja (advertencia, stock bajo)
    info: '#00AAFF',          // Azul (información)
  },
  
  // Bordes y líneas - Para separar secciones y elementos
  border: {
    primary: '#333333',       // Bordes principales (cards, inputs)
    secondary: '#1a1a1a',     // Bordes secundarios (divisores sutiles)
    accent: '#00FF88',        // Bordes de acento (focus, destacados)
    metallic: '#C0C0C0',      // Bordes metálicos (premium, especiales)
  },
} as const;

// ============================================
// TIPOGRAFÍAS
// ============================================

export const typography = {
  // Fuentes para títulos y logo - Impactantes, góticas/modernas
  heading: {
    fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
    fallback: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  
  // Fuentes para texto general - Legibles, modernas
  body: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    fallback: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  
  // Fuente alternativa más gótica (solo para logo si se necesita)
  gothic: {
    fontFamily: "'Creepster', 'Nosifer', cursive",
    fallback: "'Bebas Neue', sans-serif",
  },
  
  // Tamaños base (en rem para escalabilidad)
  sizes: {
    xs: '0.75rem',    // 12px - Labels pequeños
    sm: '0.875rem',   // 14px - Texto secundario
    base: '1rem',     // 16px - Texto principal
    lg: '1.125rem',   // 18px - Texto destacado
    xl: '1.25rem',    // 20px - Subtítulos
    '2xl': '1.5rem',  // 24px - Títulos de sección
    '3xl': '1.875rem', // 30px - Títulos grandes
    '4xl': '2.25rem',  // 36px - Hero subtítulo
    '5xl': '3rem',     // 48px - Hero título
    '6xl': '3.75rem',  // 60px - Logo grande
  },
  
  // Pesos de fuente
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

// ============================================
// ESPACIADOS
// ============================================

export const spacing = {
  // Espaciado base (en rem)
  xs: '0.5rem',   // 8px
  sm: '0.75rem',  // 12px
  md: '1rem',     // 16px
  lg: '1.5rem',   // 24px
  xl: '2rem',     // 32px
  '2xl': '3rem',  // 48px
  '3xl': '4rem',  // 64px
  '4xl': '6rem',  // 96px
  '5xl': '8rem',  // 128px
} as const;

// ============================================
// BORDES Y RADIOS
// ============================================

export const borders = {
  // Radios de borde (border-radius)
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  full: '9999px',  // Círculo completo
} as const;

// ============================================
// SOMBRAS
// ============================================

export const shadows = {
  // Sombras sutiles para elementos elevados
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.5)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
  // Sombra especial con acento verde neón
  neon: '0 0 10px rgba(0, 255, 136, 0.3)',
} as const;

// ============================================
// BREAKPOINTS (Responsive)
// ============================================

export const breakpoints = {
  sm: '640px',   // Móvil grande
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop pequeño
  xl: '1280px',  // Desktop
  '2xl': '1536px', // Desktop grande
} as const;

// ============================================
// TRANSICIONES
// ============================================

export const transitions = {
  fast: '150ms ease-in-out',
  normal: '300ms ease-in-out',
  slow: '500ms ease-in-out',
} as const;

// ============================================
// EXPORTACIÓN DE TEMA COMPLETO
// ============================================

export const theme = {
  colors,
  typography,
  spacing,
  borders,
  shadows,
  breakpoints,
  transitions,
} as const;

export default theme;

