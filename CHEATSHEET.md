# ⚡ SYNKKO SOLAR - Cheat Sheet

## 🚀 Comandos Esenciales

```bash
# Instalación
npm install

# Desarrollo
npm run dev                    # → http://localhost:3000

# Producción
npm run build                  # Build optimizado
npm start                      # Servidor de producción

# Linting
npm run lint                   # Verificar código

# Deploy
vercel                         # Deploy a Vercel
vercel --prod                  # Deploy a producción
```

---

## 📂 Estructura Rápida

```
synkko-solar/
├── app/                      # 📄 Páginas (rutas automáticas)
│   ├── page.js              # → /
│   └── [nombre]/page.js     # → /nombre
├── components/              # 🧩 Componentes reutilizables
├── lib/                     # 📚 Lógica y datos
│   ├── data.js             # ⚙️ EDITAR AQUÍ (productos, negocio)
│   ├── schemas.js          # ✅ Validación
│   └── utils.js            # 🔧 Helpers
└── public/images/           # 🖼️ Imágenes estáticas
```

---

## 🎨 Patrones Comunes

### Agregar Nueva Página
```javascript
// app/servicios/page.js
export const metadata = {
  title: 'Servicios | SYNKKO SOLAR',
  description: 'Nuestros servicios',
};

export default function ServiciosPage() {
  return (
    <div>
      <h1>Servicios</h1>
      <p>Contenido aquí</p>
    </div>
  );
}
// Automáticamente disponible en /servicios
```

---

### Crear Componente
```javascript
// components/MiComponente.jsx
'use client'; // Solo si usa hooks o eventos

import { motion } from 'framer-motion';

export default function MiComponente({ titulo, children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-card rounded-2xl p-6"
    >
      <h2>{titulo}</h2>
      {children}
    </motion.div>
  );
}
```

---

### Usar el Componente
```javascript
// app/page.js
import MiComponente from '@/components/MiComponente';

export default function HomePage() {
  return (
    <MiComponente titulo="Hola">
      <p>Contenido</p>
    </MiComponente>
  );
}
```

---

## 📝 Editar Datos (lib/data.js)

### Agregar Producto Solar
```javascript
export const pvSystems = [
  {
    sku: "KIT-001",
    titulo: "Kit 5kW",
    precio: 120000,
    fotos: ["/images/kit-001.jpg"],
    panel: {
      marca: "Canadian Solar",
      modelo: "HiKu6",
      watt: 550,
      tecnologia: "Mono PERC"
    },
    inversor: {
      marca: "Growatt",
      modelo: "5000 TL-X",
      tipo: "On-Grid"
    },
    produccionKWhMes: 700,
    garantia: "25 años panel · 10 años inversor",
    incluye: ["Instalación", "Estructura", "Cableado"],
  }
];
```

---

### Agregar Calentador
```javascript
export const solarHeaters = [
  {
    sku: "EAZY-150",
    titulo: "EAZYHEAT 150L",
    tecnologia: "Heat Pipe | Alta Presión",
    ideal: "2-4 personas",
    tanque: "Acero 304, 150 L",
    diametroTubo: "58×1800 mm (x10)",
    presionTrabajo: "0.6 MPa",
    garantia: "5 años tanque",
    precio: 8500,
    fotos: ["/images/heater-150.jpg"],
  }
];
```

---

### Cambiar Info de Contacto
```javascript
export const business = {
  name: "SYNKKO SOLAR",
  phone: "614-123-4567",
  whatsapp: "5216141234567", // sin +
  email: "info@synkkosolar.com",
  address: "Chihuahua, MX",
  mapsUrl: "https://maps.google.com/?q=..."
};
```

---

## 🎨 Personalizar Estilos

### Cambiar Colores
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#3ad375',    // Verde principal
        brand2: '#27b0ff',   // Azul secundario
        bg: '#0b0e13',       // Fondo oscuro
        card: '#10151e',     // Tarjetas
        text: '#e8eef7',     // Texto claro
      }
    }
  }
}
```

---

### Usar Colores en Componentes
```jsx
<div className="bg-brand text-bg">
  Verde con texto oscuro
</div>

<div className="bg-card border border-line">
  Tarjeta con borde
</div>

<button className="bg-gradient-brand">
  Botón con gradiente
</button>
```

---

## 🎬 Animaciones Básicas

### Fade In
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Aparece gradualmente
</motion.div>
```

---

### Slide Up
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
>
  Se desliza hacia arriba
</motion.div>
```

---

### Hover Scale
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Botón interactivo
</motion.button>
```

---

### Scroll Reveal
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  Aparece al hacer scroll
</motion.div>
```

---

## 🔗 Links y Navegación

### Link Interno
```jsx
import Link from 'next/link';

<Link href="/contacto">
  Contáctanos
</Link>
```

---

### Link Externo
```jsx
<a 
  href="https://wa.me/5216141234567" 
  target="_blank"
  rel="noopener noreferrer"
>
  WhatsApp
</a>
```

---

### Link con Estado (Filtros)
```jsx
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/calentadores?tech=Heat+Pipe');
```

---

## 🖼️ Imágenes

### Imagen Optimizada
```jsx
import Image from 'next/image';

<Image
  src="/images/hero.jpg"
  alt="Descripción"
  width={1200}
  height={600}
  priority // Para hero images
/>
```

---

### Imagen de Fondo
```jsx
<div className="relative h-96">
  <Image
    src="/images/bg.jpg"
    alt="Fondo"
    fill
    className="object-cover"
  />
  <div className="relative z-10">
    Contenido encima
  </div>
</div>
```

---

## 📝 Formularios

### Formulario Simple
```jsx
'use client';
import { useForm } from 'react-hook-form';

export default function MiForm() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('nombre')} />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

---

### Formulario con Validación
```jsx
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  nombre: z.string().min(2, 'Muy corto'),
  email: z.string().email('Email inválido'),
});

export default function MiForm() {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(schema)
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('nombre')} />
      {errors.nombre && <p>{errors.nombre.message}</p>}
      
      <input {...register('email')} />
      {errors.email && <p>{errors.email.message}</p>}
    </form>
  );
}
```

---

## 🎯 Classes de Tailwind Más Usadas

```css
/* Layout */
flex items-center justify-between
grid grid-cols-1 md:grid-cols-3 gap-6
max-w-7xl mx-auto px-4 sm:px-6 lg:px-8

/* Spacing */
p-4 py-6 px-8 m-4 my-6 mx-auto
space-y-4 gap-6

/* Colors */
bg-card text-text border-line
bg-brand text-bg
bg-gradient-brand

/* Borders & Radius */
border border-line rounded-xl rounded-2xl

/* Typography */
text-sm text-lg text-3xl
font-bold font-black
text-muted text-text

/* Hover */
hover:bg-bg hover:scale-105
transition-colors duration-300

/* Responsive */
hidden md:block
w-full sm:w-auto
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

---

## 🐛 Troubleshooting Rápido

### Error: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

---

### Error: "Image not loading"
```javascript
// Verificar ruta correcta
/images/file.jpg ✅
./images/file.jpg ❌
images/file.jpg ❌
```

---

### Error: "Hydration failed"
```javascript
// Problema común: usar window o document en Server Component
// Solución: agregar 'use client' al inicio del archivo
'use client';

export default function MiComponente() {
  // Ahora puedes usar window, document, useState, etc.
}
```

---

### Build falla
```bash
# Verificar errores de TypeScript/ESLint
npm run lint

# Build local para depurar
npm run build
```

---

## 📱 Testing Responsive

```bash
# Mobile
http://localhost:3000 + Chrome DevTools (F12) + Toggle device

# Tamaños comunes:
# 375px - iPhone SE
# 768px - iPad
# 1920px - Desktop
```

---

## 🚀 Deploy Rápido

### Vercel (2 minutos)
```bash
npm i -g vercel
vercel login
vercel --prod
# ¡Listo! URL copiada
```

---

### Netlify (3 minutos)
```bash
npm run build
# Arrastra carpeta .next a netlify.com/drop
```

---

## 💾 Git Commands

```bash
# Inicializar repo
git init
git add .
git commit -m "Initial commit"

# Conectar con GitHub
git remote add origin https://github.com/tu-usuario/synkko-solar.git
git push -u origin main

# Updates
git add .
git commit -m "Update: descripción"
git push
```

---

## 🔍 Búsqueda Rápida en Código

```bash
# Buscar en todos los archivos
grep -r "ProductCard" .

# Buscar solo en archivos .jsx
grep -r "ProductCard" --include="*.jsx" .

# Buscar y mostrar números de línea
grep -rn "ProductCard" .
```

---

## 📊 Performance

### Lighthouse Local
```bash
npm run build
npm start
# Abrir Chrome DevTools → Lighthouse → Analizar
```

---

### Bundle Analyzer
```bash
# Agregar a package.json:
"analyze": "ANALYZE=true npm run build"

# Ejecutar:
npm run analyze
# Abre visualización interactiva
```

---

## 🎓 Recursos Externos

| Recurso | URL |
|---------|-----|
| Next.js Docs | nextjs.org/docs |
| Tailwind CSS | tailwindcss.com/docs |
| Framer Motion | framer.com/motion |
| React Hook Form | react-hook-form.com |
| Vercel Deploy | vercel.com |

---

## ⚡ Hot Tips

1. **Usa `'use client'`** solo cuando necesites hooks o eventos
2. **Path aliases:** `@/components` en vez de `../../components`
3. **Loading states:** Usa `<Suspense>` para mejor UX
4. **Metadata:** Siempre agrega `title` y `description`
5. **Images:** Usa `<Image>` de Next.js, no `<img>`
6. **Links:** Usa `<Link>` de Next.js, no `<a>` para rutas internas
7. **Animaciones:** Usa `whileInView` para scroll reveals
8. **Forms:** Valida con Zod para robustez

---

**Guarda este cheat sheet para referencia rápida! ⭐**

```bash
# Comando más importante:
npm run dev
# Todo lo demás lo aprenderás sobre la marcha 🚀
```
