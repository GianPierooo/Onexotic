# 📋 PLAN DE PROYECTO ONEXOTIC

> **⚠️ IMPORTANTE**: Este es el único documento de planificación. Siempre trabajaremos con este mismo archivo `PROYECTO_PLAN.md` para trackear el progreso. No se crearán otros documentos de planificación.

---

## 🎯 VISIÓN GENERAL DEL PROYECTO

**OnExotic** es una tienda online de ropa réplica y urbana para hombre que consta de dos partes:

1. **Página Web de Marca** (Frontend React + Tailwind)
   - Sitio responsive para mostrar productos
   - Catálogo de ropa réplica y urbana
   - Interfaz moderna y atractiva

2. **Sistema de Gestión de Pedidos** (Full-stack)
   - Backend con arquitectura en capas
   - Base de datos relacional
   - Funcionalidades completas de e-commerce

---

## 📊 ESTADO ACTUAL DEL PROYECTO

### ✅ Lo que existe:
- ✅ **Frontend completo** (`apps/web/`):
  - Next.js 16 con App Router
  - React 19 + TypeScript 5.7.2
  - Tailwind CSS 3.4.17
  - Páginas implementadas (Home, Productos, Detalle, Carrito, Checkout, Pedidos)
  - Componentes UI y Layout completos
  - Carrito funcional con localStorage (mock)
  - 3 productos reales con precios en soles (S/)
  - Documentación: `FRONTEND_PLAN.md`

### ❌ Lo que falta:
- **Backend** (`apps/api/`): **NO EXISTE** - Por comenzar en FASE 3
- **Base de datos**: PostgreSQL (elegida) - Por configurar en FASE 3
- **ORM**: Prisma o TypeORM - Por decidir en FASE 3
- **Autenticación**: Login, registro, recuperación de contraseña - FASE 4
- **Carrito persistente en BD**: Actualmente solo localStorage - FASE 6
- **Sistema de pedidos backend**: Actualmente solo UI - FASE 7
- **Pagos**: Simulado - FASE 8
- **Envíos**: Por implementar - FASE 8
- **Diagramas definitivos**: Por crear según modelo consolidado - FASE 3

---

## 📍 ESTRUCTURA ACTUAL Y ETAPA

### Estructura del Proyecto:
```
onexotic/
├─ apps/
│  └─ web/                    ✅ COMPLETO - Frontend React/Next.js
│     ├─ src/
│     │  ├─ app/              ✅ Rutas y páginas completas
│     │  ├─ components/       ✅ Componentes UI y Layout
│     │  ├─ context/          ✅ CartContext (localStorage)
│     │  ├─ data/             ✅ mockProducts.ts (3 productos reales)
│     │  └─ utils/            ✅ Formatters (precios en S/)
│     └─ public/
│        └─ imagenes/         ✅ Logos y productos
│
├─ apps/
│  └─ api/                    ❌ NO EXISTE - Comenzar FASE 3
│
├─ DIAGRAMAS/                 📋 Diagramas de prácticas
│  ├─ PRACTICA CALIFICADA 01.DAS.GRUPO03.pdf
│  ├─ PRACTICA CALIFICADA 02.pdf
│  └─ Diagrama de Pen.jpg
│
├─ PROYECTO_PLAN.md           📋 Este documento (plan maestro)
├─ FRONTEND_PLAN.md           ✅ Documentación frontend
└─ README.md                  (si existe)
```

### Etapa Actual:
- ✅ **FASE 1**: Setup Inicial - COMPLETA (estructura frontend)
- ✅ **FASE 2**: Frontend - COMPLETA (páginas, componentes, UI)
- 🔄 **PRÓXIMA**: **FASE 3** - Base de Datos y Modelos

### Próximos Pasos Inmediatos:
1. **Consolidar ER definitivo** según modelo unificado (carrito separado de pedido)
2. **Decidir ORM**: Prisma (recomendado) o TypeORM
3. **Configurar PostgreSQL** (local o servicio cloud)
4. **Crear esquema** en Prisma/TypeORM
5. **Generar migraciones** iniciales
6. **Crear seed** con datos de prueba

---

## 🏗️ ARQUITECTURA PROPUESTA

### Estructura de Carpetas Principal

```
onexotic/
├─ apps/
│  ├─ web/                  # Frontend React + Tailwind (página de marca + UI de pedidos)
│  └─ api/                  # Backend/API REST (Node.js/Express o similar)
│
├─ packages/                # Código compartido (opcional pero recomendado)
│  ├─ ui/                   # Componentes UI reutilizables
│  ├─ core/                 # Lógica de dominio compartida
│  └─ config/               # Configuraciones compartidas
│
├─ docs/                    # Documentación del curso
│  ├─ requisitos/           # Historias de usuario, casos de uso
│  ├─ diagramas/            # Diagramas UML, ER, arquitectura
│  └─ practicas/            # Documentación de prácticas
│
├─ imagenes/                # Assets existentes (logos)
└─ README.md
```

---

## 📁 ESTRUCTURA DETALLADA: apps/web (Frontend)

```
apps/web/
├─ public/
│  ├─ favicon.ico
│  └─ imagenes/             # Assets (logos, productos)
│
├─ src/
│  ├─ app/                  # Si usas Next.js App Router
│  │  ├─ (marketing)/       # Grupo de rutas de marca
│  │  │  ├─ page.tsx        # Home
│  │  │  └─ nosotros/
│  │  │     └─ page.tsx
│  │  │
│  │  ├─ (shop)/            # Grupo de rutas de tienda
│  │  │  ├─ productos/
│  │  │  │  ├─ page.tsx     # Listado de productos
│  │  │  │  └─ [id]/
│  │  │  │     └─ page.tsx  # Detalle de producto
│  │  │  ├─ carrito/
│  │  │  │  └─ page.tsx
│  │  │  ├─ checkout/
│  │  │  │  └─ page.tsx
│  │  │  └─ pedidos/
│  │  │     ├─ page.tsx     # Lista de pedidos
│  │  │     └─ [id]/
│  │  │        └─ page.tsx  # Detalle de pedido
│  │  │
│  │  └─ (auth)/            # Grupo de rutas de autenticación
│  │     ├─ login/
│  │     │  └─ page.tsx
│  │     ├─ registro/
│  │     │  └─ page.tsx
│  │     └─ recuperar-clave/
│  │        └─ page.tsx
│  │
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx      # Navbar con logo, menú, carrito
│  │  │  ├─ Footer.tsx
│  │  │  └─ Layout.tsx      # Layout principal
│  │  │
│  │  ├─ ui/                # Componentes base reutilizables
│  │  │  ├─ Button.tsx
│  │  │  ├─ Input.tsx
│  │  │  ├─ Card.tsx
│  │  │  ├─ Modal.tsx
│  │  │  └─ Badge.tsx
│  │  │
│  │  ├─ shop/              # Componentes de tienda
│  │  │  ├─ ProductCard.tsx
│  │  │  ├─ ProductGrid.tsx
│  │  │  ├─ ProductDetail.tsx
│  │  │  ├─ FilterTallas.tsx
│  │  │  ├─ FilterColores.tsx
│  │  │  └─ StockBadge.tsx
│  │  │
│  │  └─ pedidos/           # Componentes de pedidos
│  │     ├─ OrderList.tsx
│  │     ├─ OrderCard.tsx
│  │     ├─ OrderDetail.tsx
│  │     └─ StatusBadge.tsx
│  │
│  ├─ features/             # Lógica funcional por dominio
│  │  ├─ auth/
│  │  │  ├─ LoginForm.tsx
│  │  │  ├─ RegisterForm.tsx
│  │  │  ├─ ForgotPasswordForm.tsx
│  │  │  └─ useAuth.ts      # Hook personalizado
│  │  │
│  │  ├─ cart/
│  │  │  ├─ CartItem.tsx
│  │  │  ├─ CartSummary.tsx
│  │  │  └─ useCart.ts      # Hook del carrito
│  │  │
│  │  ├─ products/
│  │  │  ├─ ProductFilters.tsx
│  │  │  ├─ ProductSearch.tsx
│  │  │  └─ useProducts.ts
│  │  │
│  │  └─ orders/
│  │     ├─ OrderTracking.tsx
│  │     └─ useOrders.ts
│  │
│  ├─ services/             # Clientes HTTP hacia el backend
│  │  ├─ apiClient.ts       # Cliente base (axios/fetch configurado)
│  │  ├─ productService.ts
│  │  ├─ cartService.ts
│  │  ├─ orderService.ts
│  │  └─ authService.ts
│  │
│  ├─ context/              # Contextos globales de React
│  │  ├─ AuthContext.tsx
│  │  └─ CartContext.tsx
│  │
│  ├─ hooks/                # Hooks reutilizables
│  │  ├─ useAuth.ts
│  │  ├─ useCart.ts
│  │  └─ useLocalStorage.ts
│  │
│  ├─ styles/
│  │  ├─ globals.css
│  │  └─ tailwind.config.js
│  │
│  └─ utils/
│     ├─ formatters.ts      # formatearPrecio, formatearFecha
│     ├─ validations.ts     # Validaciones de formularios
│     └─ constants.ts       # Constantes (estados de pedido, etc.)
│
├─ package.json
└─ tsconfig.json
```

---

## 📁 ESTRUCTURA DETALLADA: apps/api (Backend)

```
apps/api/
├─ src/
│  ├─ config/
│  │  ├─ database.ts        # Configuración de BD (Prisma/TypeORM)
│  │  ├─ env.ts             # Variables de entorno
│  │  └─ logger.ts          # Logger configurado
│  │
│  ├─ modules/              # Módulos por dominio (arquitectura en capas)
│  │  ├─ auth/
│  │  │  ├─ auth.controller.ts    # Capa de presentación (endpoints)
│  │  │  ├─ auth.service.ts        # Capa de lógica de negocio
│  │  │  ├─ auth.repository.ts     # Capa de acceso a datos
│  │  │  ├─ auth.routes.ts         # Rutas del módulo
│  │  │  ├─ auth.types.ts          # Tipos/interfaces
│  │  │  └─ auth.dto.ts            # DTOs (Data Transfer Objects)
│  │  │
│  │  ├─ users/
│  │  │  ├─ users.controller.ts
│  │  │  ├─ users.service.ts
│  │  │  ├─ users.repository.ts
│  │  │  ├─ users.routes.ts
│  │  │  └─ users.types.ts
│  │  │
│  │  ├─ products/
│  │  │  ├─ products.controller.ts
│  │  │  ├─ products.service.ts
│  │  │  ├─ products.repository.ts
│  │  │  ├─ products.routes.ts
│  │  │  └─ products.types.ts
│  │  │
│  │  ├─ cart/
│  │  │  ├─ cart.controller.ts
│  │  │  ├─ cart.service.ts
│  │  │  ├─ cart.repository.ts
│  │  │  ├─ cart.routes.ts
│  │  │  └─ cart.types.ts
│  │  │
│  │  ├─ orders/
│  │  │  ├─ orders.controller.ts
│  │  │  ├─ orders.service.ts
│  │  │  ├─ orders.repository.ts
│  │  │  ├─ orders.routes.ts
│  │  │  └─ orders.types.ts
│  │  │
│  │  ├─ payments/
│  │  │  ├─ payments.controller.ts
│  │  │  ├─ payments.service.ts
│  │  │  ├─ payments.repository.ts
│  │  │  ├─ payments.routes.ts
│  │  │  └─ payments.types.ts
│  │  │
│  │  └─ shipping/
│  │     ├─ shipping.controller.ts
│  │     ├─ shipping.service.ts
│  │     ├─ shipping.repository.ts
│  │     ├─ shipping.routes.ts
│  │     └─ shipping.types.ts
│  │
│  ├─ db/
│  │  ├─ schema.prisma     # Si usas Prisma
│  │  ├─ migrations/       # Migraciones de BD
│  │  └─ seed/             # Datos de prueba
│  │     ├─ seed.ts
│  │     └─ products.json
│  │
│  ├─ middlewares/
│  │  ├─ auth.middleware.ts    # JWT verification
│  │  ├─ error.middleware.ts   # Manejo de errores
│  │  └─ validation.middleware.ts
│  │
│  ├─ utils/
│  │  ├─ jwt.ts            # Generación y verificación de tokens
│  │  ├─ bcrypt.ts         # Hash de contraseñas
│  │  └─ validators.ts     # Validaciones de datos
│  │
│  └─ app.ts               # Configuración de Express/app principal
│  └─ server.ts            # Punto de entrada (main.ts)
│
├─ tests/                  # Tests (opcional)
│  ├─ unit/
│  └─ integration/
│
└─ package.json
```

---

## 🗄️ MODELO DE DATOS (Base de Datos Relacional)

> **⚠️ IMPORTANTE**: Este modelo ha sido consolidado y unificado según los diagramas de las prácticas. Se descartan versiones anteriores que incluían tablas separadas por tipo de prenda (PANTALON, CASACA, CAMISA, CAMISETA) o que mezclaban carrito con factura.

### Modelo Definitivo (Consolidado):

Este modelo separa claramente:
- **Carrito**: Estado temporal del usuario (antes de confirmar)
- **Pedido**: Orden confirmada y procesada (después de confirmar)
- **Factura/Pago**: Se crea solo cuando el pedido se confirma

### Entidades Principales:

1. **Usuario**
   - id, email (unique), password (hasheado), nombre, apellido, telefono, direccion, rol (cliente/admin), fecha_creacion, activo
   - **Nota**: Incluye roles ADMINISTRADOR/CLIENTE según diagramas

2. **Producto**
   - id, nombre, descripcion, precio, categoria, marca, imagen_url, fecha_creacion, activo
   - **Nota**: Categoría y marca pueden ser strings o tablas separadas según necesidades futuras

3. **VarianteProducto** (Talla, Color y Stock)
   - id, producto_id (FK), talla, color, stock, imagen_url, activo
   - **Nota**: Reemplaza tablas separadas por tipo (PANTALON, CASACA, etc.) para flexibilidad

4. **Carrito** (Persistente - Estado Temporal)
   - id, usuario_id (nullable para invitados, FK), session_id (para invitados), fecha_creacion, fecha_actualizacion
   - **Nota**: Carrito es INDEPENDIENTE de factura/pedido. Se crea solo cuando se confirma el pedido.

5. **ItemCarrito**
   - id, carrito_id (FK), variante_producto_id (FK), cantidad
   - **Nota**: Representa items en el carrito antes de confirmar

6. **Pedido** (Orden Confirmada)
   - id, usuario_id (FK), codigo_pedido (único para mostrar al cliente), estado (pendiente, pagado, en_preparacion, enviado, entregado, cancelado), fecha_creacion, fecha_actualizacion, total, subtotal, costo_envio, impuestos, direccion_envio, notas
   - **Nota**: Se crea cuando el usuario confirma el carrito. Estados según diagrama de procesos.

7. **DetallePedido**
   - id, pedido_id (FK), variante_producto_id (FK), cantidad, precio_unitario (snapshot), subtotal, nombre_producto (snapshot), talla (snapshot), color (snapshot)
   - **Nota**: Almacena snapshot del producto al momento del pedido

8. **Pago** (Facturación)
   - id, pedido_id (FK, unique), metodo_pago, monto, estado (pendiente, completado, fallido), fecha_pago, fecha_creacion, transaccion_id, codigo_autorizacion, proveedor_pago, datos_tarjeta_enmascarados
   - **Nota**: Se crea SOLO cuando el pedido se confirma. Relación 1:1 con Pedido.

9. **Envio** (Shipping & Scheduling)
   - id, pedido_id (FK, unique), estado_envio (pendiente, en_preparacion, enviado, en_transito, entregado), numero_seguimiento, fecha_envio, fecha_entrega_estimada, fecha_entrega_real, proveedor_envio, direccion_destino, costo_envio
   - **Nota**: Puede ser tabla separada o campos en Pedido. Opcional pero recomendado para tracking.

### Relaciones:
- Usuario 1:N Carrito (carrito activo por usuario/invitado)
- Usuario 1:N Pedido (historial de pedidos)
- Producto 1:N VarianteProducto (variantes de talla/color/stock)
- Carrito 1:N ItemCarrito (items en carrito)
- VarianteProducto 1:N ItemCarrito (items pueden referenciar variantes)
- Pedido 1:N DetallePedido (items del pedido)
- VarianteProducto 1:N DetallePedido (detalles referencian variantes)
- Pedido 1:1 Pago (un pedido tiene un pago asociado)
- Pedido 1:1 Envio (un pedido tiene un envío asociado)

### Diagramas y Versiones:

- **Diagrama ER Definitivo**: `docs/diagramas/ER-definitivo.png` (a crear en FASE 3)
- **Versión Base**: Práctica 2 - Modelo limpio (USUARIO, PRODUCTO, PEDIDO, DETALLE_PEDIDO, PAGO)
- **Versiones Descartadas**: 
  - Tablas separadas por tipo (PANTALON, CASACA, CAMISA, CAMISETA) - ❌ Descartado (muy rígido)
  - Carrito con FK a ID_FACTURA - ❌ Descartado (mezcla carrito con factura)

---

## 🎨 ARQUITECTURA EN CAPAS (Backend)

### Capa de Presentación (Controllers)
- Recibe requests HTTP
- Valida entrada (DTOs)
- Llama a la capa de servicio
- Retorna respuestas HTTP

### Capa de Lógica de Negocio (Services)
- Contiene la lógica de negocio
- Valida reglas de negocio
- Orquesta llamadas a repositorios
- Maneja transacciones

### Capa de Acceso a Datos (Repositories)
- Interacción directa con la BD
- Queries SQL/ORM
- Mapeo de datos

### Ejemplo de flujo:
```
Request → Controller → Service → Repository → Database
         ↓            ↓          ↓
      Response    Business    Data Access
                  Logic       Layer
```

---

## 📦 MÓDULOS DEL BACKEND Y ENDPOINTS

> **Estructura basada en diagramas de servicios**: Clientes/Registro, Catálogo/Clasificación, Orden de Pedidos/Compra, Facturación/Pago, Envíos/Scheduling.

### Módulo 1: Auth / Usuarios (Cliente/Registro)
**Responsabilidad**: Registro, login, recuperación de contraseña, gestión de perfil.

**Endpoints**:
- `POST /api/auth/register` - Registro de nuevo usuario
- `POST /api/auth/login` - Inicio de sesión (retorna JWT)
- `POST /api/auth/forgot-password` - Solicitar recuperación de contraseña
- `POST /api/auth/reset-password` - Restablecer contraseña con token
- `GET /api/users/:id` - Obtener perfil de usuario (protegido)
- `PUT /api/users/:id` - Actualizar perfil (protegido)

**Tablas**: `USUARIO`

---

### Módulo 2: Catálogo de Productos (Servicio de Clasificación)
**Responsabilidad**: Listar productos, buscar, filtrar, ver detalle, consultar stock.

**Endpoints**:
- `GET /api/products` - Listar productos (con filtros: categoria, marca, precio, búsqueda)
- `GET /api/products/:id` - Obtener detalle de producto con variantes
- `GET /api/products/:id/variants` - Obtener variantes de un producto
- `GET /api/products/variants/:id/stock` - Consultar stock de una variante
- `GET /api/products/search?q=` - Búsqueda de productos
- `GET /api/products/categories` - Listar categorías disponibles
- `GET /api/products/brands` - Listar marcas disponibles

**Tablas**: `PRODUCTO`, `VARIANTE_PRODUCTO`

---

### Módulo 3: Carrito de Compras
**Responsabilidad**: Agregar/editar/eliminar items, mostrar subtotal, validar stock, carrito invitado + autenticado.

**Endpoints**:
- `GET /api/cart` - Obtener carrito actual (usuario autenticado o invitado por sessionId)
- `POST /api/cart/items` - Agregar item al carrito
- `PUT /api/cart/items/:id` - Actualizar cantidad de un item
- `DELETE /api/cart/items/:id` - Eliminar item del carrito
- `DELETE /api/cart` - Vaciar carrito completo
- `POST /api/cart/merge` - Fusionar carrito de invitado al autenticarse

**Tablas**: `CARRITO`, `ITEM_CARRITO`, `VARIANTE_PRODUCTO`

**Nota**: El carrito es INDEPENDIENTE del pedido. Se crea el pedido cuando el usuario confirma.

---

### Módulo 4: Órdenes de Pedido (Servicio de Compra)
**Responsabilidad**: Crear pedido desde carrito, calcular totales, cambiar estados, ver histórico y detalle.

**Endpoints**:
- `POST /api/orders` - Crear pedido desde carrito actual (protegido)
- `GET /api/orders` - Listar pedidos del usuario (protegido, con filtros: estado, fecha)
- `GET /api/orders/:id` - Obtener detalle de un pedido (protegido, solo dueño o admin)
- `PUT /api/orders/:id/status` - Actualizar estado del pedido (protegido, solo admin o dueño para cancelar)
- `GET /api/orders/:id/tracking` - Información de seguimiento del pedido

**Estados**: `pendiente` → `pagado` → `en_preparacion` → `enviado` → `entregado` (o `cancelado` en cualquier momento antes de enviar)

**Tablas**: `PEDIDO`, `DETALLE_PEDIDO`, `USUARIO`, `VARIANTE_PRODUCTO`

---

### Módulo 5: Facturación / Pagos (Servicio de Pago)
**Responsabilidad**: Registrar intento de pago, marcar pedido como pagado o fallido, guardar recibo/factura básica.

**Endpoints**:
- `POST /api/payments` - Crear registro de pago (protegido)
- `POST /api/payments/checkout` - Procesar pago (simulado para curso) (protegido)
- `GET /api/payments/order/:orderId` - Obtener información de pago de un pedido (protegido)
- `GET /api/payments/:id` - Obtener detalle de un pago (protegido)

**Tablas**: `PAGO`, `PEDIDO`

**Nota**: Para el curso basta con simulación. Se marca `PAGO` como "completado" y se actualiza estado del `PEDIDO` a "pagado".

---

### Módulo 6: Envíos (Servicio de Envíos / Shipping & Scheduling)
**Responsabilidad**: Programar despacho, actualizar estado de envío, guardar número de seguimiento.

**Endpoints**:
- `POST /api/shipping` - Crear registro de envío para un pedido (protegido, admin)
- `PUT /api/shipping/:id/status` - Actualizar estado de envío (protegido, admin)
- `PUT /api/shipping/:id/tracking` - Actualizar número de seguimiento (protegido, admin)
- `GET /api/shipping/order/:orderId` - Obtener información de envío de un pedido (protegido)

**Estados de Envío**: `pendiente` → `en_preparacion` → `enviado` → `en_transito` → `entregado`

**Tablas**: `ENVIO`, `PEDIDO`

**Nota**: Opcional pero recomendado para tracking completo según diagramas de procesos.

### Registro de Rutas en `app.ts`:

```typescript
// Ejemplo de registro de rutas principales
app.use('/api/auth', authRoutes);        // Auth / Usuarios
app.use('/api/users', usersRoutes);      // Gestión de usuarios
app.use('/api/products', productsRoutes); // Catálogo de productos
app.use('/api/cart', cartRoutes);        // Carrito de compras
app.use('/api/orders', ordersRoutes);    // Órdenes de pedido
app.use('/api/payments', paymentsRoutes); // Facturación / Pagos
app.use('/api/shipping', shippingRoutes); // Envíos
```

---

## 📝 PLAN DE IMPLEMENTACIÓN PASO A PASO

### FASE 1: Setup Inicial y Estructura Base
1. ✅ Crear estructura de carpetas
2. ✅ Inicializar proyecto React (Next.js o Vite)
3. ✅ Configurar Tailwind CSS
4. ✅ Inicializar proyecto Backend (Node.js + Express)
5. ✅ Configurar base de datos (Prisma o TypeORM)
6. ✅ Configurar monorepo (opcional, con Turborepo o Nx)

### FASE 2: Página Web de Marca (Frontend)
1. ✅ Crear layout base (Header, Footer)
2. ✅ Página Home con hero section
3. ✅ Página de productos (grid/listado)
4. ✅ Página de detalle de producto
5. ✅ Diseño responsive con Tailwind
6. ✅ Integrar imágenes existentes (logos)
7. ✅ **COMPLETADA** - Ver detalles en `FRONTEND_PLAN.md`

### FASE 3: Base de Datos y Modelos
1. ⚠️ Consolidar diagrama ER definitivo según modelo unificado
2. [ ] Decidir ORM: Prisma (recomendado) o TypeORM
3. [ ] Configurar PostgreSQL (local o servicio cloud)
4. [ ] Crear modelos en Prisma/TypeORM según modelo consolidado
5. [ ] Generar migraciones iniciales
6. [ ] Crear seed con datos de prueba (usuarios, productos, variantes)

### FASE 4: Backend - Autenticación
1. ✅ Módulo de usuarios (registro, login)
2. ✅ JWT para autenticación
3. ✅ Recuperación de contraseña (email)
4. ✅ Middleware de autenticación

### FASE 5: Backend - Productos y Stock
1. ✅ CRUD de productos
2. ✅ Gestión de variantes (talla, color)
3. ✅ Consulta de stock disponible
4. ✅ Filtros y búsqueda

### FASE 6: Backend - Carrito de Compras
1. ✅ Carrito para usuarios autenticados
2. ✅ Carrito para invitados (session-based)
3. ✅ Agregar/eliminar items
4. ✅ Actualizar cantidades
5. ✅ Validación de stock al agregar

### FASE 7: Backend - Pedidos
1. ✅ Crear pedido desde carrito
2. ✅ Calcular totales
3. ✅ Validar stock antes de crear pedido
4. ✅ Actualizar stock al confirmar pedido
5. ✅ Estados de pedido

### FASE 8: Backend - Pagos
1. ⚠️ Modelo de pago (consolidado en modelo unificado)
2. [ ] Endpoints de pago (simulado para curso)
3. [ ] Actualizar estado de pedido según pago

### FASE 8.1: Backend - Envíos (Shipping & Scheduling)
1. [ ] Modelo de envío (consolidado en modelo unificado)
2. [ ] Endpoints de envío (programar despacho, tracking)
3. [ ] Actualizar estados de envío y pedido

### FASE 9: Frontend - Integración con Backend
1. ✅ Configurar cliente API (axios)
2. ✅ Servicios de API (products, cart, orders, auth)
3. ✅ Contextos globales (Auth, Cart)
4. ✅ Hooks personalizados

### FASE 10: Frontend - Funcionalidades Completas
1. ✅ Páginas de autenticación (login, registro, recuperar)
2. ✅ Carrito funcional
3. ✅ Checkout
4. ✅ Lista de pedidos
5. ✅ Detalle y tracking de pedido

### FASE 11: Documentación
1. ✅ Diagramas UML (casos de uso, clases, secuencia)
2. ✅ Diagrama ER
3. ✅ Documentación de API
4. ✅ README completo

### FASE 12: Testing y Ajustes Finales
1. ✅ Testing básico (opcional)
2. ✅ Ajustes de UI/UX
3. ✅ Validaciones finales
4. ✅ Preparación para exposición

---

## 🛠️ TECNOLOGÍAS PROPUESTAS

### Frontend:
- **React** (Next.js 14+ con App Router o Vite + React Router)
- **TypeScript**
- **Tailwind CSS**
- **Axios** (cliente HTTP)
- **React Context API** (estado global)
- **Zod** (validación de formularios)

### Backend:
- **Node.js** + **Express**
- **TypeScript**
- **Prisma** o **TypeORM** (ORM)
- **PostgreSQL** o **MySQL** (BD relacional)
- **JWT** (autenticación)
- **bcrypt** (hash de contraseñas)
- **Zod** (validación de DTOs)

### Herramientas:
- **Git** (control de versiones)
- **ESLint** + **Prettier** (código limpio)
- **Turborepo** o **Nx** (monorepo, opcional)

---

## 📋 HISTORIAS DE USUARIO A IMPLEMENTAR

### HU1: Carrito de Compras Persistente
- **Como** usuario (invitado o registrado)
- **Quiero** que mi carrito se guarde
- **Para** no perder mis productos al cerrar el navegador

### HU2: Mostrar Stock Disponible
- **Como** cliente
- **Quiero** ver el stock disponible por producto, talla y color
- **Para** saber si hay disponibilidad antes de comprar

### HU3: Registro y Login
- **Como** usuario
- **Quiero** registrarme e iniciar sesión
- **Para** acceder a mis pedidos y guardar mi información

### HU4: Recuperación de Contraseña
- **Como** usuario
- **Quiero** recuperar mi contraseña
- **Para** acceder a mi cuenta si la olvidé

### HU5: Gestión de Pedidos
- **Como** cliente
- **Quiero** crear pedidos, ver su estado y hacer seguimiento
- **Para** saber el estado de mis compras

### HU6: Proceso de Pago
- **Como** cliente
- **Quiero** pagar mis pedidos
- **Para** completar mi compra

---

## 🎯 PRÓXIMOS PASOS INMEDIATOS

1. **Revisar y aprobar este plan**
2. **Decidir stack tecnológico específico** (Next.js vs Vite, Prisma vs TypeORM)
3. **Crear estructura de carpetas**
4. **Inicializar proyectos** (frontend y backend)
5. **Comenzar con FASE 1 y FASE 2** (página web de marca)

---

## 📌 NOTAS IMPORTANTES

- **Separación de responsabilidades**: Cada módulo tiene su controller, service y repository
- **Código comentado**: Todo el código debe tener comentarios explicativos para la exposición
- **Buenas prácticas**: SOLID, DRY, Clean Code
- **Responsive**: La página debe verse bien en móvil, tablet y desktop
- **Arquitectura clara**: Fácil de explicar en una exposición académica

---

---

## 🚀 PLAN DE TRABAJO DETALLADO - PASO A PASO

> Este plan detallado será nuestro roadmap completo. Iremos marcando cada tarea conforme la completemos.

### 📍 ESTADO GENERAL DEL PROYECTO
- [x] **FASE 1**: Setup Inicial y Estructura Base ✅ **COMPLETADA**
- [x] **FASE 2**: Página Web de Marca (Frontend) ✅ **COMPLETADA**
- [ ] **FASE 3**: Base de Datos y Modelos 🔄 **PRÓXIMA**
- [ ] **FASE 4**: Backend - Autenticación
- [ ] **FASE 5**: Backend - Productos y Stock
- [ ] **FASE 6**: Backend - Carrito de Compras
- [ ] **FASE 7**: Backend - Pedidos
- [ ] **FASE 8**: Backend - Pagos
- [ ] **FASE 8.1**: Backend - Envíos (Shipping)
- [ ] **FASE 9**: Frontend - Integración con Backend
- [ ] **FASE 10**: Frontend - Funcionalidades Completas
- [ ] **FASE 11**: Documentación
- [ ] **FASE 12**: Testing y Ajustes Finales

---

## 📦 FASE 1: SETUP INICIAL Y ESTRUCTURA BASE

**Objetivo**: Configurar el entorno de desarrollo y crear la estructura base del proyecto.

### 1.1 Configuración del Monorepo
- [ ] Crear carpeta raíz `onexotic/`
- [ ] Inicializar `package.json` en la raíz
- [ ] Decidir herramienta de monorepo (Turborepo recomendado)
- [ ] Configurar `turbo.json` o equivalente
- [ ] Crear estructura base de carpetas:
  - [ ] `apps/web/`
  - [ ] `apps/api/`
  - [ ] `packages/` (opcional)
  - [ ] `docs/`
  - [ ] Mover `imagenes/` a `apps/web/public/imagenes/`

### 1.2 Setup Frontend (apps/web)
- [ ] Decidir framework: Next.js 14+ (App Router) o Vite + React Router
- [ ] Inicializar proyecto React con TypeScript
- [ ] Instalar dependencias base:
  - [ ] `react`, `react-dom`
  - [ ] `typescript`
  - [ ] `tailwindcss`, `postcss`, `autoprefixer`
  - [ ] `axios` (cliente HTTP)
  - [ ] `zod` (validaciones)
- [ ] Configurar `tailwind.config.js`
- [ ] Configurar `tsconfig.json`
- [ ] Crear `src/styles/globals.css` con Tailwind
- [ ] Crear estructura de carpetas según plan:
  - [ ] `src/app/` o `src/pages/`
  - [ ] `src/components/`
  - [ ] `src/features/`
  - [ ] `src/services/`
  - [ ] `src/context/`
  - [ ] `src/hooks/`
  - [ ] `src/utils/`
- [ ] Configurar `.gitignore`
- [ ] Crear `README.md` básico para apps/web

### 1.3 Setup Backend (apps/api)
- [ ] Inicializar proyecto Node.js con TypeScript
- [ ] Instalar dependencias base:
  - [ ] `express`
  - [ ] `typescript`, `ts-node`, `@types/node`
  - [ ] `prisma` o `typeorm` (decidir cuál)
  - [ ] `@prisma/client` (si Prisma) o `typeorm` + driver BD
  - [ ] `jsonwebtoken`, `@types/jsonwebtoken`
  - [ ] `bcrypt`, `@types/bcrypt`
  - [ ] `zod` (validaciones)
  - [ ] `cors`, `dotenv`
  - [ ] `express-validator` (opcional)
- [ ] Configurar `tsconfig.json`
- [ ] Crear estructura de carpetas:
  - [ ] `src/config/`
  - [ ] `src/modules/`
  - [ ] `src/db/`
  - [ ] `src/middlewares/`
  - [ ] `src/utils/`
- [ ] Crear `src/app.ts` (configuración Express)
- [ ] Crear `src/server.ts` (punto de entrada)
- [ ] Configurar variables de entorno (`.env.example`)
- [ ] Configurar `.gitignore`
- [ ] Crear `README.md` básico para apps/api

### 1.4 Configuración Base de Datos
- [ ] Decidir BD: PostgreSQL o MySQL
- [ ] Instalar y configurar BD local o usar servicio (Supabase, Railway, etc.)
- [ ] Si Prisma: crear `schema.prisma` básico
- [ ] Si TypeORM: crear configuración de conexión
- [ ] Probar conexión a BD

### 1.5 Configuración de Herramientas
- [ ] Configurar ESLint para frontend y backend
- [ ] Configurar Prettier
- [ ] Configurar scripts en `package.json`:
  - [ ] `dev`: ejecutar frontend y backend en paralelo
  - [ ] `build`: build de producción
  - [ ] `lint`: linter
- [ ] Inicializar Git (si no está)
- [ ] Primer commit: "Setup inicial del proyecto"

**Checkpoint FASE 1**: ✅ Proyecto inicializado, estructura creada, dependencias instaladas

---

## 🎨 FASE 2: PÁGINA WEB DE MARCA (FRONTEND)

**Objetivo**: Crear la página web responsive de la tienda OnExotic con React y Tailwind.

### 2.1 Componentes Base UI
- [ ] Crear `src/components/ui/Button.tsx`
  - [ ] Variantes (primary, secondary, outline)
  - [ ] Tamaños (sm, md, lg)
  - [ ] Estados (disabled, loading)
- [ ] Crear `src/components/ui/Input.tsx`
  - [ ] Tipos (text, email, password, number)
  - [ ] Estados de error
  - [ ] Placeholder y labels
- [ ] Crear `src/components/ui/Card.tsx`
  - [ ] Card básico reutilizable
  - [ ] Header, body, footer opcionales
- [ ] Crear `src/components/ui/Badge.tsx`
  - [ ] Badges de estado, categorías, etc.
- [ ] Crear `src/components/ui/Modal.tsx`
  - [ ] Modal reutilizable con overlay
  - [ ] Cerrar con X o click fuera

### 2.2 Layout Principal
- [ ] Crear `src/components/layout/Layout.tsx`
  - [ ] Wrapper principal
  - [ ] Integrar Header y Footer
- [ ] Crear `src/components/layout/Header.tsx`
  - [ ] Logo OnExotic (usar `logo01.jpeg` o `logo02.jpg`)
  - [ ] Menú de navegación (Home, Productos, Nosotros)
  - [ ] Icono de carrito con contador
  - [ ] Botones Login/Registro o menú de usuario
  - [ ] Responsive: menú hamburguesa en móvil
- [ ] Crear `src/components/layout/Footer.tsx`
  - [ ] Información de contacto
  - [ ] Links de navegación
  - [ ] Redes sociales (opcional)
  - [ ] Copyright

### 2.3 Página Home
- [ ] Crear `src/app/(marketing)/page.tsx` o `src/pages/index.tsx`
- [ ] Hero Section:
  - [ ] Imagen de fondo o gradiente
  - [ ] Título principal "OnExotic"
  - [ ] Subtítulo descriptivo
  - [ ] Botón CTA "Ver Productos"
- [ ] Sección "Productos Destacados":
  - [ ] Grid de productos (usar datos mock por ahora)
  - [ ] Cards de productos con imagen, nombre, precio
- [ ] Sección "Sobre Nosotros" (breve):
  - [ ] Texto descriptivo de la marca
  - [ ] Imágenes o iconos
- [ ] Asegurar diseño responsive (mobile-first)

### 2.4 Página de Productos
- [ ] Crear `src/app/(shop)/productos/page.tsx` o `src/pages/productos.tsx`
- [ ] Header de página con título
- [ ] Filtros básicos (por ahora solo UI, sin funcionalidad):
  - [ ] Filtro por categoría
  - [ ] Filtro por precio
  - [ ] Ordenamiento (precio, nombre)
- [ ] Grid de productos:
  - [ ] Crear `src/components/shop/ProductCard.tsx`
    - [ ] Imagen del producto
    - [ ] Nombre
    - [ ] Precio
    - [ ] Botón "Ver Detalle" o "Agregar al Carrito"
  - [ ] Crear `src/components/shop/ProductGrid.tsx`
    - [ ] Grid responsive (1 col móvil, 2-3 tablet, 4 desktop)
- [ ] Paginación básica (opcional)
- [ ] Usar datos mock de productos

### 2.5 Página Detalle de Producto
- [ ] Crear `src/app/(shop)/productos/[id]/page.tsx` o `src/pages/productos/[id].tsx`
- [ ] Crear `src/components/shop/ProductDetail.tsx`
- [ ] Layout de dos columnas (móvil: apilado):
  - [ ] Columna izquierda: Galería de imágenes
  - [ ] Columna derecha:
    - [ ] Nombre del producto
    - [ ] Precio
    - [ ] Descripción
    - [ ] Selector de talla (crear `FilterTallas.tsx`)
    - [ ] Selector de color (crear `FilterColores.tsx`)
    - [ ] Mostrar stock disponible (crear `StockBadge.tsx`)
    - [ ] Selector de cantidad
    - [ ] Botón "Agregar al Carrito"
- [ ] Sección de productos relacionados (opcional)

### 2.6 Página Nosotros
- [ ] Crear `src/app/(marketing)/nosotros/page.tsx` o `src/pages/nosotros.tsx`
- [ ] Contenido sobre la marca OnExotic
- [ ] Diseño atractivo con imágenes

### 2.7 Estilos y Responsive
- [ ] Revisar todas las páginas en diferentes tamaños:
  - [ ] Móvil (320px - 768px)
  - [ ] Tablet (768px - 1024px)
  - [ ] Desktop (1024px+)
- [ ] Ajustar breakpoints de Tailwind si es necesario
- [ ] Asegurar que todos los componentes sean responsive
- [ ] Probar navegación en móvil (menú hamburguesa)

### 2.8 Integración de Assets
- [ ] Mover logos a `apps/web/public/imagenes/`
- [ ] Usar logos en Header
- [ ] Preparar estructura para imágenes de productos (crear carpeta)

**Checkpoint FASE 2**: ✅ Página web de marca completa, responsive, con todas las páginas básicas

---

## 🗄️ FASE 3: BASE DE DATOS Y MODELOS

**Objetivo**: Diseñar e implementar el esquema completo de la base de datos.

### 3.1 Diseño del Esquema ER Consolidado
- [ ] **Consolidar diagrama ER definitivo** usando modelo unificado:
  - [ ] Usar modelo de Práctica 2 como base (limpio y probado)
  - [ ] Asegurar separación clara: Carrito (temporal) vs Pedido (confirmado)
  - [ ] Descartar tablas separadas por tipo (PANTALON, CASACA, etc.)
  - [ ] Descartar mezcla de Carrito con Factura
  - [ ] Documentar qué versiones anteriores se descartan
- [ ] Crear diagrama ER definitivo (en `docs/diagramas/ER-definitivo.png` o `.drawio`)
- [ ] Documentar todas las entidades y relaciones del modelo consolidado:
  - [ ] Usuario (cliente/admin)
  - [ ] Producto
  - [ ] VarianteProducto (talla, color, stock) - reemplaza tablas por tipo
  - [ ] Carrito (independiente, temporal)
  - [ ] ItemCarrito
  - [ ] Pedido (orden confirmada)
  - [ ] DetallePedido (con snapshots)
  - [ ] Pago (se crea solo al confirmar pedido)
  - [ ] Envio (opcional pero recomendado)

### 3.2 Implementación en Prisma/TypeORM
- [ ] Si Prisma: actualizar `schema.prisma` con todos los modelos
- [ ] Si TypeORM: crear entidades en `src/db/entities/`
- [ ] Definir relaciones:
  - [ ] Usuario → Carrito (1:N)
  - [ ] Usuario → Pedido (1:N)
  - [ ] Producto → VarianteProducto (1:N)
  - [ ] Carrito → ItemCarrito (1:N)
  - [ ] Pedido → DetallePedido (1:N)
  - [ ] Pedido → Pago (1:1)
  - [ ] Pedido → Envio (1:1, opcional)
- [ ] Agregar índices necesarios
- [ ] Agregar constraints (unique, foreign keys)

### 3.3 Migraciones
- [ ] Generar primera migración
- [ ] Revisar SQL generado
- [ ] Aplicar migración a BD de desarrollo
- [ ] Verificar que las tablas se crearon correctamente

### 3.4 Seed de Datos
- [ ] Crear `src/db/seed/seed.ts`
- [ ] Crear datos de prueba:
  - [ ] 2-3 usuarios de prueba
  - [ ] 10-15 productos de ropa réplica/urbana
  - [ ] Variantes de productos (diferentes tallas y colores)
  - [ ] Stock inicial para cada variante
- [ ] Crear `src/db/seed/products.json` con datos estructurados
- [ ] Ejecutar seed
- [ ] Verificar datos en BD

### 3.5 Configuración de Repositorios Base
- [ ] Crear interfaces base para repositorios (si TypeORM)
- [ ] Configurar conexión a BD en `src/config/database.ts`
- [ ] Probar conexión y queries básicas

**Checkpoint FASE 3**: ✅ Base de datos creada, migraciones aplicadas, datos de prueba insertados

---

## 🔐 FASE 4: BACKEND - AUTENTICACIÓN

**Objetivo**: Implementar sistema completo de autenticación (registro, login, recuperación de contraseña).

### 4.1 Módulo de Usuarios (Base)
- [ ] Crear `src/modules/users/users.types.ts`
  - [ ] Interface `User`
  - [ ] DTOs: `CreateUserDto`, `UpdateUserDto`
- [ ] Crear `src/modules/users/users.repository.ts`
  - [ ] `create(userData)`
  - [ ] `findByEmail(email)`
  - [ ] `findById(id)`
  - [ ] `update(id, userData)`
- [ ] Crear `src/modules/users/users.service.ts`
  - [ ] `createUser(userData)` - hashear password
  - [ ] `getUserById(id)`
  - [ ] `updateUser(id, userData)`
- [ ] Crear `src/modules/users/users.controller.ts`
  - [ ] `GET /api/users/:id` (protegida)
  - [ ] `PUT /api/users/:id` (protegida)
- [ ] Crear `src/modules/users/users.routes.ts`
- [ ] Registrar rutas en `app.ts`

### 4.2 Utilidades de Autenticación
- [ ] Crear `src/utils/jwt.ts`
  - [ ] `generateToken(userId, email)`
  - [ ] `verifyToken(token)`
- [ ] Crear `src/utils/bcrypt.ts`
  - [ ] `hashPassword(password)`
  - [ ] `comparePassword(password, hash)`
- [ ] Configurar variables de entorno (JWT_SECRET, JWT_EXPIRES_IN)

### 4.3 Módulo de Autenticación - Registro
- [ ] Crear `src/modules/auth/auth.types.ts`
  - [ ] DTOs: `RegisterDto`, `LoginDto`, `ForgotPasswordDto`, `ResetPasswordDto`
- [ ] Crear `src/modules/auth/auth.repository.ts` (si necesario)
- [ ] Crear `src/modules/auth/auth.service.ts`
  - [ ] `register(registerData)`
    - [ ] Validar que email no exista
    - [ ] Hashear contraseña
    - [ ] Crear usuario
    - [ ] Retornar usuario (sin password)
- [ ] Crear `src/modules/auth/auth.controller.ts`
  - [ ] `POST /api/auth/register`
    - [ ] Validar DTO con Zod
    - [ ] Llamar a service
    - [ ] Retornar usuario y token JWT
- [ ] Probar endpoint con Postman/Thunder Client

### 4.4 Módulo de Autenticación - Login
- [ ] En `auth.service.ts`:
  - [ ] `login(email, password)`
    - [ ] Buscar usuario por email
    - [ ] Verificar contraseña
    - [ ] Generar JWT
    - [ ] Retornar usuario y token
- [ ] En `auth.controller.ts`:
  - [ ] `POST /api/auth/login`
    - [ ] Validar DTO
    - [ ] Llamar a service
    - [ ] Retornar token y usuario
- [ ] Probar endpoint

### 4.5 Middleware de Autenticación
- [ ] Crear `src/middlewares/auth.middleware.ts`
  - [ ] `authenticateToken(req, res, next)`
  - [ ] Extraer token de header `Authorization: Bearer <token>`
  - [ ] Verificar token
  - [ ] Agregar `req.user` con datos del usuario
  - [ ] Manejar errores (token inválido, expirado)
- [ ] Probar middleware en ruta protegida

### 4.6 Recuperación de Contraseña
- [ ] Crear tabla/modelo `PasswordResetToken` (opcional) o usar campo en Usuario
- [ ] En `auth.service.ts`:
  - [ ] `forgotPassword(email)`
    - [ ] Buscar usuario
    - [ ] Generar token de recuperación
    - [ ] Guardar token y expiración
    - [ ] Enviar email (simular por ahora, solo log)
- [ ] En `auth.controller.ts`:
  - [ ] `POST /api/auth/forgot-password`
- [ ] En `auth.service.ts`:
  - [ ] `resetPassword(token, newPassword)`
    - [ ] Validar token
    - [ ] Verificar expiración
    - [ ] Actualizar contraseña
    - [ ] Invalidar token
- [ ] En `auth.controller.ts`:
  - [ ] `POST /api/auth/reset-password`
- [ ] Nota: Integración real de email se hará después (usar servicio como SendGrid, Nodemailer)

### 4.7 Middleware de Manejo de Errores
- [ ] Crear `src/middlewares/error.middleware.ts`
  - [ ] Manejar errores de validación
  - [ ] Manejar errores de autenticación
  - [ ] Formatear respuestas de error consistentes
- [ ] Registrar middleware en `app.ts`

### 4.8 Validaciones
- [ ] Crear schemas Zod en `auth.dto.ts` o archivo separado
- [ ] Validar todos los DTOs de auth
- [ ] Crear `src/middlewares/validation.middleware.ts` (opcional)

**Checkpoint FASE 4**: ✅ Sistema de autenticación completo funcionando, endpoints probados

---

## 📦 FASE 5: BACKEND - PRODUCTOS Y STOCK

**Objetivo**: Implementar CRUD de productos y gestión de stock por talla y color.

### 5.1 Módulo de Productos - Base
- [ ] Crear `src/modules/products/products.types.ts`
  - [ ] Interface `Product`, `ProductVariant`
  - [ ] DTOs: `CreateProductDto`, `UpdateProductDto`, `CreateVariantDto`
- [ ] Crear `src/modules/products/products.repository.ts`
  - [ ] `findAll(filters?)` - con paginación
  - [ ] `findById(id)` - con variantes
  - [ ] `create(productData)`
  - [ ] `update(id, productData)`
  - [ ] `delete(id)`
  - [ ] `search(query)` - búsqueda por nombre/descripción
- [ ] Crear `src/modules/products/products.service.ts`
  - [ ] `getAllProducts(filters, pagination)`
  - [ ] `getProductById(id)` - incluir variantes y stock
  - [ ] `createProduct(productData)`
  - [ ] `updateProduct(id, productData)`
  - [ ] `deleteProduct(id)`
  - [ ] `searchProducts(query)`

### 5.2 Módulo de Variantes de Producto
- [ ] Crear `src/modules/products/variants.repository.ts`
  - [ ] `findByProductId(productId)`
  - [ ] `findById(id)`
  - [ ] `create(variantData)`
  - [ ] `update(id, variantData)`
  - [ ] `updateStock(id, quantity)` - incrementar/decrementar
  - [ ] `checkStock(id, quantity)` - verificar disponibilidad
- [ ] En `products.service.ts`:
  - [ ] `getProductVariants(productId)`
  - [ ] `createVariant(productId, variantData)`
  - [ ] `updateVariantStock(variantId, quantity)`
  - [ ] `checkVariantStock(variantId, quantity)`

### 5.3 Controlador de Productos
- [ ] Crear `src/modules/products/products.controller.ts`
  - [ ] `GET /api/products` - listar con filtros
    - [ ] Query params: `category`, `minPrice`, `maxPrice`, `search`, `page`, `limit`
  - [ ] `GET /api/products/:id` - detalle con variantes y stock
  - [ ] `POST /api/products` - crear (protegida, solo admin)
  - [ ] `PUT /api/products/:id` - actualizar (protegida, solo admin)
  - [ ] `DELETE /api/products/:id` - eliminar (protegida, solo admin)
  - [ ] `GET /api/products/:id/variants` - obtener variantes
  - [ ] `POST /api/products/:id/variants` - crear variante (protegida)
  - [ ] `PUT /api/products/variants/:id/stock` - actualizar stock (protegida)

### 5.4 Filtros y Búsqueda
- [ ] Implementar filtros en repository:
  - [ ] Por categoría
  - [ ] Por rango de precio
  - [ ] Por marca
  - [ ] Búsqueda por texto (nombre, descripción)
- [ ] Implementar ordenamiento:
  - [ ] Por precio (asc/desc)
  - [ ] Por nombre
  - [ ] Por fecha de creación
- [ ] Implementar paginación

### 5.5 Rutas y Middleware
- [ ] Crear `src/modules/products/products.routes.ts`
- [ ] Registrar rutas en `app.ts`
- [ ] Crear middleware de autorización (solo admin para crear/editar)
- [ ] Probar todos los endpoints

**Checkpoint FASE 5**: ✅ CRUD de productos completo, gestión de variantes y stock funcionando

---

## 🛒 FASE 6: BACKEND - CARRITO DE COMPRAS

**Objetivo**: Implementar carrito persistente para usuarios autenticados e invitados.

### 6.1 Módulo de Carrito - Base
- [ ] Crear `src/modules/cart/cart.types.ts`
  - [ ] Interface `Cart`, `CartItem`
  - [ ] DTOs: `AddToCartDto`, `UpdateCartItemDto`
- [ ] Crear `src/modules/cart/cart.repository.ts`
  - [ ] `findByUserId(userId)` - carrito de usuario
  - [ ] `findBySessionId(sessionId)` - carrito de invitado
  - [ ] `create(cartData)`
  - [ ] `findOrCreate(userId?, sessionId?)` - obtener o crear carrito
  - [ ] `clearCart(cartId)` - vaciar carrito
- [ ] Crear `src/modules/cart/cart-items.repository.ts`
  - [ ] `findByCartId(cartId)`
  - [ ] `findByCartAndVariant(cartId, variantId)`
  - [ ] `create(itemData)`
  - [ ] `update(id, itemData)`
  - [ ] `delete(id)`
  - [ ] `deleteByCartId(cartId)`

### 6.2 Lógica de Negocio del Carrito
- [ ] Crear `src/modules/cart/cart.service.ts`
  - [ ] `getCart(userId?, sessionId?)`
    - [ ] Obtener o crear carrito
    - [ ] Cargar items con información de productos
    - [ ] Calcular totales
  - [ ] `addToCart(userId?, sessionId?, variantId, quantity)`
    - [ ] Validar stock disponible
    - [ ] Obtener o crear carrito
    - [ ] Si item ya existe, actualizar cantidad (validar stock)
    - [ ] Si no existe, crear nuevo item
    - [ ] Actualizar fecha de carrito
  - [ ] `updateCartItem(cartItemId, quantity)`
    - [ ] Validar stock
    - [ ] Actualizar cantidad
  - [ ] `removeFromCart(cartItemId)`
  - [ ] `clearCart(userId?, sessionId?)`
  - [ ] `mergeCarts(guestCartId, userId)` - fusionar carrito de invitado al registrarse

### 6.3 Validación de Stock
- [ ] En `cart.service.ts`, antes de agregar/actualizar:
  - [ ] Llamar a `products.service.checkVariantStock()`
  - [ ] Si no hay stock suficiente, lanzar error
  - [ ] Mensaje claro de error

### 6.4 Controlador de Carrito
- [ ] Crear `src/modules/cart/cart.controller.ts`
  - [ ] `GET /api/cart` - obtener carrito actual
    - [ ] Si usuario autenticado: usar `userId`
    - [ ] Si invitado: usar `sessionId` de cookie/header
  - [ ] `POST /api/cart/items` - agregar item
    - [ ] Body: `variantId`, `quantity`
  - [ ] `PUT /api/cart/items/:id` - actualizar cantidad
  - [ ] `DELETE /api/cart/items/:id` - eliminar item
  - [ ] `DELETE /api/cart` - vaciar carrito
  - [ ] `POST /api/cart/merge` - fusionar carritos (al hacer login)

### 6.5 Gestión de Session ID para Invitados
- [ ] Crear middleware o utilidad para generar/obtener `sessionId`
- [ ] Guardar `sessionId` en cookie o header
- [ ] Si usuario se registra/loguea, fusionar carrito de invitado

### 6.6 Rutas
- [ ] Crear `src/modules/cart/cart.routes.ts`
- [ ] Registrar rutas en `app.ts`
- [ ] Middleware opcional: autenticación no requerida (manejar ambos casos)
- [ ] Probar endpoints:
  - [ ] Carrito de invitado
  - [ ] Carrito de usuario autenticado
  - [ ] Fusionar carritos

**Checkpoint FASE 6**: ✅ Carrito persistente funcionando para usuarios e invitados

---

## 📋 FASE 7: BACKEND - PEDIDOS

**Objetivo**: Implementar sistema completo de gestión de pedidos.

### 7.1 Módulo de Pedidos - Base
- [ ] Crear `src/modules/orders/orders.types.ts`
  - [ ] Interface `Order`, `OrderDetail`
  - [ ] Enum `OrderStatus`
  - [ ] DTOs: `CreateOrderDto`, `UpdateOrderStatusDto`
- [ ] Crear `src/modules/orders/orders.repository.ts`
  - [ ] `create(orderData)`
  - [ ] `findById(id)`
  - [ ] `findByUserId(userId)` - pedidos de un usuario
  - [ ] `updateStatus(id, status)`
  - [ ] `update(id, orderData)`
- [ ] Crear `src/modules/orders/order-details.repository.ts`
  - [ ] `create(detailData)`
  - [ ] `findByOrderId(orderId)`
  - [ ] `bulkCreate(details)` - crear múltiples detalles

### 7.2 Lógica de Negocio de Pedidos
- [ ] Crear `src/modules/orders/orders.service.ts`
  - [ ] `createOrder(userId, cartId, shippingAddress)`
    - [ ] Obtener carrito con items
    - [ ] Validar que carrito no esté vacío
    - [ ] Validar stock de todos los items
    - [ ] Calcular totales (subtotal, impuestos si hay, envío, total)
    - [ ] Crear pedido con estado "pendiente"
    - [ ] Crear detalles de pedido
    - [ ] NO actualizar stock aún (se hará al confirmar pago)
    - [ ] Vaciar carrito
    - [ ] Retornar pedido completo
  - [ ] `getOrderById(id, userId?)` - con detalles y productos
  - [ ] `getUserOrders(userId, filters?)`
  - [ ] `updateOrderStatus(id, status, userId?)`
    - [ ] Validar transiciones de estado
    - [ ] Si se confirma: actualizar stock
    - [ ] Si se cancela: revertir stock (si ya se había descontado)
  - [ ] `calculateTotals(items)` - calcular totales

### 7.3 Validación de Stock al Crear Pedido
- [ ] Antes de crear pedido:
  - [ ] Verificar stock de cada variante
  - [ ] Si algún item no tiene stock suficiente, lanzar error
  - [ ] Listar items con problemas de stock

### 7.4 Actualización de Stock
- [ ] Al confirmar pedido (cambiar a "confirmado"):
  - [ ] Para cada detalle de pedido:
    - [ ] Descontar stock de la variante
    - [ ] Si stock llega a 0, marcar como agotado (opcional)

### 7.5 Controlador de Pedidos
- [ ] Crear `src/modules/orders/orders.controller.ts`
  - [ ] `POST /api/orders` - crear pedido desde carrito
    - [ ] Body: `cartId`, `shippingAddress`
    - [ ] Protegida (requiere autenticación)
  - [ ] `GET /api/orders` - listar pedidos del usuario
    - [ ] Query params: `status`, `page`, `limit`
    - [ ] Protegida
  - [ ] `GET /api/orders/:id` - detalle de pedido
    - [ ] Protegida (solo el dueño o admin)
  - [ ] `PUT /api/orders/:id/status` - actualizar estado
    - [ ] Protegida (solo admin o el dueño para cancelar)
  - [ ] `GET /api/orders/:id/tracking` - información de seguimiento

### 7.6 Estados de Pedido
- [ ] Definir estados:
  - [ ] `pendiente` - creado, esperando pago
  - [ ] `confirmado` - pago confirmado, en preparación
  - [ ] `en_preparacion` - preparando pedido
  - [ ] `enviado` - enviado, en tránsito
  - [ ] `entregado` - entregado al cliente
  - [ ] `cancelado` - cancelado
- [ ] Validar transiciones de estado (no permitir saltos inválidos)

### 7.7 Rutas
- [ ] Crear `src/modules/orders/orders.routes.ts`
- [ ] Registrar rutas en `app.ts`
- [ ] Probar flujo completo:
  - [ ] Crear pedido desde carrito
  - [ ] Ver pedidos del usuario
  - [ ] Ver detalle de pedido
  - [ ] Actualizar estado (como admin)

**Checkpoint FASE 7**: ✅ Sistema de pedidos completo, creación y gestión de estados funcionando

---

## 💳 FASE 8: BACKEND - PAGOS

**Objetivo**: Implementar sistema de pagos (simulado o integración real).

### 8.1 Módulo de Pagos - Base
- [ ] Crear `src/modules/payments/payments.types.ts`
  - [ ] Interface `Payment`
  - [ ] Enum `PaymentMethod`, `PaymentStatus`
  - [ ] DTOs: `CreatePaymentDto`, `ProcessPaymentDto`
- [ ] Crear `src/modules/payments/payments.repository.ts`
  - [ ] `create(paymentData)`
  - [ ] `findById(id)`
  - [ ] `findByOrderId(orderId)`
  - [ ] `updateStatus(id, status, transactionId?)`

### 8.2 Lógica de Negocio de Pagos
- [ ] Crear `src/modules/payments/payments.service.ts`
  - [ ] `createPayment(orderId, paymentMethod, amount)`
    - [ ] Validar que pedido existe y está en "pendiente"
    - [ ] Validar que monto coincide con total del pedido
    - [ ] Crear registro de pago con estado "pendiente"
  - [ ] `processPayment(paymentId, paymentData)`
    - [ ] Simular procesamiento de pago (o integrar pasarela real)
    - [ ] Si exitoso:
      - [ ] Actualizar estado de pago a "completado"
      - [ ] Actualizar estado de pedido a "confirmado"
      - [ ] Actualizar stock
    - [ ] Si fallido:
      - [ ] Actualizar estado de pago a "fallido"
      - [ ] Mantener pedido en "pendiente"
  - [ ] `getPaymentByOrderId(orderId)`

### 8.3 Simulación de Pago (Para Desarrollo)
- [ ] Crear función `simulatePayment(cardNumber, cvv, expiry)`
  - [ ] Validar formato de tarjeta (Luhn algorithm opcional)
  - [ ] Simular delay de procesamiento
  - [ ] Retornar éxito/fallo aleatorio o basado en datos
- [ ] Nota: Para producción, integrar pasarela real (Stripe, PayPal, etc.)

### 8.4 Controlador de Pagos
- [ ] Crear `src/modules/payments/payments.controller.ts`
  - [ ] `POST /api/payments` - crear pago
    - [ ] Body: `orderId`, `paymentMethod`, `cardData` (si tarjeta)
    - [ ] Protegida
  - [ ] `POST /api/payments/:id/process` - procesar pago
    - [ ] Body: datos de tarjeta u otro método
    - [ ] Protegida
  - [ ] `GET /api/payments/order/:orderId` - obtener pago de un pedido
    - [ ] Protegida

### 8.5 Integración con Pedidos
- [ ] Al procesar pago exitosamente:
  - [ ] Llamar a `orders.service.updateOrderStatus()` para confirmar
  - [ ] Asegurar que stock se actualice correctamente

### 8.6 Rutas
- [ ] Crear `src/modules/payments/payments.routes.ts`
- [ ] Registrar rutas en `app.ts`
- [ ] Probar flujo:
  - [ ] Crear pedido
  - [ ] Crear pago
  - [ ] Procesar pago
  - [ ] Verificar que pedido se confirma

**Checkpoint FASE 8**: ✅ Sistema de pagos funcionando (simulado), integrado con pedidos

---

## 🔌 FASE 9: FRONTEND - INTEGRACIÓN CON BACKEND

**Objetivo**: Conectar el frontend con la API del backend.

### 9.1 Cliente API Base
- [ ] Crear `src/services/apiClient.ts`
  - [ ] Configurar axios con baseURL
  - [ ] Interceptor para agregar token JWT
  - [ ] Interceptor para manejar errores (401, 403, 500)
  - [ ] Interceptor para refrescar token (opcional)
- [ ] Configurar variables de entorno (NEXT_PUBLIC_API_URL o VITE_API_URL)

### 9.2 Servicios de API
- [ ] Crear `src/services/authService.ts`
  - [ ] `register(data)`
  - [ ] `login(email, password)`
  - [ ] `logout()`
  - [ ] `forgotPassword(email)`
  - [ ] `resetPassword(token, newPassword)`
  - [ ] `getCurrentUser()`
- [ ] Crear `src/services/productService.ts`
  - [ ] `getProducts(filters?)`
  - [ ] `getProductById(id)`
  - [ ] `searchProducts(query)`
- [ ] Crear `src/services/cartService.ts`
  - [ ] `getCart()`
  - [ ] `addToCart(variantId, quantity)`
  - [ ] `updateCartItem(itemId, quantity)`
  - [ ] `removeFromCart(itemId)`
  - [ ] `clearCart()`
- [ ] Crear `src/services/orderService.ts`
  - [ ] `createOrder(cartId, shippingAddress)`
  - [ ] `getOrders(filters?)`
  - [ ] `getOrderById(id)`
  - [ ] `getOrderTracking(id)`
- [ ] Crear `src/services/paymentService.ts`
  - [ ] `createPayment(orderId, paymentMethod, cardData)`
  - [ ] `processPayment(paymentId, paymentData)`
  - [ ] `getPaymentByOrderId(orderId)`

### 9.3 Contextos Globales
- [ ] Crear `src/context/AuthContext.tsx`
  - [ ] Estado: `user`, `isAuthenticated`, `isLoading`
  - [ ] Funciones: `login`, `logout`, `register`
  - [ ] Persistir token en localStorage
  - [ ] Cargar usuario al iniciar app
- [ ] Crear `src/context/CartContext.tsx`
  - [ ] Estado: `cart`, `items`, `total`, `itemCount`
  - [ ] Funciones: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`
  - [ ] Sincronizar con backend
  - [ ] Persistir en localStorage (backup)
- [ ] Crear `src/app/layout.tsx` o wrapper para proveer contextos

### 9.4 Hooks Personalizados
- [ ] Crear `src/hooks/useAuth.ts`
  - [ ] Hook que usa `AuthContext`
  - [ ] Retornar `{ user, login, logout, register, isLoading }`
- [ ] Crear `src/hooks/useCart.ts`
  - [ ] Hook que usa `CartContext`
  - [ ] Retornar funciones y estado del carrito
- [ ] Crear `src/hooks/useLocalStorage.ts`
  - [ ] Hook genérico para localStorage
- [ ] Crear `src/hooks/useApi.ts` (opcional)
  - [ ] Hook para manejar loading y errores en llamadas API

### 9.5 Manejo de Errores
- [ ] Crear componente `src/components/ui/ErrorMessage.tsx`
- [ ] Crear utilidad para formatear errores de API
- [ ] Mostrar errores de forma amigable en UI

### 9.6 Testing de Integración
- [ ] Probar que todos los servicios se conectan correctamente
- [ ] Verificar que tokens se guardan y envían
- [ ] Probar flujo completo: login → ver productos → agregar al carrito

**Checkpoint FASE 9**: ✅ Frontend conectado con backend, servicios y contextos funcionando

---

## 🎨 FASE 10: FRONTEND - FUNCIONALIDADES COMPLETAS

**Objetivo**: Completar todas las páginas y funcionalidades del frontend.

### 10.1 Páginas de Autenticación
- [ ] Actualizar `src/app/(auth)/login/page.tsx`
  - [ ] Formulario con email y password
  - [ ] Validación con Zod
  - [ ] Llamar a `authService.login()`
  - [ ] Manejar errores
  - [ ] Redirigir después de login
  - [ ] Opción "¿Olvidaste tu contraseña?"
- [ ] Actualizar `src/app/(auth)/registro/page.tsx`
  - [ ] Formulario completo (nombre, apellido, email, password, confirmar password)
  - [ ] Validación
  - [ ] Llamar a `authService.register()`
  - [ ] Mostrar mensaje de éxito
  - [ ] Redirigir a login o directamente loguear
- [ ] Actualizar `src/app/(auth)/recuperar-clave/page.tsx`
  - [ ] Formulario para email
  - [ ] Enviar solicitud
  - [ ] Mostrar mensaje de confirmación
- [ ] Crear página de reset password (si se implementa link por email)
- [ ] Proteger rutas que requieren autenticación

### 10.2 Página de Productos (Actualizada)
- [ ] Actualizar `src/app/(shop)/productos/page.tsx`
  - [ ] Cargar productos desde API
  - [ ] Implementar filtros funcionales
  - [ ] Implementar búsqueda
  - [ ] Paginación
  - [ ] Loading states
  - [ ] Estados vacíos
- [ ] Actualizar `ProductCard.tsx`
  - [ ] Mostrar datos reales
  - [ ] Botón "Agregar al Carrito" funcional
  - [ ] Link a detalle

### 10.3 Página Detalle de Producto (Actualizada)
- [ ] Actualizar `src/app/(shop)/productos/[id]/page.tsx`
  - [ ] Cargar producto desde API
  - [ ] Mostrar variantes disponibles
  - [ ] Selector de talla funcional
  - [ ] Selector de color funcional
  - [ ] Mostrar stock real por variante
  - [ ] Selector de cantidad
  - [ ] Botón "Agregar al Carrito" funcional
  - [ ] Loading y error states

### 10.4 Página de Carrito
- [ ] Crear `src/app/(shop)/carrito/page.tsx`
  - [ ] Listar items del carrito
  - [ ] Mostrar imagen, nombre, talla, color, precio, cantidad
  - [ ] Botones para actualizar cantidad
  - [ ] Botón para eliminar item
  - [ ] Resumen: subtotal, envío, total
  - [ ] Botón "Continuar al Checkout"
  - [ ] Estado vacío (carrito vacío)
  - [ ] Loading states
- [ ] Crear `src/components/shop/CartItem.tsx`
- [ ] Crear `src/components/shop/CartSummary.tsx`

### 10.5 Página de Checkout
- [ ] Crear `src/app/(shop)/checkout/page.tsx`
  - [ ] Requerir autenticación (redirigir si no está logueado)
  - [ ] Formulario de dirección de envío
  - [ ] Resumen del pedido (items, totales)
  - [ ] Selección de método de pago
  - [ ] Formulario de tarjeta (si se selecciona tarjeta)
  - [ ] Validaciones
  - [ ] Botón "Realizar Pedido"
  - [ ] Procesar pedido:
    - [ ] Crear pedido
    - [ ] Crear pago
    - [ ] Procesar pago
    - [ ] Mostrar resultado (éxito/error)
    - [ ] Redirigir a detalle de pedido si éxito

### 10.6 Página de Pedidos
- [ ] Crear `src/app/(shop)/pedidos/page.tsx`
  - [ ] Requerir autenticación
  - [ ] Listar pedidos del usuario
  - [ ] Filtros por estado
  - [ ] Cards de pedidos con:
    - [ ] Número de pedido
    - [ ] Fecha
    - [ ] Estado (badge)
    - [ ] Total
    - [ ] Link a detalle
  - [ ] Loading y estados vacíos
- [ ] Crear `src/components/pedidos/OrderCard.tsx`
- [ ] Crear `src/components/pedidos/StatusBadge.tsx`

### 10.7 Página Detalle de Pedido
- [ ] Crear `src/app/(shop)/pedidos/[id]/page.tsx`
  - [ ] Cargar pedido desde API
  - [ ] Mostrar información completa:
    - [ ] Número y fecha
    - [ ] Estado actual
    - [ ] Dirección de envío
    - [ ] Items del pedido (tabla)
    - [ ] Totales
    - [ ] Información de pago
    - [ ] Tracking (si está enviado)
  - [ ] Timeline de estados (opcional)
  - [ ] Botón "Cancelar Pedido" (si está pendiente)
- [ ] Crear `src/components/pedidos/OrderDetail.tsx`
- [ ] Crear `src/components/pedidos/OrderTracking.tsx` (opcional)

### 10.8 Actualizar Header
- [ ] Actualizar `Header.tsx`
  - [ ] Mostrar contador de items del carrito (desde context)
  - [ ] Mostrar menú de usuario si está autenticado
  - [ ] Opción de logout
  - [ ] Link a "Mis Pedidos"

### 10.9 Mejoras de UX
- [ ] Agregar toasts/notificaciones para acciones (agregar al carrito, crear pedido, etc.)
- [ ] Agregar loading spinners donde sea necesario
- [ ] Mejorar mensajes de error
- [ ] Agregar confirmaciones para acciones importantes (eliminar item, cancelar pedido)

### 10.10 Responsive Final
- [ ] Revisar todas las páginas nuevas en móvil, tablet y desktop
- [ ] Ajustar layouts si es necesario
- [ ] Probar navegación completa

**Checkpoint FASE 10**: ✅ Frontend completo con todas las funcionalidades integradas

---

## 📚 FASE 11: DOCUMENTACIÓN

**Objetivo**: Crear toda la documentación necesaria para el curso.

### 11.1 Documentación de Requisitos
- [ ] Crear `docs/requisitos/historias-usuario.md`
  - [ ] Documentar todas las HU implementadas
  - [ ] Criterios de aceptación
- [ ] Crear `docs/requisitos/casos-uso.md`
  - [ ] Casos de uso principales
  - [ ] Flujos de usuario

### 11.2 Diagramas
- [ ] Crear `docs/diagramas/diagrama-er.png` o `.drawio`
  - [ ] Diagrama entidad-relación completo
  - [ ] Todas las entidades y relaciones
- [ ] Crear `docs/diagramas/diagrama-clases.md` o imagen
  - [ ] Diagrama de clases del backend
  - [ ] Módulos y relaciones
- [ ] Crear `docs/diagramas/diagrama-casos-uso.md` o imagen
  - [ ] Diagrama de casos de uso UML
- [ ] Crear `docs/diagramas/diagrama-secuencia.md` o imagen
  - [ ] Diagrama de secuencia: Crear Pedido
  - [ ] Diagrama de secuencia: Proceso de Pago
- [ ] Crear `docs/diagramas/arquitectura.md` o imagen
  - [ ] Diagrama de arquitectura en capas
  - [ ] Flujo de datos

### 11.3 Documentación de API
- [ ] Crear `docs/api/endpoints.md` o usar Swagger/OpenAPI
  - [ ] Documentar todos los endpoints
  - [ ] Request/Response examples
  - [ ] Códigos de error
- [ ] Opcional: Configurar Swagger UI

### 11.4 README Principal
- [ ] Actualizar `README.md` en la raíz
  - [ ] Descripción del proyecto
  - [ ] Stack tecnológico
  - [ ] Estructura del proyecto
  - [ ] Instrucciones de instalación
  - [ ] Instrucciones de ejecución
  - [ ] Variables de entorno
  - [ ] Scripts disponibles
  - [ ] Estructura de la BD
  - [ ] Endpoints principales

### 11.5 Documentación de Prácticas
- [ ] Crear `docs/practicas/arquitectura.md`
  - [ ] Explicar arquitectura en capas
  - [ ] Justificar decisiones de diseño
- [ ] Crear `docs/practicas/patrones.md`
  - [ ] Patrones de diseño utilizados
  - [ ] Ejemplos en el código

### 11.6 Comentarios en el Código
- [ ] Revisar que todo el código tenga comentarios explicativos
- [ ] Comentar funciones complejas
- [ ] Comentar decisiones de negocio importantes
- [ ] Asegurar que sea fácil de explicar en exposición

**Checkpoint FASE 11**: ✅ Documentación completa, diagramas creados, código comentado

---

## ✅ FASE 12: TESTING Y AJUSTES FINALES

**Objetivo**: Testing básico, ajustes finales y preparación para exposición.

### 12.1 Testing Manual
- [ ] Probar flujo completo de usuario:
  - [ ] Registro
  - [ ] Login
  - [ ] Ver productos
  - [ ] Agregar al carrito (invitado)
  - [ ] Registrarse (fusionar carrito)
  - [ ] Agregar más productos
  - [ ] Checkout
  - [ ] Pago
  - [ ] Ver pedido
- [ ] Probar casos edge:
  - [ ] Carrito vacío
  - [ ] Producto sin stock
  - [ ] Pedido con items sin stock
  - [ ] Token expirado
  - [ ] Errores de red

### 12.2 Testing de Responsive
- [ ] Probar en diferentes dispositivos:
  - [ ] iPhone (375px)
  - [ ] Android (360px)
  - [ ] Tablet (768px)
  - [ ] Desktop (1920px)
- [ ] Ajustar cualquier problema encontrado

### 12.3 Ajustes de UI/UX
- [ ] Revisar colores y tipografía
- [ ] Ajustar espaciados
- [ ] Mejorar animaciones/transiciones (opcional)
- [ ] Asegurar accesibilidad básica (contraste, labels, etc.)

### 12.4 Optimizaciones
- [ ] Optimizar imágenes
- [ ] Revisar performance (lazy loading, code splitting)
- [ ] Revisar queries de BD (índices, N+1 queries)

### 12.5 Validaciones Finales
- [ ] Validar que todas las HU están implementadas
- [ ] Validar que la arquitectura en capas se respeta
- [ ] Validar que el código está comentado
- [ ] Validar que la documentación está completa

### 12.6 Preparación para Exposición
- [ ] Crear presentación (opcional, fuera del repo)
- [ ] Preparar demo:
  - [ ] Datos de prueba listos
  - [ ] Flujos a demostrar
  - [ ] Puntos clave a explicar
- [ ] Revisar que todo funciona en el entorno de demo

### 12.7 Limpieza Final
- [ ] Eliminar código comentado innecesario
- [ ] Eliminar console.logs de debug
- [ ] Revisar .gitignore
- [ ] Último commit: "Proyecto completo - listo para exposición"

**Checkpoint FASE 12**: ✅ Proyecto completo, testeado y listo para exposición

---

## 📊 PROGRESO GENERAL

**Última actualización**: [Se actualizará conforme avancemos]
**Estado actual**: 📋 Planificación completa - Listo para comenzar implementación

### Resumen de Fases:
- [ ] FASE 1: Setup Inicial
- [ ] FASE 2: Página Web de Marca
- [ ] FASE 3: Base de Datos
- [ ] FASE 4: Backend - Autenticación
- [ ] FASE 5: Backend - Productos
- [ ] FASE 6: Backend - Carrito
- [ ] FASE 7: Backend - Pedidos
- [ ] FASE 8: Backend - Pagos
- [ ] FASE 9: Frontend - Integración
- [ ] FASE 10: Frontend - Funcionalidades
- [ ] FASE 11: Documentación
- [ ] FASE 12: Testing y Finales

---

## 📝 NOTAS DE TRABAJO

> Esta sección se usará para anotar decisiones, problemas encontrados y soluciones durante el desarrollo.

### Decisiones Técnicas:
- [x] Framework frontend elegido: **Next.js 16 con App Router** ✅
- [x] Base de datos elegida: **PostgreSQL** ✅
- [ ] ORM elegido: **Prisma** (recomendado) o **TypeORM** - Por decidir en FASE 3
- [ ] Monorepo tool elegido: (Opcional - no usado actualmente)

### Modelo de Datos - Decisiones:
- [x] **Modelo Consolidado**: USUARIO, PRODUCTO, VARIANTE_PRODUCTO, CARRITO, ITEM_CARRITO, PEDIDO, DETALLE_PEDIDO, PAGO, ENVIO ✅
- [x] **Descartado**: Tablas separadas por tipo (PANTALON, CASACA, etc.) - Muy rígido ❌
- [x] **Descartado**: Carrito con FK a ID_FACTURA - Mezcla carrito con factura ❌
- [x] **Separación clara**: Carrito (temporal) vs Pedido (confirmado) ✅
- [x] **Pago se crea solo** cuando el pedido se confirma ✅

### Estructura y Etapa Actual:
- **Frontend**: ✅ COMPLETO en `apps/web/` (Next.js 16, React 19, TypeScript, Tailwind)
- **Backend**: ❌ NO EXISTE - Comenzar en FASE 3
- **Base de Datos**: ⚠️ PostgreSQL elegida, por configurar en FASE 3
- **Etapa**: 🔄 **FASE 2 completada**, **FASE 3 es la próxima**

### Módulos del Backend (definidos):
1. **auth** - Registro, login, recuperación de contraseña
2. **users** - Gestión de perfil
3. **products** - Catálogo y stock
4. **cart** - Carrito persistente (invitado + autenticado)
5. **orders** - Órdenes de pedido
6. **payments** - Facturación/pagos (simulado)
7. **shipping** - Envíos y tracking

### Problemas y Soluciones:
- (Se irán agregando conforme avancemos)

---

**🎯 RECORDATORIO**: Este es el único documento de planificación. Siempre trabajaremos con este archivo para trackear el progreso.

---

## 📍 RESUMEN: ESTRUCTURA Y ETAPA ACTUAL

### ✅ Estado Actual:
- **Frontend**: ✅ **COMPLETO** en `apps/web/` (Next.js 16, React 19, TypeScript, Tailwind)
  - Páginas implementadas: Home, Productos, Detalle, Carrito, Checkout, Pedidos
  - Componentes UI completos
  - Carrito funcional con localStorage (mock)
  - 3 productos reales con precios en soles (S/)
- **Backend**: ❌ **NO EXISTE** - Por comenzar en **FASE 3**
- **Base de Datos**: ⚠️ PostgreSQL elegida, por configurar

### 🔄 Próxima Etapa: **FASE 3 - Base de Datos y Modelos**

**Pasos inmediatos**:
1. Consolidar ER definitivo según modelo unificado (descartar tablas por tipo)
2. Decidir ORM: Prisma (recomendado) o TypeORM
3. Configurar PostgreSQL (local o servicio cloud)
4. Crear modelos en Prisma/TypeORM
5. Generar migraciones iniciales
6. Crear seed con datos de prueba

### 📦 Módulos del Backend (definidos según diagramas):
1. **auth** - `POST /api/auth/register`, `POST /api/auth/login`, etc.
2. **users** - `GET /api/users/:id`, `PUT /api/users/:id`
3. **products** - `GET /api/products`, `GET /api/products/:id`, etc.
4. **cart** - `GET /api/cart`, `POST /api/cart/items`, etc.
5. **orders** - `POST /api/orders`, `GET /api/orders`, etc.
6. **payments** - `POST /api/payments/checkout`, etc. (simulado)
7. **shipping** - `POST /api/shipping`, `PUT /api/shipping/:id/status`, etc.

### 🗄️ Modelo de Datos Consolidado:
- **USUARIO** (cliente/admin)
- **PRODUCTO**
- **VARIANTE_PRODUCTO** (talla, color, stock) - reemplaza tablas por tipo
- **CARRITO** (temporal, independiente)
- **ITEM_CARRITO**
- **PEDIDO** (orden confirmada)
- **DETALLE_PEDIDO** (con snapshots)
- **PAGO** (se crea solo al confirmar pedido)
- **ENVIO** (opcional pero recomendado)

**Descartado**: Tablas separadas por tipo (PANTALON, CASACA, etc.) y mezcla de carrito con factura.

---

