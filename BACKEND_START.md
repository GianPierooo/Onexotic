# 🚀 GUÍA PASO A PASO: INICIO DEL BACKEND

> **Guía detallada y específica** para implementar el backend del sistema de gestión de pedidos OnExotic desde cero.

**Fecha de creación**: $(date)  
**Basado en**: `PROYECTO_PLAN.md` (modelo consolidado)  
**Stack**: Node.js + Express + TypeScript + Prisma + PostgreSQL

---

## 📋 TABLA DE CONTENIDOS

1. [Contexto y Estado Actual](#contexto-y-estado-actual)
2. [Requisitos Previos](#requisitos-previos)
3. [PASO 1: Configuración Inicial del Proyecto](#paso-1-configuración-inicial-del-proyecto)
4. [PASO 2: Configuración de PostgreSQL](#paso-2-configuración-de-postgresql)
5. [PASO 3: Configuración de Prisma](#paso-3-configuración-de-prisma)
6. [PASO 4: Crear Modelos del Esquema](#paso-4-crear-modelos-del-esquema)
7. [PASO 5: Migraciones y Base de Datos](#paso-5-migraciones-y-base-de-datos)
8. [PASO 6: Estructura Base del Backend](#paso-6-estructura-base-del-backend)
9. [PASO 7: Módulo Auth/Usuarios](#paso-7-módulo-authusuarios)
10. [PASO 8: Módulo Products](#paso-8-módulo-products)
11. [PASO 9: Módulo Cart](#paso-9-módulo-cart)
12. [PASO 10: Módulo Orders](#paso-10-módulo-orders)
13. [PASO 11: Módulo Payments](#paso-11-módulo-payments)
14. [PASO 12: Módulo Shipping](#paso-12-módulo-shipping)
15. [Checkpoints y Validaciones](#checkpoints-y-validaciones)

---

## 📍 CONTEXTO Y ESTADO ACTUAL

### ✅ Lo que ya existe:
- **Frontend completo** en `apps/web/`
  - Next.js 16, React 19, TypeScript
  - Páginas implementadas: Home, Productos, Detalle, Carrito, Checkout, Pedidos
  - Carrito funcional con localStorage (mock)
  - 3 productos reales con precios en soles (S/)

### ❌ Lo que falta:
- **Backend**: NO EXISTE - Por crear desde cero
- **Base de Datos**: PostgreSQL elegida - Por configurar
- **ORM**: Prisma elegido (recomendado) - Por configurar

### 🎯 Objetivo:
Crear backend completo con arquitectura en capas (Controller → Service → Repository) para:
- Autenticación (registro, login, recuperación de contraseña)
- Catálogo de productos y gestión de stock
- Carrito persistente (invitado + autenticado)
- Órdenes de pedido
- Pagos (simulado)
- Envíos y tracking

---

## ✅ REQUISITOS PREVIOS

Antes de comenzar, asegúrate de tener instalado:

- [ ] **Node.js** v18+ (verificar: `node --version`)
- [ ] **npm** o **yarn** (verificar: `npm --version`)
- [ ] **PostgreSQL** v14+ (verificar: `psql --version`)
  - Local o servicio cloud (Supabase, Railway, Neon, etc.)
- [ ] **Git** (verificar: `git --version`)
- [ ] Editor de código (VS Code recomendado)

**Ubicación actual**: Estamos en la raíz del proyecto `onexotic/`

---

## 🏗️ PASO 1: CONFIGURACIÓN INICIAL DEL PROYECTO

### 1.1 Crear estructura de carpetas del backend

En la raíz del proyecto (`onexotic/`), ejecutar:

```bash
# Crear estructura de carpetas del backend
mkdir -p apps/api/src/{config,modules/{auth,users,products,cart,orders,payments,shipping},db/{migrations,seed},middlewares,utils}
mkdir -p apps/api/tests/{unit,integration}
mkdir -p docs/diagramas
```

**Estructura creada**:
```
apps/api/
├─ src/
│  ├─ config/
│  ├─ modules/
│  │  ├─ auth/
│  │  ├─ users/
│  │  ├─ products/
│  │  ├─ cart/
│  │  ├─ orders/
│  │  ├─ payments/
│  │  └─ shipping/
│  ├─ db/
│  │  ├─ migrations/
│  │  └─ seed/
│  ├─ middlewares/
│  └─ utils/
├─ tests/
│  ├─ unit/
│  └─ integration/
└─ docs/diagramas/
```

### 1.2 Inicializar proyecto Node.js

```bash
# Navegar a la carpeta del backend
cd apps/api

# Inicializar package.json
npm init -y
```

### 1.3 Instalar dependencias base

```bash
# Dependencias de producción
npm install express cors dotenv
npm install @prisma/client
npm install jsonwebtoken bcrypt
npm install zod

# Dependencias de desarrollo
npm install -D typescript @types/node @types/express @types/cors
npm install -D @types/jsonwebtoken @types/bcrypt
npm install -D ts-node nodemon
npm install -D prisma
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D prettier eslint
```

### 1.4 Configurar TypeScript

Crear archivo `apps/api/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "allowSyntheticDefaultImports": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

### 1.5 Configurar scripts en package.json

Editar `apps/api/package.json` y agregar:

```json
{
  "scripts": {
    "dev": "nodemon --exec ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node src/db/seed/seed.ts",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix"
  }
}
```

### 1.6 Configurar .gitignore

Crear archivo `apps/api/.gitignore`:

```
# Dependencias
node_modules/
package-lock.json
yarn.lock

# Build
dist/
build/

# Variables de entorno
.env
.env.local
.env.*.local

# Logs
logs/
*.log
npm-debug.log*

# Prisma
prisma/migrations/

# Editor
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

✅ **Checkpoint PASO 1**: Estructura de carpetas creada, dependencias instaladas, TypeScript configurado

---

## 🗄️ PASO 2: CONFIGURACIÓN DE POSTGRESQL

### 2.1 Instalar PostgreSQL (si no está instalado)

**Opción A: PostgreSQL Local**

**Windows**:
- Descargar desde: https://www.postgresql.org/download/windows/
- O usar instalador con PostgreSQL Stack Builder
- Durante instalación, recordar la contraseña del usuario `postgres`

**macOS**:
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Linux (Ubuntu/Debian)**:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Opción B: Servicio Cloud (Recomendado para desarrollo)**

- **Supabase**: https://supabase.com (gratis)
- **Railway**: https://railway.app (gratis con límites)
- **Neon**: https://neon.tech (gratis)

### 2.2 Crear base de datos

**Si usas PostgreSQL local**:

```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE onexotic_db;

# Crear usuario (opcional)
CREATE USER onexotic_user WITH PASSWORD 'tu_password_seguro';

# Dar permisos
GRANT ALL PRIVILEGES ON DATABASE onexotic_db TO onexotic_user;

# Salir
\q
```

**Si usas servicio cloud**: Copiar la connection string que te proporcionan.

### 2.3 Verificar conexión

```bash
# Probar conexión local
psql -U postgres -d onexotic_db

# Si funciona, salir
\q
```

✅ **Checkpoint PASO 2**: PostgreSQL instalado y configurado, base de datos creada

---

## 🔧 PASO 3: CONFIGURACIÓN DE PRISMA

### 3.1 Inicializar Prisma

```bash
# Asegúrate de estar en apps/api
cd apps/api

# Inicializar Prisma
npx prisma init
```

Esto creará:
- `prisma/schema.prisma` - Esquema de la base de datos
- `.env` - Variables de entorno

### 3.2 Configurar variables de entorno

Editar archivo `apps/api/.env`:

```env
# Database
DATABASE_URL="postgresql://usuario:password@localhost:5432/onexotic_db?schema=public"

# JWT
JWT_SECRET="tu_secret_key_muy_segura_minimo_32_caracteres_1234567890"
JWT_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN="http://localhost:3000"
```

**⚠️ IMPORTANTE**: 
- Reemplazar `usuario:password@localhost:5432/onexotic_db` con tus credenciales
- Si usas servicio cloud, usar la connection string que te dieron
- `JWT_SECRET` debe ser una cadena aleatoria segura (mínimo 32 caracteres)

### 3.3 Configurar schema.prisma

Editar archivo `apps/api/prisma/schema.prisma`:

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

✅ **Checkpoint PASO 3**: Prisma inicializado, variables de entorno configuradas

---

## 📊 PASO 4: CREAR MODELOS DEL ESQUEMA

### 4.1 Definir todos los modelos

Editar `apps/api/prisma/schema.prisma` y agregar TODOS los modelos según el modelo consolidado:

```prisma
// ============================================
// MODELO DE DATOS CONSOLIDADO
// Basado en Práctica 2 y PROYECTO_PLAN.md
// ============================================

// ============================================
// 1. USUARIO
// ============================================
model Usuario {
  id           String   @id @default(uuid())
  email        String   @unique
  password     String   // Hasheado con bcrypt
  nombre       String
  apellido     String
  telefono     String?
  direccion    String?
  rol          Rol      @default(CLIENTE)
  activo       Boolean  @default(true)
  fechaCreacion DateTime @default(now())
  
  // Relaciones
  carritos     Carrito[]
  pedidos      Pedido[]
  
  @@map("usuarios")
}

enum Rol {
  CLIENTE
  ADMINISTRADOR
}

// ============================================
// 2. PRODUCTO
// ============================================
model Producto {
  id           String   @id @default(uuid())
  nombre       String
  descripcion  String?  @db.Text
  precio       Decimal  @db.Decimal(10, 2)
  categoria    String
  marca        String
  imagenUrl    String?  @map("imagen_url")
  activo       Boolean  @default(true)
  fechaCreacion DateTime @default(now()) @map("fecha_creacion")
  
  // Relaciones
  variantes    VarianteProducto[]
  
  @@map("productos")
}

// ============================================
// 3. VARIANTE_PRODUCTO
// ============================================
model VarianteProducto {
  id           String   @id @default(uuid())
  productoId   String   @map("producto_id")
  talla        String
  color        String
  stock        Int      @default(0)
  imagenUrl    String?  @map("imagen_url")
  activo       Boolean  @default(true)
  
  // Relaciones
  producto     Producto @relation(fields: [productoId], references: [id], onDelete: Cascade)
  itemsCarrito ItemCarrito[]
  detallesPedido DetallePedido[]
  
  @@unique([productoId, talla, color])
  @@map("variantes_producto")
}

// ============================================
// 4. CARRITO (Estado Temporal - Independiente)
// ============================================
model Carrito {
  id                String   @id @default(uuid())
  usuarioId         String?  @map("usuario_id")
  sessionId         String?  @map("session_id") // Para invitados
  fechaCreacion     DateTime @default(now()) @map("fecha_creacion")
  fechaActualizacion DateTime @updatedAt @map("fecha_actualizacion")
  
  // Relaciones
  usuario           Usuario?  @relation(fields: [usuarioId], references: [id], onDelete: Cascade)
  items             ItemCarrito[]
  
  @@unique([usuarioId])
  @@unique([sessionId])
  @@map("carritos")
}

// ============================================
// 5. ITEM_CARRITO
// ============================================
model ItemCarrito {
  id                  String   @id @default(uuid())
  carritoId           String   @map("carrito_id")
  varianteProductoId  String   @map("variante_producto_id")
  cantidad            Int      @default(1)
  
  // Relaciones
  carrito             Carrito          @relation(fields: [carritoId], references: [id], onDelete: Cascade)
  varianteProducto    VarianteProducto @relation(fields: [varianteProductoId], references: [id])
  
  @@unique([carritoId, varianteProductoId])
  @@map("items_carrito")
}

// ============================================
// 6. PEDIDO (Orden Confirmada)
// ============================================
model Pedido {
  id                String      @id @default(uuid())
  usuarioId         String      @map("usuario_id")
  codigoPedido      String      @unique @map("codigo_pedido") // Ej: "PED-2024-001234"
  estado            EstadoPedido @default(PENDIENTE)
  subtotal          Decimal     @db.Decimal(10, 2)
  costoEnvio        Decimal     @default(0) @db.Decimal(10, 2) @map("costo_envio")
  impuestos         Decimal     @default(0) @db.Decimal(10, 2) // IGV 18%
  total             Decimal     @db.Decimal(10, 2)
  direccionEnvio    String      @db.Text @map("direccion_envio")
  notas             String?     @db.Text
  fechaCreacion     DateTime    @default(now()) @map("fecha_creacion")
  fechaActualizacion DateTime   @updatedAt @map("fecha_actualizacion")
  
  // Relaciones
  usuario           Usuario         @relation(fields: [usuarioId], references: [id])
  detalles          DetallePedido[]
  pago              Pago?
  envio             Envio?
  
  @@map("pedidos")
}

enum EstadoPedido {
  PENDIENTE
  PAGADO
  EN_PREPARACION
  ENVIADO
  ENTREGADO
  CANCELADO
}

// ============================================
// 7. DETALLE_PEDIDO (con Snapshots)
// ============================================
model DetallePedido {
  id                String   @id @default(uuid())
  pedidoId          String   @map("pedido_id")
  varianteProductoId String  @map("variante_producto_id")
  cantidad          Int
  precioUnitario    Decimal  @db.Decimal(10, 2) @map("precio_unitario") // Snapshot
  subtotal          Decimal  @db.Decimal(10, 2)
  
  // Snapshots (por si cambia el producto después)
  nombreProducto    String   @map("nombre_producto") // Snapshot
  talla             String   // Snapshot
  color             String   // Snapshot
  
  // Relaciones
  pedido            Pedido          @relation(fields: [pedidoId], references: [id], onDelete: Cascade)
  varianteProducto  VarianteProducto @relation(fields: [varianteProductoId], references: [id])
  
  @@map("detalles_pedido")
}

// ============================================
// 8. PAGO (Se crea solo al confirmar pedido)
// ============================================
model Pago {
  id                        String      @id @default(uuid())
  pedidoId                  String      @unique @map("pedido_id")
  metodoPago                MetodoPago  @map("metodo_pago")
  monto                     Decimal     @db.Decimal(10, 2)
  estado                    EstadoPago  @default(PENDIENTE)
  fechaCreacion             DateTime    @default(now()) @map("fecha_creacion")
  fechaPago                 DateTime?   @map("fecha_pago")
  transaccionId             String?     @map("transaccion_id")
  codigoAutorizacion        String?     @map("codigo_autorizacion")
  proveedorPago             String?     @map("proveedor_pago")
  datosTarjetaEnmascarados  String?     @map("datos_tarjeta_enmascarados") // Últimos 4 dígitos
  
  // Relaciones
  pedido                    Pedido      @relation(fields: [pedidoId], references: [id], onDelete: Cascade)
  
  @@map("pagos")
}

enum MetodoPago {
  EFECTIVO
  TARJETA
  TRANSFERENCIA
  YAPE
  PLIN
}

enum EstadoPago {
  PENDIENTE
  COMPLETADO
  FALLIDO
}

// ============================================
// 9. ENVIO (Opcional pero recomendado)
// ============================================
model Envio {
  id                    String      @id @default(uuid())
  pedidoId              String      @unique @map("pedido_id")
  estadoEnvio           EstadoEnvio @default(PENDIENTE) @map("estado_envio")
  numeroSeguimiento     String?     @unique @map("numero_seguimiento")
  fechaEnvio            DateTime?   @map("fecha_envio")
  fechaEntregaEstimada  DateTime?   @map("fecha_entrega_estimada")
  fechaEntregaReal      DateTime?   @map("fecha_entrega_real")
  proveedorEnvio        String?     @map("proveedor_envio")
  direccionDestino      String      @db.Text @map("direccion_destino")
  costoEnvio            Decimal     @default(0) @db.Decimal(10, 2) @map("costo_envio")
  
  // Relaciones
  pedido                Pedido      @relation(fields: [pedidoId], references: [id], onDelete: Cascade)
  
  @@map("envios")
}

enum EstadoEnvio {
  PENDIENTE
  EN_PREPARACION
  ENVIADO
  EN_TRANSITO
  ENTREGADO
}
```

### 4.2 Generar Prisma Client

```bash
# Generar Prisma Client con los modelos
npx prisma generate
```

✅ **Checkpoint PASO 4**: Todos los modelos creados según modelo consolidado, Prisma Client generado

---

## 🔄 PASO 5: MIGRACIONES Y BASE DE DATOS

### 5.1 Crear migración inicial

```bash
# Crear migración
npx prisma migrate dev --name init
```

Esto:
- Generará SQL para crear todas las tablas
- Aplicará la migración a la base de datos
- Creará la carpeta `prisma/migrations/`

### 5.2 Verificar que las tablas se crearon

**Opción A: Usar Prisma Studio**
```bash
npx prisma studio
```
Se abrirá en `http://localhost:5555` - Navegar y verificar que todas las tablas existen.

**Opción B: Usar psql**
```bash
psql -U postgres -d onexotic_db
\dt  # Listar tablas
\q   # Salir
```

### 5.3 Crear archivo de seed

Crear archivo `apps/api/src/db/seed/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Limpiar datos existentes (opcional, solo para desarrollo)
  // await prisma.itemCarrito.deleteMany();
  // await prisma.carrito.deleteMany();
  // await prisma.detallePedido.deleteMany();
  // await prisma.envio.deleteMany();
  // await prisma.pago.deleteMany();
  // await prisma.pedido.deleteMany();
  // await prisma.varianteProducto.deleteMany();
  // await prisma.producto.deleteMany();
  // await prisma.usuario.deleteMany();

  // ============================================
  // 1. CREAR USUARIOS
  // ============================================
  console.log('📝 Creando usuarios...');
  
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.usuario.create({
    data: {
      email: 'admin@onexotic.com',
      password: hashedPassword,
      nombre: 'Admin',
      apellido: 'OnExotic',
      telefono: '+51999999999',
      direccion: 'Lima, Perú',
      rol: 'ADMINISTRADOR',
    },
  });

  const cliente1 = await prisma.usuario.create({
    data: {
      email: 'cliente1@example.com',
      password: hashedPassword,
      nombre: 'Juan',
      apellido: 'Pérez',
      telefono: '+51988888888',
      direccion: 'Av. Principal 123, Lima',
      rol: 'CLIENTE',
    },
  });

  // ============================================
  // 2. CREAR PRODUCTOS (los 3 productos reales)
  // ============================================
  console.log('👕 Creando productos...');

  // Producto 1: Casaca Rompefrío
  const producto1 = await prisma.producto.create({
    data: {
      nombre: 'Casaca Rompefrío Acolchada con Capucha',
      descripcion: 'Casaca rompefrío acolchada premium con capucha ajustable. Diseño moderno y funcional, perfecta para el invierno. Material de alta calidad con relleno acolchado que te mantiene abrigado sin sacrificar el estilo. Ideal para el streetwear urbano con protección contra el frío.',
      precio: 110.00,
      categoria: 'Jackets',
      marca: 'OnExotic',
      imagenUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/casacas.jpg',
    },
  });

  // Variantes del Producto 1
  await prisma.varianteProducto.createMany({
    data: [
      { productoId: producto1.id, talla: 'S', color: 'Negro', stock: 8, imagenUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { productoId: producto1.id, talla: 'M', color: 'Negro', stock: 12, imagenUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { productoId: producto1.id, talla: 'L', color: 'Negro', stock: 10, imagenUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
      { productoId: producto1.id, talla: 'XL', color: 'Negro', stock: 6, imagenUrl: '/imagenes/ropa/casacas rompefrío acolchadas con capucha/negro.jpg' },
    ],
  });

  // Producto 2: BUZO CASACA NIKE
  const producto2 = await prisma.producto.create({
    data: {
      nombre: 'BUZO CASACA NIKE',
      descripcion: 'Buzo casaca Nike de alta calidad, ideal para el deporte y el estilo urbano. Confeccionado con materiales cómodos y duraderos.',
      precio: 99.00,
      categoria: 'Hoodies',
      marca: 'Nike',
      imagenUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.jpg',
    },
  });

  // Variantes del Producto 2
  await prisma.varianteProducto.createMany({
    data: [
      { productoId: producto2.id, talla: 'S', color: 'Negro', stock: 10, imagenUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.jpg' },
      { productoId: producto2.id, talla: 'M', color: 'Negro', stock: 15, imagenUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.jpg' },
      { productoId: producto2.id, talla: 'L', color: 'Negro', stock: 8, imagenUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.jpg' },
      { productoId: producto2.id, talla: 'XL', color: 'Negro', stock: 5, imagenUrl: '/imagenes/ropa/BUZO CASACA NIKE/NEGRO.jpg' },
    ],
  });

  // Producto 3: BUZO BAGGY NIKE
  const producto3 = await prisma.producto.create({
    data: {
      nombre: 'BUZO BAGGY NIKE',
      descripcion: 'Buzo baggy Nike, cómodo y con estilo urbano. Perfecto para un look relajado y moderno.',
      precio: 80.00,
      categoria: 'Pants',
      marca: 'Nike',
      imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.jpg',
    },
  });

  // Variantes del Producto 3
  await prisma.varianteProducto.createMany({
    data: [
      { productoId: producto3.id, talla: 'S', color: 'Negro', stock: 10, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.jpg' },
      { productoId: producto3.id, talla: 'M', color: 'Negro', stock: 15, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.jpg' },
      { productoId: producto3.id, talla: 'L', color: 'Negro', stock: 8, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.jpg' },
      { productoId: producto3.id, talla: 'XL', color: 'Negro', stock: 5, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGRO.jpg' },
      { productoId: producto3.id, talla: 'S', color: 'Negro y Plomo', stock: 7, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.jpg' },
      { productoId: producto3.id, talla: 'M', color: 'Negro y Plomo', stock: 12, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.jpg' },
      { productoId: producto3.id, talla: 'L', color: 'Negro y Plomo', stock: 9, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.jpg' },
      { productoId: producto3.id, talla: 'XL', color: 'Negro y Plomo', stock: 6, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/NEGROYPLOMO.jpg' },
      { productoId: producto3.id, talla: 'S', color: 'Plomo', stock: 6, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.jpg' },
      { productoId: producto3.id, talla: 'M', color: 'Plomo', stock: 10, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.jpg' },
      { productoId: producto3.id, talla: 'L', color: 'Plomo', stock: 7, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.jpg' },
      { productoId: producto3.id, talla: 'XL', color: 'Plomo', stock: 4, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMO.jpg' },
      { productoId: producto3.id, talla: 'S', color: 'Plomo y Negro', stock: 8, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.jpg' },
      { productoId: producto3.id, talla: 'M', color: 'Plomo y Negro', stock: 13, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.jpg' },
      { productoId: producto3.id, talla: 'L', color: 'Plomo y Negro', stock: 10, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.jpg' },
      { productoId: producto3.id, talla: 'XL', color: 'Plomo y Negro', stock: 7, imagenUrl: '/imagenes/ropa/BUZO BAGGY NIKE/PLOMOYNEGRO.jpg' },
    ],
  });

  console.log('✅ Seed completado exitosamente!');
  console.log(`
📊 Resumen:
- Usuarios creados: 2 (1 admin, 1 cliente)
- Productos creados: 3
- Variantes creadas: Ver detalles en Prisma Studio

🔑 Credenciales de prueba:
- Admin: admin@onexotic.com / password123
- Cliente: cliente1@example.com / password123
  `);
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

### 5.4 Agregar script de seed al package.json

Ya debería estar en el `package.json`, pero verificar que existe:
```json
"prisma:seed": "ts-node src/db/seed/seed.ts"
```

### 5.5 Ejecutar seed

```bash
# Ejecutar seed
npm run prisma:seed
```

✅ **Checkpoint PASO 5**: Migraciones aplicadas, base de datos creada, datos de prueba insertados

---

## 🏛️ PASO 6: ESTRUCTURA BASE DEL BACKEND

### 6.1 Configurar conexión a base de datos

Crear archivo `apps/api/src/config/database.ts`:

```typescript
import { PrismaClient } from '@prisma/client';

// Instancia única de Prisma Client (Singleton)
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

// Conexión a la base de datos
export const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.log('✅ Conexión a PostgreSQL establecida');
  } catch (error) {
    console.error('❌ Error conectando a PostgreSQL:', error);
    process.exit(1);
  }
};

// Desconexión de la base de datos
export const disconnectDB = async (): Promise<void> => {
  await prisma.$disconnect();
};

export default prisma;
```

### 6.2 Configurar variables de entorno

Crear archivo `apps/api/src/config/env.ts`:

```typescript
import dotenv from 'dotenv';

dotenv.config();

export const env = {
  // Database
  DATABASE_URL: process.env.DATABASE_URL || '',
  
  // JWT
  JWT_SECRET: process.env.JWT_SECRET || '',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  
  // Server
  PORT: parseInt(process.env.PORT || '3001', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
};

// Validar variables críticas
if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL no está definida en .env');
}

if (!env.JWT_SECRET) {
  throw new Error('JWT_SECRET no está definida en .env');
}
```

### 6.3 Crear aplicación Express base

Crear archivo `apps/api/src/app.ts`:

```typescript
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { env } from './config/env';

const app: Application = express();

// Middlewares globales
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'OnExotic API está funcionando',
    timestamp: new Date().toISOString(),
  });
});

// Ruta raíz
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'OnExotic API - Sistema de Gestión de Pedidos',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/api',
    },
  });
});

// Rutas de API (se agregarán más adelante)
// app.use('/api/auth', authRoutes);
// app.use('/api/users', usersRoutes);
// app.use('/api/products', productsRoutes);
// app.use('/api/cart', cartRoutes);
// app.use('/api/orders', ordersRoutes);
// app.use('/api/payments', paymentsRoutes);
// app.use('/api/shipping', shippingRoutes);

// Manejo de errores 404
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.path,
  });
});

// Manejo de errores global
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

export default app;
```

### 6.4 Crear servidor

Crear archivo `apps/api/src/server.ts`:

```typescript
import app from './app';
import { env } from './config/env';
import { connectDB, disconnectDB } from './config/database';

const PORT = env.PORT;

// Iniciar servidor
const startServer = async (): Promise<void> => {
  try {
    // Conectar a la base de datos
    await connectDB();
    
    // Iniciar servidor Express
    app.listen(PORT, () => {
      console.log(`
🚀 Servidor OnExotic API iniciado
📍 Puerto: ${PORT}
🌍 Entorno: ${env.NODE_ENV}
🔗 URL: http://localhost:${PORT}
📊 Health check: http://localhost:${PORT}/health
      `);
    });
  } catch (error) {
    console.error('❌ Error iniciando servidor:', error);
    process.exit(1);
  }
};

// Manejo de cierre graceful
process.on('SIGTERM', async () => {
  console.log('SIGTERM recibido, cerrando servidor...');
  await disconnectDB();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT recibido, cerrando servidor...');
  await disconnectDB();
  process.exit(0);
});

// Iniciar aplicación
startServer();
```

### 6.5 Probar que el servidor funciona

```bash
# Iniciar servidor en modo desarrollo
npm run dev
```

Abrir navegador en `http://localhost:3001` y deberías ver el JSON de bienvenida.

Probar health check: `http://localhost:3001/health`

✅ **Checkpoint PASO 6**: Servidor Express funcionando, estructura base lista

---

## 🔐 PASO 7: MÓDULO AUTH/USUARIOS

### 7.1 Crear estructura del módulo

Crear archivos base en `apps/api/src/modules/auth/`:

```bash
# Crear archivos del módulo auth
touch apps/api/src/modules/auth/auth.types.ts
touch apps/api/src/modules/auth/auth.dto.ts
touch apps/api/src/modules/auth/auth.repository.ts
touch apps/api/src/modules/auth/auth.service.ts
touch apps/api/src/modules/auth/auth.controller.ts
touch apps/api/src/modules/auth/auth.routes.ts
```

### 7.2 Crear tipos e interfaces

Archivo `apps/api/src/modules/auth/auth.types.ts`:

```typescript
import { Usuario, Rol } from '@prisma/client';

// Tipos para respuestas (sin password)
export type UsuarioPublic = Omit<Usuario, 'password'>;

// Tipo para usuario autenticado
export interface UsuarioAutenticado {
  usuario: UsuarioPublic;
  token: string;
}

// Payload del JWT
export interface JWTPayload {
  userId: string;
  email: string;
  rol: Rol;
}
```

### 7.3 Crear DTOs con Zod

Archivo `apps/api/src/modules/auth/auth.dto.ts`:

```typescript
import { z } from 'zod';

// DTO para registro
export const RegisterDtoSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  nombre: z.string().min(1, 'El nombre es requerido'),
  apellido: z.string().min(1, 'El apellido es requerido'),
  telefono: z.string().optional(),
  direccion: z.string().optional(),
});

export type RegisterDto = z.infer<typeof RegisterDtoSchema>;

// DTO para login
export const LoginDtoSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'La contraseña es requerida'),
});

export type LoginDto = z.infer<typeof LoginDtoSchema>;

// DTO para forgot password
export const ForgotPasswordDtoSchema = z.object({
  email: z.string().email('Email inválido'),
});

export type ForgotPasswordDto = z.infer<typeof ForgotPasswordDtoSchema>;

// DTO para reset password
export const ResetPasswordDtoSchema = z.object({
  token: z.string().min(1, 'El token es requerido'),
  newPassword: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type ResetPasswordDto = z.infer<typeof ResetPasswordDtoSchema>;
```

### 7.4 Crear utilidades JWT y bcrypt

Archivo `apps/api/src/utils/jwt.ts`:

```typescript
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { JWTPayload } from '../modules/auth/auth.types';

export const generateToken = (payload: JWTPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
};

export const verifyToken = (token: string): JWTPayload => {
  try {
    return jwt.verify(token, env.JWT_SECRET) as JWTPayload;
  } catch (error) {
    throw new Error('Token inválido o expirado');
  }
};
```

Archivo `apps/api/src/utils/bcrypt.ts`:

```typescript
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};
```

### 7.5 Crear repository

Archivo `apps/api/src/modules/auth/auth.repository.ts`:

```typescript
import prisma from '../../config/database';
import { Usuario, Prisma } from '@prisma/client';

export class AuthRepository {
  async findByEmail(email: string): Promise<Usuario | null> {
    return prisma.usuario.findUnique({
      where: { email },
    });
  }

  async findById(id: string): Promise<Usuario | null> {
    return prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        telefono: true,
        direccion: true,
        rol: true,
        activo: true,
        fechaCreacion: true,
        // No incluir password
      },
    } as Prisma.UsuarioSelect);
  }

  async create(data: {
    email: string;
    password: string;
    nombre: string;
    apellido: string;
    telefono?: string;
    direccion?: string;
    rol?: 'CLIENTE' | 'ADMINISTRADOR';
  }): Promise<Usuario> {
    return prisma.usuario.create({
      data,
    });
  }
}
```

### 7.6 Crear service

Archivo `apps/api/src/modules/auth/auth.service.ts`:

```typescript
import { AuthRepository } from './auth.repository';
import { hashPassword, comparePassword } from '../../utils/bcrypt';
import { generateToken } from '../../utils/jwt';
import { RegisterDto, LoginDto } from './auth.dto';
import { UsuarioAutenticado, UsuarioPublic } from './auth.types';

export class AuthService {
  private authRepository: AuthRepository;

  constructor() {
    this.authRepository = new AuthRepository();
  }

  async register(data: RegisterDto): Promise<UsuarioAutenticado> {
    // Verificar si el email ya existe
    const usuarioExistente = await this.authRepository.findByEmail(data.email);
    if (usuarioExistente) {
      throw new Error('El email ya está registrado');
    }

    // Hashear contraseña
    const hashedPassword = await hashPassword(data.password);

    // Crear usuario
    const usuario = await this.authRepository.create({
      email: data.email,
      password: hashedPassword,
      nombre: data.nombre,
      apellido: data.apellido,
      telefono: data.telefono,
      direccion: data.direccion,
      rol: 'CLIENTE', // Por defecto cliente
    });

    // Generar token
    const token = generateToken({
      userId: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    // Retornar usuario sin password
    const { password, ...usuarioPublic } = usuario;

    return {
      usuario: usuarioPublic as UsuarioPublic,
      token,
    };
  }

  async login(data: LoginDto): Promise<UsuarioAutenticado> {
    // Buscar usuario por email
    const usuario = await this.authRepository.findByEmail(data.email);
    if (!usuario) {
      throw new Error('Credenciales inválidas');
    }

    // Verificar contraseña
    const passwordMatch = await comparePassword(data.password, usuario.password);
    if (!passwordMatch) {
      throw new Error('Credenciales inválidas');
    }

    // Verificar que el usuario esté activo
    if (!usuario.activo) {
      throw new Error('Usuario desactivado');
    }

    // Generar token
    const token = generateToken({
      userId: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    });

    // Retornar usuario sin password
    const { password, ...usuarioPublic } = usuario;

    return {
      usuario: usuarioPublic as UsuarioPublic,
      token,
    };
  }
}
```

### 7.7 Crear controller

Archivo `apps/api/src/modules/auth/auth.controller.ts`:

```typescript
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDtoSchema, LoginDtoSchema } from './auth.dto';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  register = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validar datos
      const data = RegisterDtoSchema.parse(req.body);

      // Llamar al service
      const result = await this.authService.register(data);

      // Retornar respuesta
      res.status(201).json({
        success: true,
        data: result,
        message: 'Usuario registrado exitosamente',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message || 'Error al registrar usuario',
      });
    }
  };

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validar datos
      const data = LoginDtoSchema.parse(req.body);

      // Llamar al service
      const result = await this.authService.login(data);

      // Retornar respuesta
      res.status(200).json({
        success: true,
        data: result,
        message: 'Login exitoso',
      });
    } catch (error: any) {
      res.status(401).json({
        success: false,
        error: error.message || 'Error al iniciar sesión',
      });
    }
  };
}
```

### 7.8 Crear rutas

Archivo `apps/api/src/modules/auth/auth.routes.ts`:

```typescript
import { Router } from 'express';
import { AuthController } from './auth.controller';

const router = Router();
const authController = new AuthController();

// POST /api/auth/register
router.post('/register', authController.register);

// POST /api/auth/login
router.post('/login', authController.login);

export default router;
```

### 7.9 Registrar rutas en app.ts

Editar `apps/api/src/app.ts` y agregar:

```typescript
import authRoutes from './modules/auth/auth.routes';

// ... después de los middlewares globales

app.use('/api/auth', authRoutes);
```

### 7.10 Probar endpoints

```bash
# Iniciar servidor
npm run dev

# En otra terminal, probar registro
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "nombre": "Test",
    "apellido": "User"
  }'

# Probar login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

✅ **Checkpoint PASO 7**: Módulo Auth funcionando, registro y login operativos

---

## 📦 PASO 8: MÓDULO PRODUCTS

### 8.1 Crear estructura del módulo

```bash
touch apps/api/src/modules/products/products.types.ts
touch apps/api/src/modules/products/products.dto.ts
touch apps/api/src/modules/products/products.repository.ts
touch apps/api/src/modules/products/products.service.ts
touch apps/api/src/modules/products/products.controller.ts
touch apps/api/src/modules/products/products.routes.ts
```

### 8.2 Crear tipos e interfaces

**Archivo `products.types.ts`**: Tipos para Producto, VarianteProducto, y respuestas de API.

### 8.3 Crear DTOs

**Archivo `products.dto.ts`**: Schemas Zod para filtros, búsqueda, y validaciones.

### 8.4 Crear repository

**Archivo `products.repository.ts`**: Métodos para:
- `findAll()` - Listar productos con filtros y paginación
- `findById()` - Obtener producto con variantes
- `search()` - Búsqueda por nombre/descripción
- `findVariantsByProductId()` - Obtener variantes de un producto
- `checkStock()` - Verificar stock de una variante

### 8.5 Crear service

**Archivo `products.service.ts`**: Lógica de negocio:
- Listar productos con filtros (categoría, marca, precio, búsqueda)
- Obtener detalle de producto con variantes y stock
- Búsqueda de productos
- Consulta de stock disponible

### 8.6 Crear controller

**Archivo `products.controller.ts`**: Endpoints:
- `GET /api/products` - Listar productos (con query params: categoria, marca, minPrice, maxPrice, search, page, limit)
- `GET /api/products/:id` - Obtener detalle de producto con variantes
- `GET /api/products/:id/variants` - Obtener variantes de un producto
- `GET /api/products/search?q=` - Búsqueda de productos

### 8.7 Crear rutas y registrar

**Archivo `products.routes.ts`**: Router con todos los endpoints.

**En `app.ts`**: `app.use('/api/products', productsRoutes);`

✅ **Checkpoint PASO 8**: Módulo Products funcionando, endpoints de catálogo operativos

---

## 🛒 PASO 9: MÓDULO CART

### 9.1 Crear estructura del módulo

```bash
touch apps/api/src/modules/cart/cart.types.ts
touch apps/api/src/modules/cart/cart.dto.ts
touch apps/api/src/modules/cart/cart.repository.ts
touch apps/api/src/modules/cart/cart-items.repository.ts
touch apps/api/src/modules/cart/cart.service.ts
touch apps/api/src/modules/cart/cart.controller.ts
touch apps/api/src/modules/cart/cart.routes.ts
```

### 9.2 Crear tipos e interfaces

**Archivo `cart.types.ts`**: Tipos para Carrito, ItemCarrito, y respuestas con totales.

### 9.3 Crear DTOs

**Archivo `cart.dto.ts`**: Schemas Zod para agregar item, actualizar cantidad.

### 9.4 Crear repositories

**Archivos `cart.repository.ts` y `cart-items.repository.ts`**: Métodos para:
- `findOrCreate()` - Obtener o crear carrito (por usuario o sessionId)
- `addItem()` - Agregar item al carrito
- `updateItem()` - Actualizar cantidad
- `removeItem()` - Eliminar item
- `clearCart()` - Vaciar carrito
- `getCartWithItems()` - Obtener carrito con items y productos

### 9.5 Crear service

**Archivo `cart.service.ts`**: Lógica de negocio:
- `getCart()` - Obtener carrito actual (usuario o invitado)
- `addToCart()` - Agregar item (validar stock antes)
- `updateCartItem()` - Actualizar cantidad (validar stock)
- `removeFromCart()` - Eliminar item
- `clearCart()` - Vaciar carrito
- `mergeCarts()` - Fusionar carrito de invitado al autenticarse
- Calcular totales (subtotal, impuestos, total)

### 9.6 Crear controller

**Archivo `cart.controller.ts`**: Endpoints:
- `GET /api/cart` - Obtener carrito actual
- `POST /api/cart/items` - Agregar item al carrito
- `PUT /api/cart/items/:id` - Actualizar cantidad
- `DELETE /api/cart/items/:id` - Eliminar item
- `DELETE /api/cart` - Vaciar carrito
- `POST /api/cart/merge` - Fusionar carritos (al hacer login)

### 9.7 Crear middleware para sessionId

**Archivo `middlewares/session.middleware.ts`**: Middleware para generar/obtener sessionId de invitados (cookie o header).

### 9.8 Registrar rutas

**En `app.ts`**: `app.use('/api/cart', sessionMiddleware, cartRoutes);`

✅ **Checkpoint PASO 9**: Módulo Cart funcionando, carrito persistente para usuarios e invitados operativo

---

## 📋 PASO 10: MÓDULO ORDERS

### 10.1 Crear estructura del módulo

```bash
touch apps/api/src/modules/orders/orders.types.ts
touch apps/api/src/modules/orders/orders.dto.ts
touch apps/api/src/modules/orders/orders.repository.ts
touch apps/api/src/modules/orders/order-details.repository.ts
touch apps/api/src/modules/orders/orders.service.ts
touch apps/api/src/modules/orders/orders.controller.ts
touch apps/api/src/modules/orders/orders.routes.ts
```

### 10.2 Crear tipos e interfaces

**Archivo `orders.types.ts`**: Tipos para Pedido, DetallePedido, estados, y respuestas.

### 10.3 Crear DTOs

**Archivo `orders.dto.ts`**: Schemas Zod para crear pedido, actualizar estado, dirección de envío.

### 10.4 Crear repositories

**Archivos `orders.repository.ts` y `order-details.repository.ts`**: Métodos para:
- `create()` - Crear pedido
- `findById()` - Obtener pedido con detalles
- `findByUserId()` - Listar pedidos de un usuario
- `updateStatus()` - Actualizar estado
- `generateCodigoPedido()` - Generar código único (PED-2024-001234)

### 10.5 Crear service

**Archivo `orders.service.ts`**: Lógica de negocio:
- `createOrder()` - Crear pedido desde carrito:
  - Validar que carrito no esté vacío
  - Validar stock de todos los items
  - Calcular totales (subtotal, impuestos, envío, total)
  - Crear pedido con estado "PENDIENTE"
  - Crear detalles con snapshots
  - Vaciar carrito
- `getOrderById()` - Obtener pedido con detalles y productos
- `getUserOrders()` - Listar pedidos del usuario con filtros
- `updateOrderStatus()` - Actualizar estado (validar transiciones)
- `calculateTotals()` - Calcular totales (con IGV 18%)

### 10.6 Crear controller

**Archivo `orders.controller.ts`**: Endpoints:
- `POST /api/orders` - Crear pedido desde carrito (protegido)
- `GET /api/orders` - Listar pedidos del usuario (protegido)
- `GET /api/orders/:id` - Obtener detalle de pedido (protegido)
- `PUT /api/orders/:id/status` - Actualizar estado (protegido)
- `GET /api/orders/:id/tracking` - Información de seguimiento

### 10.7 Crear middleware de autenticación

**Archivo `middlewares/auth.middleware.ts`**: Middleware para proteger rutas:
- Extraer token de header `Authorization: Bearer <token>`
- Verificar token con `verifyToken()`
- Agregar `req.user` con datos del usuario

### 10.8 Registrar rutas

**En `app.ts`**: `app.use('/api/orders', authMiddleware, ordersRoutes);`

✅ **Checkpoint PASO 10**: Módulo Orders funcionando, creación de pedidos desde carrito operativa

---

## 💳 PASO 11: MÓDULO PAYMENTS

### 11.1 Crear estructura del módulo

```bash
touch apps/api/src/modules/payments/payments.types.ts
touch apps/api/src/modules/payments/payments.dto.ts
touch apps/api/src/modules/payments/payments.repository.ts
touch apps/api/src/modules/payments/payments.service.ts
touch apps/api/src/modules/payments/payments.controller.ts
touch apps/api/src/modules/payments/payments.routes.ts
```

### 11.2 Crear tipos e interfaces

**Archivo `payments.types.ts`**: Tipos para Pago, métodos de pago, estados, y datos de tarjeta.

### 11.3 Crear DTOs

**Archivo `payments.dto.ts`**: Schemas Zod para crear pago, procesar pago, datos de tarjeta.

### 11.4 Crear repository

**Archivo `payments.repository.ts`**: Métodos para:
- `create()` - Crear registro de pago
- `findById()` - Obtener pago
- `findByOrderId()` - Obtener pago de un pedido
- `updateStatus()` - Actualizar estado y transaccion_id

### 11.5 Crear service

**Archivo `payments.service.ts`**: Lógica de negocio:
- `createPayment()` - Crear registro de pago:
  - Validar que pedido existe y está en "PENDIENTE"
  - Validar que monto coincide con total del pedido
  - Crear registro con estado "PENDIENTE"
- `processPayment()` - Procesar pago (simulado):
  - Simular procesamiento (delay)
  - Si exitoso: actualizar estado a "COMPLETADO", actualizar pedido a "PAGADO", actualizar stock
  - Si fallido: actualizar estado a "FALLIDO"
- `getPaymentByOrderId()` - Obtener pago de un pedido

### 11.6 Crear función de simulación

**Archivo `utils/payment-simulator.ts`**: Función para simular pago:
- Validar formato de tarjeta (opcional: algoritmo de Luhn)
- Simular delay de procesamiento
- Retornar éxito/fallo aleatorio o basado en datos

### 11.7 Crear controller

**Archivo `payments.controller.ts`**: Endpoints:
- `POST /api/payments` - Crear pago (protegido)
- `POST /api/payments/:id/process` - Procesar pago (simulado) (protegido)
- `GET /api/payments/order/:orderId` - Obtener pago de un pedido (protegido)

### 11.8 Registrar rutas

**En `app.ts`**: `app.use('/api/payments', authMiddleware, paymentsRoutes);`

✅ **Checkpoint PASO 11**: Módulo Payments funcionando, procesamiento de pago simulado operativo

---

## 📦 PASO 12: MÓDULO SHIPPING

### 12.1 Crear estructura del módulo

```bash
touch apps/api/src/modules/shipping/shipping.types.ts
touch apps/api/src/modules/shipping/shipping.dto.ts
touch apps/api/src/modules/shipping/shipping.repository.ts
touch apps/api/src/modules/shipping/shipping.service.ts
touch apps/api/src/modules/shipping/shipping.controller.ts
touch apps/api/src/modules/shipping/shipping.routes.ts
```

### 12.2 Crear tipos e interfaces

**Archivo `shipping.types.ts`**: Tipos para Envio, estados de envío, tracking.

### 12.3 Crear DTOs

**Archivo `shipping.dto.ts`**: Schemas Zod para crear envío, actualizar estado, tracking.

### 12.4 Crear repository

**Archivo `shipping.repository.ts`**: Métodos para:
- `create()` - Crear registro de envío
- `findById()` - Obtener envío
- `findByOrderId()` - Obtener envío de un pedido
- `updateStatus()` - Actualizar estado de envío
- `updateTracking()` - Actualizar número de seguimiento

### 12.5 Crear service

**Archivo `shipping.service.ts`**: Lógica de negocio:
- `createShipping()` - Crear envío después del pago:
  - Validar que pedido existe y está "PAGADO"
  - Crear envío con estado "PENDIENTE"
  - Actualizar pedido a "EN_PREPARACION"
- `updateShippingStatus()` - Actualizar estado:
  - Validar transiciones de estado
  - Actualizar pedido según estado de envío
- `updateTracking()` - Actualizar número de seguimiento
- `getShippingByOrderId()` - Obtener envío de un pedido

### 12.6 Crear controller

**Archivo `shipping.controller.ts`**: Endpoints:
- `POST /api/shipping` - Crear envío (protegido, admin)
- `PUT /api/shipping/:id/status` - Actualizar estado de envío (protegido, admin)
- `PUT /api/shipping/:id/tracking` - Actualizar tracking (protegido, admin)
- `GET /api/shipping/order/:orderId` - Obtener envío de un pedido (protegido)

### 12.7 Crear middleware de autorización

**Archivo `middlewares/authorize.middleware.ts`**: Middleware para verificar roles (solo admin para ciertas rutas).

### 12.8 Registrar rutas

**En `app.ts`**: `app.use('/api/shipping', authMiddleware, authorizeMiddleware(['ADMINISTRADOR']), shippingRoutes);`

✅ **Checkpoint PASO 12**: Módulo Shipping funcionando, tracking de envíos operativo

---

## ✅ CHECKPOINTS Y VALIDACIONES

### Al finalizar cada paso, verificar:

- [ ] **PASO 1**: ✅ Estructura de carpetas creada
- [ ] **PASO 2**: ✅ PostgreSQL funcionando
- [ ] **PASO 3**: ✅ Prisma configurado
- [ ] **PASO 4**: ✅ Modelos creados y Prisma Client generado
- [ ] **PASO 5**: ✅ Migraciones aplicadas y seed ejecutado
- [ ] **PASO 6**: ✅ Servidor Express funcionando en http://localhost:3001
- [ ] **PASO 7**: ✅ Endpoints `/api/auth/register` y `/api/auth/login` funcionando
- [ ] **PASO 8**: ✅ Módulo Products implementado
- [ ] **PASO 9**: ✅ Módulo Cart implementado
- [ ] **PASO 10**: ✅ Módulo Orders implementado
- [ ] **PASO 11**: ✅ Módulo Payments implementado
- [ ] **PASO 12**: ✅ Módulo Shipping implementado

---

**🎯 Este documento es tu guía paso a paso para implementar el backend completo.**

**Próximo paso**: Seguir cada paso en orden, completando los checkpoints antes de continuar.

---

## 📝 NOTAS IMPORTANTES

### Orden de Implementación Recomendado:
1. **PASO 1-6**: Configuración inicial y estructura base ✅
2. **PASO 7**: Auth/Usuarios (necesario para proteger rutas) ✅
3. **PASO 8**: Products (necesario para carrito y pedidos)
4. **PASO 9**: Cart (necesario para pedidos)
5. **PASO 10**: Orders (depende de cart)
6. **PASO 11**: Payments (depende de orders)
7. **PASO 12**: Shipping (depende de orders)

### Estructura de Respuestas API:
Todas las respuestas siguen este formato:
```typescript
{
  success: boolean;
  data?: any;
  message?: string;
  error?: string;
}
```

### Códigos de Estado HTTP:
- `200` - OK (GET, PUT exitoso)
- `201` - Created (POST exitoso)
- `400` - Bad Request (validación fallida)
- `401` - Unauthorized (no autenticado)
- `403` - Forbidden (no autorizado)
- `404` - Not Found (recurso no existe)
- `500` - Internal Server Error (error del servidor)

### Variables de Entorno Requeridas:
- `DATABASE_URL` - Connection string de PostgreSQL
- `JWT_SECRET` - Secret para firmar tokens JWT (mínimo 32 caracteres)
- `JWT_EXPIRES_IN` - Tiempo de expiración del token (ej: "7d")
- `PORT` - Puerto del servidor (default: 3001)
- `NODE_ENV` - Entorno (development/production)
- `CORS_ORIGIN` - Origen permitido para CORS (default: http://localhost:3000)

---

## 🎯 RESUMEN DE ESTRUCTURA

### Estructura Final del Backend:
```
apps/api/
├─ src/
│  ├─ config/
│  │  ├─ database.ts
│  │  └─ env.ts
│  │
│  ├─ modules/
│  │  ├─ auth/        ✅ PASO 7
│  │  ├─ users/       (similar a auth)
│  │  ├─ products/    ✅ PASO 8
│  │  ├─ cart/        ✅ PASO 9
│  │  ├─ orders/      ✅ PASO 10
│  │  ├─ payments/    ✅ PASO 11
│  │  └─ shipping/    ✅ PASO 12
│  │
│  ├─ db/
│  │  ├─ seed/        ✅ PASO 5
│  │  └─ migrations/  (generado por Prisma)
│  │
│  ├─ middlewares/
│  │  ├─ auth.middleware.ts
│  │  ├─ authorize.middleware.ts
│  │  ├─ session.middleware.ts
│  │  └─ error.middleware.ts
│  │
│  ├─ utils/
│  │  ├─ jwt.ts
│  │  ├─ bcrypt.ts
│  │  ├─ payment-simulator.ts
│  │  └─ validators.ts
│  │
│  ├─ app.ts          ✅ PASO 6
│  └─ server.ts       ✅ PASO 6
│
├─ prisma/
│  ├─ schema.prisma   ✅ PASO 4
│  └─ migrations/     (generado por Prisma)
│
└─ package.json       ✅ PASO 1
```

### Endpoints Principales:
- `GET /health` - Health check
- `POST /api/auth/register` - Registro
- `POST /api/auth/login` - Login
- `GET /api/products` - Listar productos
- `GET /api/products/:id` - Detalle de producto
- `GET /api/cart` - Obtener carrito
- `POST /api/cart/items` - Agregar al carrito
- `POST /api/orders` - Crear pedido
- `GET /api/orders` - Listar pedidos
- `POST /api/payments/checkout` - Procesar pago
- `GET /api/shipping/order/:orderId` - Tracking de envío

---

**¡Todo listo para comenzar! Sigue cada paso en orden y verifica los checkpoints antes de continuar.** 🚀

