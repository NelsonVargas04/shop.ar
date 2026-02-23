# 🎨 Componentes del E-commerce

Guía de componentes disponibles y cómo usarlos.

## Componentes UI (Atómicos)

### Button
Botón reutilizable con múltiples variantes usando CVA.

```typescript
import { Button } from '@/components/ui';

<Button variant="default" size="lg">
  Click me
</Button>
```

**Variantes**: `default`, `outline`, `ghost`, `destructive`  
**Tamaños**: `default`, `sm`, `lg`, `icon`

### Badge
Para etiquetas, descuentos y estados.

```typescript
import { Badge } from '@/components/ui';

<Badge variant="success">En Stock</Badge>
<Badge variant="danger">-20% OFF</Badge>
```

**Variantes**: `default`, `success`, `warning`, `danger`

### Input
Campo de entrada con soporte a validación.

```typescript
import { Input } from '@/components/ui';

<Input 
  label="Email" 
  error={errors.email}
  type="email"
/>
```

### CategoryBadge
Badge para categorías con ícono e interactividad.

```typescript
import { CategoryBadge } from '@/components/ui';
import { ShoppingBag } from 'lucide-react';

<CategoryBadge 
  icon={<ShoppingBag className="w-4 h-4" />}
  isActive={true}
  onClick={() => {}}
>
  Electrónica
</CategoryBadge>
```

### Card
Contenedor para productos y contenido.

```typescript
import { Card } from '@/components/ui';

<Card variant="default" clickable>
  Contenido
</Card>
```

**Variantes**: `default`, `elevated`, `flat`

### Container
Layout container responsivo.

```typescript
import { Container } from '@/components/ui';

<Container size="lg">
  Contenido ancho
</Container>
```

**Tamaños**: `sm`, `md`, `lg`, `xl`, `full`

---

## Componentes Principales

### Header
Navegación principal con logo, búsqueda y carrito.

```typescript
import { Header } from '@/components';

<Header />
```

**Características**:
- Logo con link a home
- Barra de búsqueda
- Contador de carrito con badge
- Sticky en scroll
- Responsive

### HeroSection
Sección principal con CTA.

```typescript
import { HeroSection } from '@/components';

<HeroSection />
```

**Incluye**:
- Headline principal
- Subheadline
- Botones CTA
- Background effect
- Stats

### Categories
Selector de categorías con filtrado.

```typescript
import { Categories } from '@/components';

<Categories onCategoryChange={(id) => console.log(id)} />
```

**Props**:
- `onCategoryChange`: callback cuando cambia categoría

### ProductCard
Tarjeta de producto con imagen, precio y acciones.

```typescript
import { ProductCard } from '@/components';
import { Product } from '@/lib/types';

const product: Product = { /* ... */ };

<ProductCard product={product} />
```

**Características**:
- Imagen con hover zoom
- Descuentos y badges
- Favoritos (corazón)
- Selector de cantidad
- Rating de estrellas
- Botón agregar al carrito

### ProductGrid
Grid responsive de productos.

```typescript
import { ProductGrid } from '@/components';

<ProductGrid 
  products={products}
  title="Nuevos Productos"
  loading={false}
/>
```

**Props**:
- `products`: Array de productos
- `title`: Título de la sección
- `loading`: Estado de carga

### FeaturesSection
Sección con características de la tienda.

```typescript
import { FeaturesSection } from '@/components';

<FeaturesSection />
```

**Incluye**:
- Envío rápido
- Seguridad
- Devoluciones
- Múltiples pagos
- Soporte 24/7
- Atención al cliente

### TestimonialsSection
Testimonios de clientes.

```typescript
import { TestimonialsSection } from '@/components';

<TestimonialsSection />
```

### Footer
Pie de página con enlaces y newsletter.

```typescript
import { Footer } from '@/components';

<Footer />
```

---

## Patrones de Uso

### Con CVA (Class Variance Authority)

Los componentes UI usan CVA para variantes:

```typescript
const buttonVariants = cva(
  'base-styles',
  {
    variants: {
      variant: {
        default: 'default-style',
        outline: 'outline-style',
      },
      size: {
        sm: 'small-size',
        lg: 'large-size',
      },
    },
  }
);
```

### Composición

```typescript
<Card variant="default">
  <div className="p-4">
    <h3 className="text-lg font-bold">Título</h3>
    <p className="text-gray-400">Descripción</p>
  </div>
</Card>
```

---

## Personalización

### Temas
Edita `tailwind.config.ts`:

```typescript
colors: {
  orange: {
    500: '#ff6b35',
    600: '#ff5a2e',
  },
}
```

### Componentes
Todos usan `clsx` y `CVA` para combinar clases:

```typescript
className={clsx(
  buttonVariants({ variant, size }),
  className // Prop personalizado
)}
```

---

## Ejemplos Completos

### Hero + Categorías + Grid

```typescript
'use client';

import { HeroSection, Categories, ProductGrid, Header, Footer } from '@/components';
import { Product } from '@/lib/types';
import { useState } from 'react';

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const products: Product[] = [...];

  return (
    <>
      <Header />
      <HeroSection />
      <Categories onCategoryChange={setSelectedCategory} />
      <ProductGrid products={products} title="Productos" />
      <Footer />
    </>
  );
}
```

---

## Checklist de Componentes

- [x] Button (CVA)
- [x] Badge
- [x] Input
- [x] CategoryBadge (CVA)
- [x] Card (CVA)
- [x] Container (CVA)
- [x] Header
- [x] HeroSection
- [x] Categories
- [x] ProductCard
- [x] ProductGrid
- [x] FeaturesSection
- [x] TestimonialsSection
- [x] Footer

---

**Próximos componentes sugeridos**:
- Cart drawer/modal
- Checkout form
- Product detail page
- Search results
- Filters sidebar
- Loading skeleton
- Toast/notifications
- Pagination
