# 🎨 PLAN DE DESARROLLO FRONTEND - ONEXOTIC

> **⚠️ IMPORTANTE**: Este documento trackea específicamente el desarrollo del frontend (página web de marca + UI de pedidos). Para el plan general del proyecto, ver `PROYECTO_PLAN.md`.

---

## 🎯 OBJETIVO

Crear una página web responsive, moderna y atractiva para OnExotic (tienda de ropa réplica y urbana para hombre) con:
- Diseño dark/gótico/streetwear premium
- Inspiración en Psylo Fashion y Dark Cottage
- Totalmente responsive (mobile-first)
- React + Tailwind CSS
- Estructura preparada para conectar con backend

---

## 📊 ESTADO ACTUAL DEL FRONTEND

### ✅ Lo que existe:
- Carpeta `imagenes/` con logos (`logo01.jpeg`, `logo02.jpg`)
- Estructura de proyecto definida en `PROYECTO_PLAN.md`

### ❌ Lo que falta:
- Todo el código frontend
- Componentes UI base
- Layout (Header, Footer)
- Páginas (Home, Productos, etc.)
- Estilos y tema
- Integración con backend (se hará después)

---

## 🎨 PROPUESTA DE ESTILO VISUAL

### Inspiración:
- **Psylo Fashion**: Estilo dark/alternativo pero limpio y profesional, fotos grandes, secciones claras, tipografía seria y moderna
- **Dark Cottage**: Estética gótica/witchy, fondos oscuros, acentos claros, sensación de misterio pero ordenada

### Estilo OnExotic:
- **Vibe**: Streetwear oscuro/gótico premium para hombres jóvenes (18-35)
- **Logo**: Texto "OnExotic" en tipografía gótica 3D
  - Versión 1: Verde brillante sobre negro
  - Versión 2: Metal/plateado sobre negro
- **Isotipo**: Escudo con calavera minimal (blanco/negro), estilo emblema
- **Sensación**: Premium, misterioso, urbano, pero ordenado y profesional

### Resumen del Estilo Visual Propuesto:

**OnExotic** será una web dark/gótica/streetwear con estas características:

1. **Fondos**: Negro casi puro (#050505) como base, con variaciones sutiles para crear profundidad
2. **Tipografía**: 
   - Títulos: Gótica/moderna (Bebas Neue u Oswald) para impacto
   - Texto: Sans-serif limpia (Inter o Roboto) para legibilidad
3. **Acentos**: Verde neón (#00FF88) para CTAs y elementos destacados, gris metálico (#C0C0C0) para detalles
4. **Espaciado**: Generoso, la web debe "respirar" como Psylo y Dark Cottage
5. **Imágenes**: Grandes, con buen contraste, estilo editorial
6. **Estructura**: Secciones verticales claras, grids limpios, navegación intuitiva
7. **Detalles**: Bordes sutiles, efectos hover suaves, iconografía minimal (calavera/escudo como sello)

---

## 🎨 PALETA DE COLORES PROPUESTA

### Colores Base (HEX):

```typescript
// Fondos
background: {
  primary: '#050505',      // Negro casi puro (base)
  secondary: '#0a0a0a',     // Negro ligeramente más claro
  card: '#111111',          // Para cards y secciones
  hover: '#1a1a1a',         // Estados hover
}

// Texto
text: {
  primary: '#FFFFFF',       // Blanco puro (texto principal)
  secondary: '#E5E5E5',     // Gris muy claro (texto secundario)
  muted: '#999999',         // Gris medio (texto deshabilitado)
  inverse: '#050505',       // Texto sobre fondos claros
}

// Acentos
accent: {
  neonGreen: '#00FF88',     // Verde neón (acento principal - logo)
  neonGreenDark: '#00CC6A', // Verde neón oscuro (hover)
  metallic: '#C0C0C0',      // Gris metal/plateado (bordes, detalles)
  metallicDark: '#808080',  // Metal oscuro
}

// Estados
status: {
  success: '#00FF88',       // Verde (éxito)
  error: '#FF4444',         // Rojo (error)
  warning: '#FFAA00',       // Naranja (advertencia)
  info: '#00AAFF',          // Azul (información)
}

// Bordes y líneas
border: {
  primary: '#333333',       // Bordes principales
  secondary: '#1a1a1a',     // Bordes secundarios
  accent: '#00FF88',        // Bordes de acento
  metallic: '#C0C0C0',      // Bordes metálicos
}
```

### Justificación de Colores:
- **#050505 (Negro base)**: Crea la sensación dark/gótica, pero no es completamente negro para evitar fatiga visual
- **#00FF88 (Verde neón)**: Acento vibrante que contrasta con el negro, inspirado en el logo, llama la atención sin ser agresivo
- **#C0C0C0 (Metálico)**: Agrega elegancia premium, usado en bordes y detalles sutiles
- **#FFFFFF (Blanco)**: Máximo contraste para legibilidad en fondos oscuros

---

## 🔤 TIPOGRAFÍAS PROPUESTAS

### Opción Recomendada: Google Fonts

**Para Títulos y Logo:**
```css
font-family: 'Bebas Neue', 'Oswald', sans-serif;
```
- **Bebas Neue**: Condensada, impactante, perfecta para títulos grandes y logo
- **Oswald**: Alternativa más legible, también condensada y moderna
- Uso: Hero titles, section titles, logo text

**Para Texto General:**
```css
font-family: 'Inter', 'Roboto', sans-serif;
```
- **Inter**: Moderna, legible, diseñada para pantallas
- **Roboto**: Alternativa ampliamente usada, muy legible
- Uso: Párrafos, descripciones, navegación, botones

**Alternativa Más Gótica (Opcional):**
```css
/* Solo para logo o títulos muy especiales */
font-family: 'Creepster', 'Nosifer', cursive;
```
- Uso limitado: Solo para el logo "OnExotic" si queremos un look más gótico extremo

### Fallback (System Fonts):
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
```

### Tamaños Base:
- `text-xs`: 0.75rem (12px) - Labels pequeños
- `text-sm`: 0.875rem (14px) - Texto secundario
- `text-base`: 1rem (16px) - Texto principal
- `text-lg`: 1.125rem (18px) - Texto destacado
- `text-xl`: 1.25rem (20px) - Subtítulos
- `text-2xl`: 1.5rem (24px) - Títulos de sección
- `text-3xl`: 1.875rem (30px) - Títulos grandes
- `text-4xl`: 2.25rem (36px) - Hero subtítulo
- `text-5xl`: 3rem (48px) - Hero título
- `text-6xl`: 3.75rem (60px) - Logo grande

### Justificación:
- **Bebas Neue**: Da el impacto visual gótico/moderno que buscamos, sin ser demasiado "Halloween"
- **Inter**: Asegura legibilidad en todos los tamaños, especialmente en móvil
- Combinación: Crea jerarquía clara entre títulos (impactantes) y texto (legible)

---

## 📁 ESTRUCTURA DE ARCHIVOS A CREAR

### Fase 1: Configuración y Tema
```
apps/web/
├─ src/
│  ├─ styles/
│  │  ├─ globals.css           # Estilos globales + Tailwind
│  │  ├─ theme.ts              # Paleta de colores, tipografías, espaciados
│  │  └─ tailwind.config.js    # Configuración de Tailwind
│  └─ ...
```

### Fase 2: Componentes UI Base
```
apps/web/
├─ src/
│  ├─ components/
│  │  └─ ui/
│  │     ├─ Button.tsx         # Botón con variantes
│  │     ├─ Input.tsx          # Input con estados
│  │     ├─ Card.tsx           # Card genérico
│  │     ├─ Badge.tsx          # Badge de estado/categoría
│  │     ├─ Modal.tsx          # Modal reutilizable
│  │     ├─ SectionTitle.tsx   # Título de sección con estilo
│  │     └─ SkullIcon.tsx      # Icono de calavera/escudo
│  └─ ...
```

### Fase 3: Layout
```
apps/web/
├─ src/
│  ├─ components/
│  │  └─ layout/
│  │     ├─ Header.tsx          # Header con logo, menú, carrito
│  │     ├─ Footer.tsx          # Footer con links, sello, redes
│  │     ├─ Navbar.tsx          # Barra de navegación
│  │     └─ Layout.tsx          # Layout principal wrapper
│  └─ ...
```

### Fase 4: Componentes de Tienda
```
apps/web/
├─ src/
│  ├─ components/
│  │  └─ shop/
│  │     ├─ ProductCard.tsx    # Card de producto
│  │     ├─ ProductGrid.tsx    # Grid de productos
│  │     ├─ ProductDetail.tsx  # Detalle de producto
│  │     ├─ FilterTallas.tsx   # Selector de tallas
│  │     ├─ FilterColores.tsx  # Selector de colores
│  │     └─ StockBadge.tsx     # Badge de stock
│  └─ ...
```

### Fase 5: Páginas
```
apps/web/
├─ src/
│  ├─ app/ o pages/
│  │  ├─ (marketing)/
│  │  │  ├─ page.tsx            # Home/Landing
│  │  │  └─ nosotros/
│  │  │     └─ page.tsx        # About/Nosotros
│  │  ├─ (shop)/
│  │  │  ├─ productos/
│  │  │  │  ├─ page.tsx        # Listado de productos
│  │  │  │  └─ [id]/
│  │  │  │     └─ page.tsx     # Detalle de producto
│  │  │  ├─ carrito/
│  │  │  │  └─ page.tsx        # Carrito (placeholder)
│  │  │  ├─ checkout/
│  │  │  │  └─ page.tsx        # Checkout (placeholder)
│  │  │  └─ pedidos/
│  │  │     ├─ page.tsx        # Lista pedidos (placeholder)
│  │  │     └─ [id]/
│  │  │        └─ page.tsx     # Detalle pedido (placeholder)
│  │  └─ (auth)/
│  │     ├─ login/
│  │     │  └─ page.tsx        # Login (placeholder)
│  │     ├─ registro/
│  │     │  └─ page.tsx        # Registro (placeholder)
│  │     └─ recuperar-clave/
│  │        └─ page.tsx        # Recuperar clave (placeholder)
│  └─ ...
```

---

## 🚀 PLAN DE TRABAJO DETALLADO

### 📍 ESTADO GENERAL
- [ ] **FASE 1**: Configuración y Tema
- [ ] **FASE 2**: Componentes UI Base
- [ ] **FASE 3**: Layout (Header, Footer)
- [ ] **FASE 4**: Página Home
- [ ] **FASE 5**: Páginas de Tienda (Listado y Detalle)
- [ ] **FASE 6**: Páginas Placeholder (Carrito, Checkout, Auth, Pedidos)
- [ ] **FASE 7**: Responsive y Ajustes Finales

---

## 📦 FASE 1: CONFIGURACIÓN Y TEMA

**Objetivo**: Configurar Tailwind, definir tema y estilos base.

### 1.1 Configuración de Tailwind
- [x] Verificar que Tailwind está instalado y configurado
- [x] Actualizar `tailwind.config.js` con:
  - [x] Colores personalizados (paleta OnExotic)
  - [x] Tipografías personalizadas
  - [x] Espaciados personalizados
  - [x] Breakpoints responsive
- [x] Configurar `globals.css` con:
  - [x] Reset básico
  - [x] Variables CSS para colores
  - [x] Estilos base (body, html)
  - [x] Utilidades personalizadas

### 1.2 Archivo de Tema
- [x] Crear `src/styles/theme.ts`
  - [x] Exportar paleta de colores completa
  - [x] Exportar tipografías
  - [x] Exportar tamaños y espaciados
  - [x] Comentarios explicativos de decisiones de diseño
- [x] Documentar por qué se eligió cada color
- [x] Documentar por qué se eligió cada tipografía

### 1.3 Assets
- [x] Mover logos a `apps/web/public/imagenes/`
- [ ] Verificar que los logos se pueden importar (se hará cuando inicialicemos Next.js)
- [ ] Preparar estructura para imágenes de productos

**Checkpoint FASE 1**: ✅ Tema definido, Tailwind configurado, estilos base listos

---

## 🧩 FASE 2: COMPONENTES UI BASE

**Objetivo**: Crear componentes reutilizables base con el estilo OnExotic.

### 2.1 Button Component
- [x] Crear `src/components/ui/Button.tsx`
- [x] Variantes:
  - [x] `primary` (verde neón sobre negro)
  - [x] `secondary` (metal sobre negro)
  - [x] `outline` (borde verde neón, fondo transparente)
  - [x] `ghost` (sin borde, solo texto)
- [x] Tamaños: `sm`, `md`, `lg`
- [x] Estados: `default`, `hover`, `active`, `disabled`, `loading`
- [x] Props: `children`, `onClick`, `variant`, `size`, `disabled`, `loading`
- [x] Estilos responsive

### 2.2 Input Component
- [x] Crear `src/components/ui/Input.tsx`
- [x] Tipos: `text`, `email`, `password`, `number`, `search`
- [x] Estados: `default`, `focus`, `error`, `disabled`
- [x] Props: `label`, `placeholder`, `error`, `helperText`
- [x] Estilo dark con borde metálico en focus
- [x] Soporte para iconos izquierda/derecha

### 2.3 Card Component
- [x] Crear `src/components/ui/Card.tsx`
- [x] Variantes: `default`, `hover`, `bordered`
- [x] Secciones opcionales: `header`, `body`, `footer`
- [x] Fondo oscuro con borde sutil
- [x] Soporte para onClick

### 2.4 Badge Component
- [x] Crear `src/components/ui/Badge.tsx`
- [x] Variantes: `default`, `success`, `error`, `warning`, `info`
- [x] Tamaños: `sm`, `md`
- [x] Uso: estados, categorías, etiquetas

### 2.5 Modal Component
- [x] Crear `src/components/ui/Modal.tsx`
- [x] Overlay oscuro con opacidad
- [x] Contenido centrado
- [x] Botón cerrar (X)
- [x] Cerrar al hacer click fuera
- [x] Animación de entrada/salida
- [x] Cerrar con ESC
- [x] Prevenir scroll del body

### 2.6 SectionTitle Component
- [x] Crear `src/components/ui/SectionTitle.tsx`
- [x] Estilo gótico/moderno
- [x] Variantes: `h1`, `h2`, `h3`
- [x] Opción de icono/calavera a la izquierda
- [x] Línea decorativa opcional
- [x] Alineación (left, center, right)

### 2.7 SkullIcon Component
- [x] Crear `src/components/ui/SkullIcon.tsx`
- [x] Icono de calavera/escudo minimal
- [x] Variantes: `small`, `medium`, `large`
- [x] Colores: `white`, `green`, `metallic`

**Checkpoint FASE 2**: ✅ Todos los componentes UI base creados y estilizados

---

## 🏗️ FASE 3: LAYOUT (HEADER, FOOTER)

**Objetivo**: Crear el layout principal con Header y Footer.

### 3.1 Header Component
- [x] Crear `src/components/layout/Header.tsx`
- [x] Estructura:
  - [x] Logo OnExotic (izquierda) - texto gótico
  - [x] Menú de navegación (centro o derecha):
    - [x] Shop
    - [x] Collections
    - [x] About
    - [x] Blog
    - [x] Contact
  - [x] Iconos (derecha):
    - [x] Usuario (si no autenticado: login, si autenticado: perfil)
    - [x] Carrito con contador
- [x] Responsive:
  - [x] Desktop: menú horizontal
  - [x] Móvil: menú hamburguesa
- [x] Estilo: fondo negro, texto blanco, acentos verdes
- [x] Sticky header

### 3.2 Navbar Component
- [x] Crear `src/components/layout/Navbar.tsx`
- [x] Menú de navegación reutilizable
- [x] Estados activos (resaltado con línea verde)
- [x] Menú hamburguesa para móvil (overlay)
- [x] Cierre con click fuera o botón X

### 3.3 Footer Component
- [x] Crear `src/components/layout/Footer.tsx`
- [x] Estructura:
  - [x] Links de navegación (columna 1: Shop)
  - [x] Información (columna 2: About, Blog, Contact, FAQ)
  - [x] Legal (columna 3: Términos, Privacidad, Envíos, Devoluciones)
  - [x] Redes sociales (columna 4: Instagram, Facebook, Twitter)
  - [x] Sello de calavera/escudo (con SkullIcon)
  - [x] Frase de marca
  - [x] Copyright
- [x] Estilo: fondo muy oscuro, texto gris claro
- [x] Responsive: grid apilado en móvil

### 3.4 Layout Component
- [x] Crear `src/components/layout/Layout.tsx`
- [x] Wrapper principal que incluye:
  - [x] Header
  - [x] Contenido principal (children)
  - [x] Footer
- [x] Props para pasar estado (currentPath, cartItemCount, isAuthenticated)
- [x] Exportación centralizada en index.ts

**Checkpoint FASE 3**: ✅ Layout completo con Header y Footer responsive

---

## 🏠 FASE 4: PÁGINA HOME

**Objetivo**: Crear la landing page inspirada en Psylo y Dark Cottage.

### 4.1 Hero Section
- [x] Crear sección hero en `src/app/(marketing)/page.tsx`
- [x] Características:
  - [x] Gradiente oscuro de fondo
  - [x] Logo OnExotic centrado (texto gótico grande)
  - [x] Título corto y potente
  - [x] Subtítulo descriptivo
  - [x] Botón CTA "Shop OnExotic" (verde neón)
- [x] Altura: casi pantalla completa en desktop (min-h-[90vh])
- [x] Responsive: ajustado en móvil

### 4.2 Sección "New Drop / New In"
- [x] Crear sección de productos nuevos
- [x] Título de sección con `SectionTitle`
- [x] Grid de productos (4 columnas desktop, responsive)
- [x] Usar `ProductCard` y `ProductGrid`
- [x] Botón "Ver todos" al final
- [x] Datos mock de productos

### 4.3 Sección "Best Sellers"
- [x] Crear sección de productos más vendidos
- [x] Grid de productos (3 columnas desktop, responsive)
- [x] Usar `ProductCard` y `ProductGrid`
- [x] Datos mock

### 4.4 Sección "Collections"
- [x] Crear sección de colecciones
- [x] Cards grandes de colecciones:
  - [x] Street
  - [x] Gothic
  - [x] Essentials
- [x] Cada card con imagen, título, descripción y link
- [x] Hover effect con Card variant="hover"

### 4.5 Sección "Inside the OnExotic World"
- [x] Crear sección tipo blog/journal
- [x] 3 cards de contenido
- [x] Cada card con:
  - [x] Imagen
  - [x] Título
  - [x] Resumen
  - [x] Link "Leer más"
- [x] Estilo similar a Psylo "Inside the Psylo World"
- [x] Icono SkullIcon en el título

### 4.6 Espaciado y Flujo
- [x] Asegurar buen espaciado entre secciones (section-onxotic)
- [x] Transiciones suaves
- [x] La web debe "respirar"
- [x] Alternancia de fondos (bg-primary y bg-secondary)

### 4.7 Componentes de Shop
- [x] Crear `ProductCard.tsx` con badges, precios, botones
- [x] Crear `ProductGrid.tsx` responsive
- [x] Exportación centralizada en index.ts

**Checkpoint FASE 4**: ✅ Página Home completa con todas las secciones

---

## 🛍️ FASE 5: PÁGINAS DE TIENDA

**Objetivo**: Crear páginas de listado y detalle de productos.

### 5.1 Página Listado de Productos
- [x] Crear `src/app/(shop)/productos/page.tsx`
- [x] Header de página con título
- [x] Filtros funcionales:
  - [x] Búsqueda por texto
  - [x] Filtro por categoría (select)
  - [x] Ordenamiento (precio, nombre, fecha)
- [x] Grid de productos:
  - [x] Usar `ProductGrid.tsx` (ya creado)
  - [x] Responsive: 1 col móvil, 2-3 tablet, 4 desktop
- [x] Contador de resultados
- [x] Usar datos mock

### 5.2 ProductCard Component
- [x] Ya creado en FASE 4
- [x] Estructura completa con badges, precios, botones
- [x] Hover effect
- [x] Link a detalle

### 5.3 Página Detalle de Producto
- [x] Crear `src/app/(shop)/productos/[id]/page.tsx`
- [x] Layout de dos columnas (móvil: apilado):
  - [x] Columna izquierda:
    - [x] Galería de imágenes (principal + thumbnails)
  - [x] Columna derecha:
    - [x] Nombre del producto
    - [x] Precio (con descuento si aplica)
    - [x] Descripción
    - [x] Selector de talla (`FilterTallas.tsx`)
    - [x] Selector de color (`FilterColores.tsx`)
    - [x] Mostrar stock disponible (`StockBadge.tsx`)
    - [x] Selector de cantidad
    - [x] Botón "Agregar al Carrito"
- [x] Breadcrumb
- [x] Información adicional (envío, devoluciones, garantía)

### 5.4 Componentes de Filtros
- [x] Crear `src/components/shop/FilterTallas.tsx`
  - [x] Botones de tallas (S, M, L, XL, etc.)
  - [x] Estado seleccionado
  - [x] Deshabilitar si no hay stock
  - [x] Indicador de stock bajo
  - [x] Mostrar stock de talla seleccionada
- [x] Crear `src/components/shop/FilterColores.tsx`
  - [x] Selector de colores (swatches circulares)
  - [x] Estado seleccionado
  - [x] Deshabilitar si no hay stock
  - [x] Mostrar nombre del color seleccionado
- [x] Crear `src/components/shop/StockBadge.tsx`
  - [x] Mostrar stock disponible
  - [x] Colores según disponibilidad (verde: disponible, amarillo: stock bajo, rojo: agotado)
  - [x] Opción de mostrar número exacto o solo estado

**Checkpoint FASE 5**: ✅ Páginas de tienda completas con datos mock

---

## 📄 FASE 6: PÁGINAS PLACEHOLDER

**Objetivo**: Crear placeholders para páginas que se conectarán después con el backend.

### 6.1 Página Carrito
- [x] Crear `src/app/(shop)/carrito/page.tsx`
- [x] Layout básico:
  - [x] Título "Carrito de Compras"
  - [x] Mensaje placeholder: "El carrito se conectará con el backend"
  - [x] Estructura preparada para items del carrito
  - [x] Botones de acción (placeholder)
- [x] Mantener estilo consistente

### 6.2 Página Checkout
- [x] Crear `src/app/(shop)/checkout/page.tsx`
- [x] Layout básico:
  - [x] Título "Checkout"
  - [x] Formulario de dirección de envío (placeholder, disabled)
  - [x] Resumen del pedido (placeholder)
  - [x] Botón "Realizar Pedido" (disabled)
- [x] Mantener estilo consistente
- [x] Grid responsive (2 columnas desktop, 1 móvil)

### 6.3 Páginas de Autenticación
- [x] Crear `src/app/(auth)/login/page.tsx`
  - [x] Formulario completo (email, password)
  - [x] Checkbox "Recordarme"
  - [x] Link "¿Olvidaste tu contraseña?"
  - [x] Link a registro
  - [x] Estilo dark consistente
- [x] Crear `src/app/(auth)/registro/page.tsx`
  - [x] Formulario completo (nombre, apellido, email, password, confirmar)
  - [x] Links a términos y privacidad
  - [x] Link a login
- [x] Crear `src/app/(auth)/recuperar-clave/page.tsx`
  - [x] Formulario de email
  - [x] Estado de confirmación después de enviar
  - [x] Link de vuelta a login

### 6.4 Páginas de Pedidos
- [x] Crear `src/app/(shop)/pedidos/page.tsx`
  - [x] Título "Mis Pedidos"
  - [x] Mensaje placeholder
  - [x] Breadcrumb
- [x] Crear `src/app/(shop)/pedidos/[id]/page.tsx`
  - [x] Detalle de pedido (placeholder)
  - [x] Breadcrumb
  - [x] Estructura preparada para información completa

### 6.5 Página Nosotros
- [x] Crear `src/app/(marketing)/nosotros/page.tsx`
- [x] Contenido sobre la marca OnExotic:
  - [x] Hero con logo y frase
  - [x] Sección "Nuestra Historia"
  - [x] Sección "Nuestra Misión"
  - [x] Sección "Nuestros Valores" (grid de 3)
- [x] Diseño atractivo con Cards
- [x] SkullIcon en el hero

**Checkpoint FASE 6**: ✅ Todas las páginas placeholder creadas con layouts consistentes

---

## 📱 FASE 7: RESPONSIVE Y AJUSTES FINALES

**Objetivo**: Asegurar que todo sea responsive y hacer ajustes finales.

### 7.1 Testing Responsive
- [x] Probar todas las páginas en:
  - [x] Móvil (320px - 768px) - Todos los componentes usan mobile-first
  - [x] Tablet (768px - 1024px) - Breakpoints configurados
  - [x] Desktop (1024px+) - Layouts adaptativos
- [x] Ajustar breakpoints si es necesario (configurados en tailwind.config.js)
- [x] Verificar que todos los componentes sean responsive (todos creados con responsive)

### 7.2 Ajustes de UI/UX
- [x] Revisar espaciados (section-onxotic, container-onxotic)
- [x] Revisar tipografías (tamaños responsive configurados)
- [x] Revisar colores y contrastes (paleta OnExotic definida)
- [x] Ajustar animaciones/transiciones (transitions configuradas)
- [x] Verificar accesibilidad básica (ARIA labels, focus states)

### 7.3 Optimizaciones
- [x] Configurar Next.js (next.config.js)
- [x] Configurar TypeScript (tsconfig.json)
- [x] Configurar PostCSS (postcss.config.js)
- [x] Crear utilidades (formatters, constants, validations)
- [x] Crear README con instrucciones

### 7.4 Configuración y Archivos Base
- [x] Crear layout root (src/app/layout.tsx)
- [x] Configurar Google Fonts en layout
- [x] Crear package.json con dependencias
- [x] Crear .gitignore
- [x] Crear next.config.js
- [x] Crear tsconfig.json con paths alias (@/*)
- [x] Crear postcss.config.js
- [x] Crear README.md

**Checkpoint FASE 7**: ✅ Frontend completo, responsive y listo para conectar con backend

---

## 📊 PROGRESO GENERAL

**Última actualización**: Enero 2025
**Estado actual**: ✅ Frontend completo - Todas las fases del frontend implementadas

### Resumen de Fases Frontend:
- [x] FASE 1: Configuración y Tema ✅
- [x] FASE 2: Componentes UI Base ✅
- [x] FASE 3: Layout (Header, Footer) ✅
- [x] FASE 4: Página Home ✅
- [x] FASE 5: Páginas de Tienda ✅
- [x] FASE 6: Páginas Placeholder ✅
- [x] FASE 7: Responsive y Ajustes Finales ✅

### Estado Actual del Frontend:
- ✅ **Completado**: Frontend 100% funcional con datos mock
- ✅ **Productos**: 3 productos reales configurados
  - Casaca Rompefrío Acolchada con Capucha (S/ 110)
  - Buzo Casaca Nike (S/ 99)
  - Buzo Baggy Nike (S/ 80)
- ✅ **Precios**: Configurados en soles (S/) en todo el frontend
- ✅ **Carrito**: Funcional con localStorage
- ✅ **Sistema de carrito**: Context API + useCart hook
- ✅ **Páginas**: Home, Productos, Detalle, Carrito, Checkout (placeholder), Auth (placeholders), Pedidos (placeholders)
- ⏳ **Pendiente**: Integración con backend (ver PROYECTO_PLAN.md - FASE 9)

### Nota sobre Imágenes:
- ⚠️ **IMPORTANTE**: Las imágenes de los buzos están en formato `.DNG` (RAW de Adobe)
- Necesitan convertirse a `.jpg` o `.png` para que se muestren en el navegador
- Actualizar rutas en `mockProducts.ts` después de convertir

---

## 🔄 PRÓXIMO PASO: BACKEND

Según `PROYECTO_PLAN.md`, la **FASE 2 (Frontend)** está completada ✅.

**La siguiente fase es FASE 3: Base de Datos y Modelos**

Ver detalles completos en `PROYECTO_PLAN.md` sección "FASE 3: BASE DE DATOS Y MODELOS"

---

## 🔍 ANÁLISIS: QUÉ FALTA PARA COMPLETAR EL PROYECTO

### ✅ LO QUE YA ESTÁ COMPLETADO

#### Frontend (100% completado)
- ✅ **Configuración**: Next.js 16, React 19, TypeScript, Tailwind CSS
- ✅ **Tema OnExotic**: Paleta de colores, tipografías, estilos
- ✅ **16 Componentes UI**: Button, Input, Card, Badge, Modal, SectionTitle, SkullIcon, Header, Footer, Layout, Navbar, ProductCard, ProductGrid, FilterTallas, FilterColores, StockBadge
- ✅ **10 Páginas**: Home, Nosotros, Productos (listado y detalle), Carrito, Checkout, Login, Registro, Recuperar Clave, Pedidos (listado y detalle)
- ✅ **Layout Responsive**: Header sticky, Footer, navegación móvil
- ✅ **Utilidades**: Formatters, constants, validations
- ✅ **Sin datos mock**: Estructura lista para conectar con backend

#### Configuración
- ✅ Next.js 16.0.3 configurado
- ✅ TypeScript 5.7.2 configurado
- ✅ Tailwind CSS 3.4.17 con tema personalizado
- ✅ ESLint configurado (.eslintrc.json)
- ✅ PostCSS y Autoprefixer configurados

---

### ❌ LO QUE FALTA POR HACER

#### 1. Backend (0% completado)
- ❌ **Base de Datos**: Diseñar esquema ER, crear modelos (Prisma/TypeORM)
- ❌ **API REST**: Endpoints para productos, carrito, pedidos, autenticación
- ❌ **Autenticación**: JWT, bcrypt, middleware de auth
- ❌ **Servicios**: Lógica de negocio (productos, carrito, pedidos, pagos)
- ❌ **Validaciones**: DTOs con Zod, validación de datos
- ❌ **Middleware**: Error handling, CORS, rate limiting

#### 2. Integración Frontend-Backend (0% completado)
- ❌ **Servicios API**: Cliente HTTP (axios) para conectar con backend
- ❌ **Contextos React**: AuthContext, CartContext para estado global
- ❌ **Hooks personalizados**: useAuth, useCart, useProducts
- ❌ **Manejo de estado**: Estado de autenticación, carrito persistente
- ❌ **Formularios**: Conectar login, registro, checkout con API
- ❌ **Manejo de errores**: Mostrar errores de API al usuario

#### 3. Funcionalidades Pendientes
- ❌ **Carrito de compras**: Agregar/quitar productos, persistencia
- ❌ **Checkout**: Proceso de compra completo, validación de datos
- ❌ **Pedidos**: Historial de pedidos, detalle de pedido, tracking
- ❌ **Autenticación**: Login, registro, recuperación de contraseña
- ❌ **Perfil de usuario**: Editar perfil, cambiar contraseña
- ❌ **Búsqueda y filtros**: Conectar filtros con API del backend
- ❌ **Stock en tiempo real**: Mostrar stock real desde base de datos

#### 4. Testing y Optimización
- ❌ **Tests unitarios**: Componentes, utilidades
- ❌ **Tests de integración**: Flujos completos (login, compra)
- ❌ **Optimización de imágenes**: Next.js Image optimization
- ❌ **SEO**: Meta tags, sitemap, robots.txt
- ❌ **Performance**: Code splitting, lazy loading

---

## 📋 ESTRUCTURA DE LO QUE FALTA

### FASE 8: BACKEND - BASE DE DATOS Y MODELOS
```
apps/api/
├─ prisma/ (o typeorm/)
│  ├─ schema.prisma (o entities/)
│  │  ├─ User
│  │  ├─ Product
│  │  ├─ Order
│  │  ├─ OrderDetail
│  │  ├─ Payment
│  │  ├─ Cart
│  │  └─ Stock
│  └─ migrations/
├─ src/
│  ├─ models/ (si TypeORM)
│  └─ ...
```

**Tareas**:
- [ ] Diseñar esquema ER completo
- [ ] Crear modelos en Prisma/TypeORM
- [ ] Generar migraciones
- [ ] Seeders de datos iniciales

### FASE 9: BACKEND - API REST
```
apps/api/
├─ src/
│  ├─ controllers/
│  │  ├─ auth.controller.ts
│  │  ├─ products.controller.ts
│  │  ├─ cart.controller.ts
│  │  ├─ orders.controller.ts
│  │  └─ payments.controller.ts
│  ├─ services/
│  │  ├─ auth.service.ts
│  │  ├─ products.service.ts
│  │  ├─ cart.service.ts
│  │  ├─ orders.service.ts
│  │  └─ payments.service.ts
│  ├─ routes/
│  │  ├─ auth.routes.ts
│  │  ├─ products.routes.ts
│  │  ├─ cart.routes.ts
│  │  ├─ orders.routes.ts
│  │  └─ payments.routes.ts
│  ├─ middleware/
│  │  ├─ auth.middleware.ts
│  │  ├─ error.middleware.ts
│  │  └─ validation.middleware.ts
│  ├─ dto/
│  │  ├─ auth.dto.ts
│  │  ├─ product.dto.ts
│  │  ├─ cart.dto.ts
│  │  └─ order.dto.ts
│  └─ utils/
│     ├─ jwt.util.ts
│     └─ bcrypt.util.ts
```

**Tareas**:
- [ ] Configurar Express/Node.js
- [ ] Crear estructura de carpetas (controllers, services, routes)
- [ ] Implementar autenticación (JWT, bcrypt)
- [ ] Endpoints de productos (GET, POST, PUT, DELETE)
- [ ] Endpoints de carrito (GET, POST, PUT, DELETE)
- [ ] Endpoints de pedidos (GET, POST)
- [ ] Endpoints de pagos (POST)
- [ ] Validaciones con Zod
- [ ] Manejo de errores
- [ ] CORS y seguridad

### FASE 10: FRONTEND - INTEGRACIÓN CON BACKEND
```
apps/web/
├─ src/
│  ├─ services/
│  │  ├─ api/
│  │  │  ├─ auth.service.ts
│  │  │  ├─ products.service.ts
│  │  │  ├─ cart.service.ts
│  │  │  └─ orders.service.ts
│  │  └─ apiClient.ts (axios configurado)
│  ├─ context/
│  │  ├─ AuthContext.tsx
│  │  └─ CartContext.tsx
│  ├─ hooks/
│  │  ├─ useAuth.ts
│  │  ├─ useCart.ts
│  │  └─ useProducts.ts
│  └─ types/
│     ├─ auth.types.ts
│     ├─ product.types.ts
│     ├─ cart.types.ts
│     └─ order.types.ts
```

**Tareas**:
- [ ] Configurar axios con base URL
- [ ] Crear servicios API (auth, products, cart, orders)
- [ ] Crear tipos TypeScript para respuestas API
- [ ] Crear AuthContext y CartContext
- [ ] Crear hooks personalizados
- [ ] Conectar formularios de login/registro
- [ ] Conectar página de productos con API
- [ ] Conectar carrito con API
- [ ] Conectar checkout con API
- [ ] Manejo de errores y loading states

### FASE 11: FUNCIONALIDADES COMPLETAS
**Tareas**:
- [ ] Carrito persistente (localStorage + backend)
- [ ] Proceso de checkout completo
- [ ] Historial de pedidos
- [ ] Perfil de usuario
- [ ] Búsqueda y filtros funcionales
- [ ] Stock en tiempo real

### FASE 12: TESTING Y DEPLOYMENT
**Tareas**:
- [ ] Tests unitarios
- [ ] Tests de integración
- [ ] Optimización de performance
- [ ] SEO
- [ ] Deployment (Vercel, Railway, etc.)

---

## 🎯 RESUMEN EJECUTIVO

### Estado Actual
- ✅ **Frontend**: 100% completado (UI, componentes, páginas)
- ❌ **Backend**: 0% completado (falta todo)
- ❌ **Integración**: 0% completado (falta conectar frontend-backend)

### Próximos Pasos Prioritarios
1. **FASE 8**: Crear base de datos y modelos
2. **FASE 9**: Implementar API REST
3. **FASE 10**: Conectar frontend con backend
4. **FASE 11**: Completar funcionalidades
5. **FASE 12**: Testing y deployment

### Tecnologías a Usar en Backend
- **Node.js + Express** (o Fastify)
- **Prisma** (o TypeORM) para ORM
- **PostgreSQL** (o MySQL) para base de datos
- **JWT** para autenticación
- **bcrypt** para hash de contraseñas
- **Zod** para validaciones
- **CORS** para permitir requests del frontend

---

## 📝 NOTAS DE DISEÑO

> Esta sección se usará para anotar decisiones de diseño, referencias y ajustes durante el desarrollo.

### Decisiones de Diseño:
- (Se irán agregando conforme avancemos)

### Referencias:
- Psylo Fashion: https://psylofashion.com
- Dark Cottage: https://darkcottage.com

### Inspiración:
- Estilo dark/gótico pero profesional
- Fotos grandes y espacios que respiran
- Tipografía seria y moderna
- Acentos verdes neón y metálicos

---

---

## 📋 RESUMEN EJECUTIVO - PROPUESTA INICIAL

### 🎨 Estilo Visual Propuesto:

**OnExotic** será una web dark/gótica/streetwear premium con estas características:

1. **Fondos**: Negro casi puro (#050505) como base, con variaciones sutiles para crear profundidad
2. **Tipografía**: 
   - Títulos: Gótica/moderna (Bebas Neue u Oswald) para impacto
   - Texto: Sans-serif limpia (Inter o Roboto) para legibilidad
3. **Acentos**: Verde neón (#00FF88) para CTAs y elementos destacados, gris metálico (#C0C0C0) para detalles
4. **Espaciado**: Generoso, la web debe "respirar" como Psylo y Dark Cottage
5. **Imágenes**: Grandes, con buen contraste, estilo editorial
6. **Estructura**: Secciones verticales claras, grids limpios, navegación intuitiva
7. **Detalles**: Bordes sutiles, efectos hover suaves, iconografía minimal (calavera/escudo como sello)

### 🎨 Paleta de Colores (HEX):

**Fondos:**
- `#050505` - Negro base (principal)
- `#0a0a0a` - Negro secundario
- `#111111` - Cards y secciones
- `#1a1a1a` - Estados hover

**Texto:**
- `#FFFFFF` - Blanco (principal)
- `#E5E5E5` - Gris claro (secundario)
- `#999999` - Gris medio (muted)

**Acentos:**
- `#00FF88` - Verde neón (principal)
- `#00CC6A` - Verde neón oscuro (hover)
- `#C0C0C0` - Metálico/plateado
- `#808080` - Metálico oscuro

**Estados:**
- `#00FF88` - Éxito
- `#FF4444` - Error
- `#FFAA00` - Advertencia
- `#00AAFF` - Información

### 🔤 Tipografías Sugeridas:

**Títulos y Logo:**
- `'Bebas Neue'` o `'Oswald'` (Google Fonts)
- Uso: Hero, section titles, logo text

**Texto General:**
- `'Inter'` o `'Roboto'` (Google Fonts)
- Uso: Párrafos, navegación, descripciones

### 📁 Lista de Archivos y Componentes para Layout y Home:

#### Fase 1: Configuración y Tema
1. `src/styles/theme.ts` - Paleta de colores, tipografías, espaciados
2. `src/styles/globals.css` - Estilos globales + Tailwind
3. `tailwind.config.js` - Configuración de Tailwind con tema OnExotic

#### Fase 2: Componentes UI Base
4. `src/components/ui/Button.tsx` - Botón con variantes (primary, secondary, outline)
5. `src/components/ui/Input.tsx` - Input con estados
6. `src/components/ui/Card.tsx` - Card genérico
7. `src/components/ui/Badge.tsx` - Badge de estado/categoría
8. `src/components/ui/Modal.tsx` - Modal reutilizable
9. `src/components/ui/SectionTitle.tsx` - Título de sección con estilo gótico
10. `src/components/ui/SkullIcon.tsx` - Icono de calavera/escudo

#### Fase 3: Layout
11. `src/components/layout/Header.tsx` - Header con logo, menú, carrito
12. `src/components/layout/Navbar.tsx` - Barra de navegación (si se separa)
13. `src/components/layout/Footer.tsx` - Footer con links, sello, redes
14. `src/components/layout/Layout.tsx` - Layout principal wrapper

#### Fase 4: Página Home
15. `src/app/(marketing)/page.tsx` - Página Home principal
16. `src/components/shop/ProductCard.tsx` - Card de producto (para secciones del home)
17. `src/components/shop/ProductGrid.tsx` - Grid de productos (opcional, para home)

**Estructura de la Home:**
- Hero Section (pantalla casi completa)
- Sección "New Drop / New In" (grid horizontal)
- Sección "Best Sellers" (grid 2-3 columnas)
- Sección "Collections" (cards grandes)
- Sección "Inside the OnExotic World" (2-3 cards tipo blog)

---

## ✅ PRÓXIMOS PASOS

1. **Revisar y aprobar** esta propuesta de estilo, paleta y estructura
2. **Confirmar** si se procede con la implementación
3. **Comenzar** con FASE 1 (Configuración y Tema)
4. **Seguir** el plan paso a paso marcando tareas completadas

---

## 🚀 ESTRUCTURA DE GRAN MEJORA DEL FRONTEND - PLAN PROFESIONAL

> **Fecha de análisis**: 2025-01-XX  
> **Objetivo**: Elevar el frontend a nivel profesional con mejoras en UX, accesibilidad, performance, SEO y código.  
> **⚠️ ESTADO**: Las siguientes fases (8-15) están planificadas pero **TODAVÍA NO ESTÁN DISPONIBLES**. Se implementarán en el futuro según prioridades.

---

### 📊 ANÁLISIS DEL ESTADO ACTUAL

#### ✅ **Fortalezas Actuales:**
- ✅ Estructura de componentes bien organizada
- ✅ Tema consistente y bien definido
- ✅ Responsive design implementado
- ✅ Componentes UI base funcionales
- ✅ TypeScript configurado correctamente
- ✅ Next.js 16 con App Router
- ✅ Sin datos mock (listo para backend)

#### ⚠️ **Áreas de Mejora Identificadas:**

1. **Accesibilidad (A11y)**
   - ❌ Falta `aria-live` para anuncios dinámicos
   - ❌ Falta `aria-describedby` en inputs con errores
   - ❌ Falta `skip to main content` link
   - ❌ Falta manejo de focus trap en modales
   - ❌ Falta indicadores de carga para screen readers
   - ⚠️ Algunos botones sin `aria-label` descriptivos

2. **Loading States & Error Handling**
   - ❌ No hay componentes de loading (skeleton, spinners)
   - ❌ No hay manejo de errores visual (ErrorBoundary, toast notifications)
   - ❌ No hay estados de "empty state" mejorados
   - ❌ No hay feedback visual durante operaciones asíncronas

3. **Performance**
   - ⚠️ Falta lazy loading de imágenes
   - ⚠️ Falta code splitting por rutas
   - ⚠️ Falta optimización de fuentes (font-display)
   - ❌ No hay prefetching de rutas críticas
   - ❌ No hay memoización de componentes pesados

4. **SEO & Metadata**
   - ❌ Falta metadata dinámica por página
   - ❌ Falta Open Graph tags
   - ❌ Falta Twitter Cards
   - ❌ Falta structured data (JSON-LD)
   - ❌ Falta sitemap.xml
   - ❌ Falta robots.txt

5. **UX/UI Mejoras**
   - ❌ Falta animaciones de transición entre páginas
   - ❌ Falta feedback visual en interacciones (toast, snackbar)
   - ❌ Falta breadcrumbs mejorados
   - ❌ Falta paginación/infinite scroll en productos
   - ❌ Falta filtros avanzados (precio, talla, color)
   - ❌ Falta comparador de productos
   - ❌ Falta wishlist/favoritos

6. **Código & Arquitectura**
   - ⚠️ Algunos componentes pueden ser más reutilizables
   - ❌ Falta validación de formularios con Zod
   - ❌ Falta manejo centralizado de errores
   - ❌ Falta logging/analytics
   - ❌ Falta tests unitarios
   - ⚠️ Algunos componentes tienen lógica que debería estar en hooks

7. **Internacionalización (i18n)**
   - ❌ Todo está hardcodeado en español
   - ❌ No hay soporte para múltiples idiomas
   - ❌ No hay formato de fechas/números por locale

---

### 🎯 PLAN DE MEJORAS PROFESIONALES

#### **FASE 8: MEJORAS DE ACCESIBILIDAD (A11y)**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🔴 ALTA  
**Tiempo estimado**: 2-3 días

**Tareas:**
- [ ] Agregar `skip to main content` link en Layout
- [ ] Mejorar `aria-labels` en todos los componentes interactivos
- [ ] Agregar `aria-describedby` en Input con errores
- [ ] Implementar focus trap en Modal
- [ ] Agregar `aria-live` regions para anuncios dinámicos
- [ ] Mejorar navegación por teclado (Tab, Enter, Esc)
- [ ] Agregar indicadores de carga para screen readers
- [ ] Verificar contraste de colores (WCAG AA mínimo)
- [ ] Agregar `role` y `aria-*` attributes donde falten
- [ ] Testing con screen reader (NVDA/JAWS)

**Archivos a crear/modificar:**
```
apps/web/src/
├─ components/
│  ├─ ui/
│  │  ├─ SkipToContent.tsx          # Nuevo
│  │  ├─ LoadingSpinner.tsx          # Nuevo
│  │  └─ ErrorBoundary.tsx           # Nuevo
│  └─ layout/
│     └─ Layout.tsx                  # Modificar (agregar skip link)
├─ hooks/
│  ├─ useFocusTrap.ts                # Nuevo
│  └─ useAriaLive.ts                  # Nuevo
└─ utils/
   └─ a11y.ts                         # Nuevo (utilidades de accesibilidad)
```

---

#### **FASE 9: LOADING STATES & ERROR HANDLING**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🔴 ALTA  
**Tiempo estimado**: 2-3 días

**Tareas:**
- [ ] Crear componente `LoadingSpinner` reutilizable
- [ ] Crear componente `Skeleton` para placeholders
- [ ] Crear componente `ErrorBoundary` para errores de React
- [ ] Crear componente `Toast` / `Snackbar` para notificaciones
- [ ] Crear componente `EmptyState` mejorado
- [ ] Agregar loading states en páginas (productos, carrito, checkout)
- [ ] Agregar error handling en formularios
- [ ] Agregar retry logic para operaciones fallidas
- [ ] Crear hook `useToast` para manejar notificaciones

**Archivos a crear:**
```
apps/web/src/
├─ components/
│  ├─ ui/
│  │  ├─ LoadingSpinner.tsx         # Nuevo
│  │  ├─ Skeleton.tsx                # Nuevo
│  │  ├─ ErrorBoundary.tsx           # Nuevo
│  │  ├─ Toast.tsx                    # Nuevo
│  │  ├─ ToastContainer.tsx           # Nuevo
│  │  └─ EmptyState.tsx              # Nuevo
├─ hooks/
│  ├─ useToast.ts                     # Nuevo
│  └─ useAsync.ts                     # Nuevo (para operaciones async)
└─ context/
   └─ ToastContext.tsx                # Nuevo
```

---

#### **FASE 10: PERFORMANCE & OPTIMIZACIÓN**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🟡 MEDIA  
**Tiempo estimado**: 2-3 días

**Tareas:**
- [ ] Implementar lazy loading de imágenes (Next.js Image)
- [ ] Agregar `loading="lazy"` en imágenes no críticas
- [ ] Implementar code splitting por rutas
- [ ] Optimizar fuentes (font-display: swap)
- [ ] Agregar prefetching de rutas críticas
- [ ] Memoizar componentes pesados (React.memo, useMemo)
- [ ] Optimizar re-renders innecesarios
- [ ] Agregar service worker para cache (PWA opcional)
- [ ] Optimizar bundle size (tree shaking, análisis)

**Archivos a modificar:**
```
apps/web/src/
├─ app/
│  └─ layout.tsx                      # Modificar (font-display)
├─ components/
│  └─ shop/
│     └─ ProductCard.tsx              # Modificar (memo, lazy image)
└─ next.config.js                     # Modificar (optimizaciones)
```

---

#### **FASE 11: SEO & METADATA**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🟡 MEDIA  
**Tiempo estimado**: 2-3 días

**Tareas:**
- [ ] Crear metadata dinámica por página
- [ ] Agregar Open Graph tags
- [ ] Agregar Twitter Cards
- [ ] Agregar structured data (JSON-LD) para productos
- [ ] Crear sitemap.xml dinámico
- [ ] Crear robots.txt
- [ ] Agregar canonical URLs
- [ ] Optimizar títulos y descripciones
- [ ] Agregar alt text descriptivo en todas las imágenes

**Archivos a crear/modificar:**
```
apps/web/src/
├─ app/
│  ├─ layout.tsx                      # Modificar (metadata base)
│  ├─ (marketing)/
│  │  ├─ page.tsx                     # Modificar (metadata)
│  │  └─ nosotros/page.tsx           # Modificar (metadata)
│  └─ (shop)/
│     └─ productos/
│        ├─ page.tsx                  # Modificar (metadata)
│        └─ [id]/page.tsx             # Modificar (metadata dinámica)
├─ public/
│  ├─ sitemap.xml                     # Nuevo (o generar dinámicamente)
│  └─ robots.txt                      # Nuevo
└─ utils/
   └─ seo.ts                           # Nuevo (utilidades SEO)
```

---

#### **FASE 12: UX/UI MEJORAS AVANZADAS**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🟢 BAJA (pero importante)  
**Tiempo estimado**: 4-5 días

**Tareas:**
- [ ] Agregar animaciones de transición entre páginas (framer-motion)
- [ ] Crear componente `Breadcrumbs` mejorado
- [ ] Implementar paginación en listado de productos
- [ ] Agregar filtros avanzados (precio, talla, color, marca)
- [ ] Crear componente `ProductComparison` (comparador)
- [ ] Implementar wishlist/favoritos (localStorage + backend después)
- [ ] Agregar animaciones de micro-interacciones
- [ ] Mejorar feedback visual en todas las interacciones
- [ ] Agregar tooltips informativos
- [ ] Crear componente `ImageGallery` mejorado para productos

**Archivos a crear:**
```
apps/web/src/
├─ components/
│  ├─ ui/
│  │  ├─ Breadcrumbs.tsx              # Nuevo
│  │  ├─ Pagination.tsx               # Nuevo
│  │  ├─ Tooltip.tsx                   # Nuevo
│  │  └─ Transition.tsx                # Nuevo (wrapper para animaciones)
│  ├─ shop/
│  │  ├─ ProductFilters.tsx           # Nuevo (filtros avanzados)
│  │  ├─ ProductComparison.tsx        # Nuevo
│  │  ├─ ImageGallery.tsx              # Nuevo
│  │  └─ WishlistButton.tsx            # Nuevo
└─ hooks/
   ├─ usePagination.ts                 # Nuevo
   └─ useWishlist.ts                   # Nuevo
```

---

#### **FASE 13: VALIDACIÓN & MANEJO DE FORMULARIOS**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🔴 ALTA  
**Tiempo estimado**: 2 días

**Tareas:**
- [ ] Instalar y configurar Zod
- [ ] Crear schemas de validación para todos los formularios
- [ ] Integrar validación en componentes Input
- [ ] Agregar validación en tiempo real
- [ ] Crear hook `useForm` personalizado
- [ ] Mejorar mensajes de error
- [ ] Agregar validación de contraseñas (fuerza, match)
- [ ] Validar emails con regex mejorado

**Archivos a crear/modificar:**
```
apps/web/src/
├─ schemas/
│  ├─ auth.schema.ts                  # Nuevo
│  ├─ product.schema.ts                # Nuevo
│  └─ checkout.schema.ts              # Nuevo
├─ hooks/
│  └─ useForm.ts                       # Nuevo
└─ components/
   └─ ui/
      └─ Input.tsx                     # Modificar (integración Zod)
```

---

#### **FASE 14: INTERNACIONALIZACIÓN (i18n)**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🟢 BAJA (futuro)  
**Tiempo estimado**: 3-4 días

**Tareas:**
- [ ] Instalar y configurar next-intl o react-i18next
- [ ] Extraer todos los textos a archivos de traducción
- [ ] Crear estructura de carpetas para traducciones
- [ ] Implementar cambio de idioma
- [ ] Formatear fechas y números por locale
- [ ] Agregar soporte para inglés (mínimo)

**Archivos a crear:**
```
apps/web/src/
├─ i18n/
│  ├─ config.ts                        # Nuevo
│  ├─ locales/
│  │  ├─ es/
│  │  │  └─ common.json                # Nuevo
│  │  └─ en/
│  │     └─ common.json                # Nuevo
└─ ... (modificar todos los componentes)
```

---

#### **FASE 15: TESTING**

**⚠️ ESTADO**: ⏳ **TODAVÍA NO DISPONIBLE** - Pendiente de implementación  
**Prioridad**: 🟡 MEDIA  
**Tiempo estimado**: 3-4 días

**Tareas:**
- [ ] Configurar Jest + React Testing Library
- [ ] Escribir tests unitarios para componentes UI
- [ ] Escribir tests de integración para flujos críticos
- [ ] Agregar tests de accesibilidad
- [ ] Configurar coverage reports
- [ ] Agregar tests E2E con Playwright (opcional)

**Archivos a crear:**
```
apps/web/
├─ __tests__/
│  ├─ components/
│  │  └─ ui/
│  │     ├─ Button.test.tsx            # Nuevo
│  │     └─ Input.test.tsx             # Nuevo
└─ jest.config.js                      # Nuevo
```

---

### 📋 PRIORIZACIÓN DE MEJORAS

#### **🔴 PRIORIDAD ALTA (Hacer primero):**
1. **FASE 8**: Accesibilidad (A11y) - Crítico para usuarios
2. **FASE 9**: Loading States & Error Handling - Mejora UX inmediata
3. **FASE 13**: Validación de Formularios - Seguridad y UX

#### **🟡 PRIORIDAD MEDIA (Hacer después):**
4. **FASE 10**: Performance - Importante pero no bloqueante
5. **FASE 11**: SEO - Importante para visibilidad
6. **FASE 15**: Testing - Calidad de código

#### **🟢 PRIORIDAD BAJA (Nice to have):**
7. **FASE 12**: UX/UI Avanzadas - Mejoras incrementales
8. **FASE 14**: Internacionalización - Si hay demanda

---

### 🎯 CHECKLIST DE MEJORAS PROFESIONALES

#### **Accesibilidad**
- [ ] Skip to main content link
- [ ] ARIA labels completos
- [ ] Focus trap en modales
- [ ] Navegación por teclado completa
- [ ] Contraste WCAG AA
- [ ] Screen reader testing

#### **Loading & Errors**
- [ ] Loading spinners
- [ ] Skeleton loaders
- [ ] Error boundaries
- [ ] Toast notifications
- [ ] Empty states mejorados
- [ ] Retry logic

#### **Performance**
- [ ] Lazy loading imágenes
- [ ] Code splitting
- [ ] Font optimization
- [ ] Memoización
- [ ] Bundle optimization

#### **SEO**
- [ ] Metadata dinámica
- [ ] Open Graph
- [ ] Structured data
- [ ] Sitemap
- [ ] Robots.txt

#### **UX/UI**
- [ ] Animaciones suaves
- [ ] Breadcrumbs
- [ ] Paginación
- [ ] Filtros avanzados
- [ ] Feedback visual

#### **Código**
- [ ] Validación Zod
- [ ] Hooks personalizados
- [ ] Tests unitarios
- [ ] Error handling centralizado

---

### 📝 NOTAS DE IMPLEMENTACIÓN

1. **Orden recomendado**: Seguir las fases en orden de prioridad
2. **Testing continuo**: Probar cada mejora antes de continuar
3. **Documentación**: Documentar cambios importantes
4. **Breaking changes**: Evitar cambios que rompan funcionalidad existente
5. **Performance monitoring**: Medir impacto de cada mejora

---

**🎯 RECORDATORIO**: Este documento trackea específicamente el desarrollo del frontend. El plan general del proyecto está en `PROYECTO_PLAN.md`.

