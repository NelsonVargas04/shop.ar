# 🚀 ¡Bienvenido a tu E-commerce!

Tu proyecto **e-commerce moderno** está completamente configurado y listo para desarrollar.

## ⚡ Comenzar

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Iniciar servidor de desarrollo
npm run dev

# Luego abre: http://localhost:3000
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Rutas y páginas
│   ├── globals.css         # Estilos globales
│   ├── layout.tsx          # Layout raíz
│   └── page.tsx            # Home (página de inicio)
│
├── components/             # Componentes reutilizables
│   └── ui/                 # Componentes atómicos
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Badge.tsx
│
├── features/               # Lógica de negocio
│   ├── products/           # Módulo de productos
│   │   ├── hooks.ts        # Hooks personalizados
│   │   └── services.ts     # Servicios API
│   │
│   ├── cart/               # Módulo de carrito
│   │   ├── store.ts        # Zustand store
│   │   └── hooks.ts        # useCart() hook
│   │
│   └── checkout/           # Módulo de checkout
│       └── services.ts     # Servicios de órdenes
│
├── lib/                    # Configuración y utilidades
│   ├── types.ts            # Tipos TypeScript
│   ├── schemas.ts          # Validaciones Zod
│   └── utils.ts            # Funciones útiles
│
└── services/               # Adaptadores de API
    └── api-client.ts       # Cliente Axios
```

## 🎯 Próximos Pasos

### 1️⃣ Conectar Backend API
Edita `.env.local`:
```
NEXT_PUBLIC_API_URL=http://tu-api.com/api
```

### 2️⃣ Crear Páginas
- `src/app/products/page.tsx` - Catálogo
- `src/app/product/[id]/page.tsx` - Detalle
- `src/app/cart/page.tsx` - Carrito
- `src/app/checkout/page.tsx` - Checkout

### 3️⃣ Implementar Features
- [ ] Listar productos
- [ ] Filtrar por categoría
- [ ] Detalle del producto
- [ ] Agregar al carrito
- [ ] Formulario de checkout
- [ ] Integración MercadoPago

### 4️⃣ Autenticación
```bash
npm install next-auth bcryptjs
```

## 📚 Ejemplos de Uso

### Usar el Carrito (Zustand)
```typescript
'use client';
import { useCart } from '@/features/cart/hooks';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <button onClick={() => addItem(product, 1)}>
      Agregar al carrito
    </button>
  );
}
```

### Validar Datos (Zod)
```typescript
import { CheckoutFormSchema } from '@/lib/schemas';

const formData = { email: 'user@example.com', ... };
const validated = CheckoutFormSchema.parse(formData);
```

### Llamar API
```typescript
import { apiClient } from '@/services/api-client';
import { productService } from '@/features/products/services';

// Obtener productos
const products = await productService.getAll(1, 12);
```

## 🎨 Personalizar Tema

Edita `tailwind.config.ts` para cambiar colores:
```typescript
colors: {
  primary: '#...',
  secondary: '#...',
}
```

## 📦 Scripts Disponibles

```bash
npm run dev        # Desarrollo (http://localhost:3000)
npm run build      # Compilar producción
npm run start      # Iniciar servidor production
npm run lint       # Verificar linting
npm run type-check # Verificar tipos TypeScript
```

## 🔗 Recursos Útiles

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://zustand-demo.vercel.app)
- [Zod Validation](https://zod.dev)
- [Lucide Icons](https://lucide.dev)

## 💡 Tips

- Usa `'use client'` en componentes interactivos
- Los tipos están centralizados en `lib/types.ts`
- Las validaciones están en `lib/schemas.ts`
- El cliente API maneja tokens automáticamente
- Los hooks están en cada feature

## 🚀 Deploy

```bash
# Vercel (recomendado para Next.js)
npm install -g vercel
vercel
```

---

**¡Ahora estás listo para crear!** 🎉

Cualquier duda, consulta la documentación o abre un issue.
