# OnExotic - Frontend Web

Frontend de la tienda online OnExotic desarrollado con Next.js 14, React, TypeScript y Tailwind CSS.

## 🎨 Estilo

- **Tema**: Dark/Gótico/Streetwear Premium
- **Colores**: Negro base (#050505), Verde neón (#00FF88), Metálico (#C0C0C0)
- **Tipografías**: Bebas Neue/Oswald (títulos), Inter/Roboto (texto)

## 🚀 Inicio Rápido

npm### Prerrequisitos

- Node.js 18 o superior
- npm o yarn

### Instalación

```bash
cd apps/web
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build de Producción

```bash
npm run build
npm start
```

## 🛠️ Tecnologías

- **Next.js 14+** (App Router)
- **React 18.2+**
- **TypeScript 5.0+**
- **Tailwind CSS 3.3+**
- **PostCSS + Autoprefixer**

## 📁 Estructura del Proyecto

```
apps/web/
├─ src/
│  ├─ app/              # Páginas (Next.js App Router)
│  ├─ components/       # Componentes React (16 componentes)
│  │  ├─ ui/           # Componentes UI base (7)
│  │  ├─ layout/       # Header, Footer, Layout (4)
│  │  └─ shop/         # Componentes de tienda (5)
│  ├─ styles/          # Estilos globales y tema
│  └─ utils/           # Utilidades (formatters, constants, validations)
├─ public/             # Assets estáticos
└─ package.json
```

## 🎯 Características

- ✅ Diseño responsive (mobile-first)
- ✅ 16 componentes reutilizables
- ✅ 10 páginas creadas
- ✅ TypeScript completo
- ✅ Tailwind CSS con tema personalizado
- ✅ Arquitectura modular
- ✅ Accesibilidad básica

## 📝 Notas

- Los datos de productos son mock por ahora (debes reemplazarlos con tus productos)
- Las páginas de carrito, checkout y pedidos son placeholders
- Se conectará con el backend en la siguiente fase

## 📚 Documentación

- `ANALISIS_FRONTEND.md` - Análisis completo del frontend
- `ESTRUCTURA_COMPLETA.md` - Documentación de estructura
- `FRONTEND_PLAN.md` - Plan detallado de desarrollo

