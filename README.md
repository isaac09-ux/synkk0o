# SYNKKO SOLAR - Sitio Web Next.js 14

## 🚀 Stack Tecnológico

- **Framework:** Next.js 14+ (App Router)
- **UI Library:** React 18
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Form Management:** React Hook Form + Zod
- **Icons:** Lucide React

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar producción
npm start
```

## 🏗️ Estructura del Proyecto

```
synkko-solar/
├── app/                      # App Router de Next.js
│   ├── layout.js            # Layout principal
│   ├── page.js              # Página de inicio
│   ├── globals.css          # Estilos globales
│   ├── fotovoltaico/        
│   │   └── page.js          # Catálogo de paneles
│   ├── calentadores/        
│   │   └── page.js          # Catálogo de calentadores (con filtros)
│   ├── cotizador/           
│   │   └── page.js          # Calculadora de ahorro
│   └── contacto/            
│       └── page.js          # Formulario de contacto
├── components/              # Componentes React reutilizables
│   ├── Header.jsx           # Navegación con link activo
│   ├── Footer.jsx           # Footer del sitio
│   ├── ProductCard.jsx      # Tarjeta de producto
│   ├── HeaterFilters.jsx     # Filtros con useSearchParams
│   ├── QuoteCalculator.jsx  # Cotizador con validación
│   ├── ContactForm.jsx      # Formulario con react-hook-form
│   └── FAQ.jsx              # Acordeón de preguntas
├── lib/                     # Utilidades y configuración
│   ├── data.js              # Base de datos en memoria
│   ├── utils.js             # Funciones auxiliares
│   └── schemas.js           # Esquemas de validación Zod
└── public/                  # Archivos estáticos
    └── images/              # Coloca aquí tus imágenes
```

## 🎨 Características Principales

### 1. **Enrutamiento con App Router**
- SEO-friendly con Server Components
- Metadata dinámica por página
- Carga optimizada de contenido

### 2. **Filtros Inteligentes (Calentadores)**
- Basados en URL Search Params
- URLs compartibles: `/calentadores?tech=Heat+Pipe&capacity=150`
- Navegación del navegador funcional
- Sin estado global

### 3. **Validación Robusta**
- React Hook Form para gestión de formularios
- Zod para schemas de validación tipados
- Mensajes de error en tiempo real

### 4. **Animaciones Premium**
- Framer Motion para micro-interacciones
- Animaciones on-scroll con `whileInView`
- Transiciones suaves entre estados
- Efectos hover profesionales

### 5. **Optimización de Imágenes**
- Next.js Image con lazy loading
- Placeholders SVG generados dinámicamente
- Soporte para múltiples formatos

## 📝 Cómo Editar el Contenido

### Agregar Productos

Edita `lib/data.js`:

```javascript
export const pvSystems = [
  {
    sku: "TU-SKU",
    titulo: "Tu producto",
    precio: 50000,
    fotos: ["/images/tu-imagen.jpg"],
    // ... otros campos
  }
];
```

### Cambiar Información de Contacto

En `lib/data.js`:

```javascript
export const business = {
  phone: "614-123-4567",
  whatsapp: "5216141234567", // sin +
  email: "info@synkkosolar.com",
  // ...
};
```

### Agregar Preguntas Frecuentes

En `lib/data.js` > `faq`:

```javascript
export const faq = {
  fv: [
    { q: "¿Tu pregunta?", a: "Tu respuesta" }
  ]
};
```

## 🎯 Mejoras Implementadas vs Versión Original

| Aspecto | Vanilla JS | Next.js 14 |
|---------|-----------|-----------|
| **Enrutamiento** | `location.hash` | App Router (SEO-friendly) |
| **Estado Global** | `window._heaterState` | URL Search Params |
| **Renderizado** | `innerHTML` (XSS risk) | JSX seguro |
| **Formularios** | Validación manual | React Hook Form + Zod |
| **Animaciones** | CSS manual | Framer Motion declarativo |
| **Imágenes** | `<img>` estándar | Next.js Image optimizado |
| **SEO** | Limitado | Metadata por página |
| **Performance** | Sin optimización | Code splitting automático |

## 🔒 Seguridad

- ✅ Eliminado `innerHTML` (prevención XSS)
- ✅ Validación con Zod (schemas tipados)
- ✅ Sanitización de inputs
- ✅ CSP-friendly (sin eval)

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Otros Hosts

```bash
npm run build
# Subir carpeta .next/ y archivos de configuración
```

## 📸 Imágenes

Coloca tus imágenes en `public/images/`:

```
public/
  images/
    hero.jpg
    heater-hp-150-1.jpg
    heater-hp-150-2.jpg
    ...
```

Actualiza las rutas en `lib/data.js`.

## 🤝 Contribuir

Este proyecto es la base profesional de tu negocio. Para mejoras:

1. Edita componentes en `components/`
2. Actualiza datos en `lib/data.js`
3. Añade páginas en `app/[nombre]/page.js`

## 📄 Licencia

Propiedad de SYNKKO SOLAR MX © 2025
