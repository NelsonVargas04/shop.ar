# E-Commerce Moderno

Tienda online moderna creada con **Next.js 15**, **TypeScript**, **Tailwind CSS** y arquitectura modular escalable.

## 🚀 Tecnologías

| Tecnología | Versión | Rol |
|---|---|---|
| **Next.js** | 15+ | Framework React con SSR/SEO |
| **React** | 19+ | Librería de UI |
| **TypeScript** | 5.4+ | Seguridad de tipos |
| **Tailwind CSS** | 4.2+ | Estilos CSS Utility-first |
| **Zustand** | 5.0+ | Gestión de estado global |
| **Zod** | 4.3+ | Validación de datos |
| **Axios** | 1.7+ | Cliente HTTP |
| **Lucide React** | 0.46+ | Iconos minimalistas |

## 📁 Estructura del Proyecto

```
src/
├── app/                      # Rutas Next.js App Router
│   ├── layout.tsx           # Layout raíz
│   ├── page.tsx             # Página de inicio
│   └── globals.css          # Estilos globales
│
├── components/              # Componentes reutilizables
│   └── ui/                  # Componentes atomicos
│       ├── Button.tsx       # Botón con variantes
│       ├── Input.tsx        # Input con validación
│       └── Badge.tsx        # Badge para etiquetas
│
├── features/                # Módulos de lógica de negocio
│   ├── products/            # Catálogo de productos
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   │
│   ├── cart/                # Carrito de compras
│   │   ├── components/
│   │   ├── store.ts         # Zustand store
│   │   └── hooks/
│   │
│   └── checkout/            # Proceso de compra
│       ├── components/
│       ├── hooks/
│       └── services/
│
├── lib/                     # Utilidades y configuración
│   ├── types.ts             # TypeScript types
│   ├── schemas.ts           # Zod schemas
│   └── utils.ts             # Funciones utilitarias
│
└── services/                # Adaptadores de API
    └── api-client.ts        # Cliente Axios configurado

```

## 🛠️ Configuración

### Instalación

```bash
# Instalar dependencias
npm install

# Crear archivo .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Comandos

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Start
npm run start

# Linting
npm run lint

# Type check
npm run type-check
```

## ✨ Características

### ✅ Implementadas

- [x] Estructura modular escalable
- [x] Configuración TypeScript
- [x] Tailwind CSS con tema oscuro
- [x] Zustand para estado global del carrito
- [x] Validación con Zod
- [x] Cliente API Axios configurado
- [x] Componentes UI base
- [x] Layout responsive

### 📋 Por Implementar

- [ ] Página de catálogo de productos
- [ ] Filtros y búsqueda
- [ ] Página de detalle del producto
- [ ] Carrito de compras UI
- [ ] Checkout con MercadoPago
- [ ] Autenticación de usuario
- [ ] Historial de órdenes
- [ ] Reviews y ratings
- [ ] Sistema de favoritos
- [ ] Admin dashboard

## 🎨 Tema de Colores

```
Background: #0a0a0a (dark-900)
Text: #ffffff
Primary: #3b82f6 (blue-600)
Secondary: #06b6d4 (cyan-400)
```

## 📦 Store de Zustand

### Cart Store

```typescript
import { useCartStore } from '@/features/cart/store';

// Usar en componentes
const { cart, addItem, removeItem } = useCartStore();
```

## 🔐 Validación con Zod

```typescript
import { ProductSchema, CheckoutFormSchema } from '@/lib/schemas';

// Validar datos
const product = ProductSchema.parse(data);
```

## 🌐 Cliente API

```typescript
import { apiClient } from '@/services/api-client';

// GET
const { data } = await apiClient.get('/products');

// POST
const { data } = await apiClient.post('/orders', orderData);
```

## 📱 Responsive Design

Tailwind CSS proporciona clases responsive:

```typescript
// Mobile first
className="px-4 md:px-6 lg:px-8"
```

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Conectar repositorio GitHub
# Deploy automático en cada push
```

### Docker

```bash
docker build -t ecommerce .
docker run -p 3000:3000 ecommerce
```

## 📚 Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Zustand](https://zustand-demo.vercel.app)
- [Zod](https://zod.dev)

## 📝 Notas

- El proyecto usa **"use client"** para componentes interactivos
- Los tipos están centralizados en `lib/types.ts`
- Las validaciones están en `lib/schemas.ts`
- Las utilidades están en `lib/utils.ts`

## 📄 Licencia

MIT

---

**Creado**: Febrero 2026  
**Estado**: En desarrollo 🚧
