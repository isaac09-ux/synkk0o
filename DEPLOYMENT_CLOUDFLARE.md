# 🌐 Deploy SYNKKO SOLAR en Cloudflare Pages

## 🎯 Dos Métodos Disponibles

### Método 1: **Deploy Directo** (Recomendado para empezar)
### Método 2: **Con Adaptador Cloudflare** (Para features avanzadas)

---

## 🚀 MÉTODO 1: Deploy Directo (El Más Fácil)

### ✅ Ventajas:
- Sin cambios en el código
- Setup en 5 minutos
- Funciona con el proyecto actual
- CDN global automático

### 📋 Pasos:

#### 1. Subir a GitHub (si no lo has hecho)

```bash
cd synkko-solar

# Inicializar Git
git init
git add .
git commit -m "Initial commit: SYNKKO SOLAR Next.js"

# Crear repo en GitHub: https://github.com/new
# Luego conectar:
git remote add origin https://github.com/TU-USUARIO/synkko-solar.git
git branch -M main
git push -u origin main
```

#### 2. Ir a Cloudflare Pages

```
1. Ve a: https://dash.cloudflare.com/
2. Click en "Workers & Pages" (sidebar izquierdo)
3. Click en "Create application"
4. Tab "Pages" → "Connect to Git"
```

#### 3. Autorizar GitHub

```
- Click en "Connect GitHub"
- Authorize Cloudflare Pages
- Select repository: synkko-solar
```

#### 4. Configuración de Build

```yaml
Project name: synkko-solar
Production branch: main

Build settings:
  Framework preset: Next.js
  Build command: npm run build
  Build output directory: .next
  Root directory: (dejar vacío)

Environment variables:
  NODE_VERSION = 18.17.0
  NPM_VERSION = latest (opcional)
```

**IMPORTANTE:** Asegúrate de agregar `NODE_VERSION = 18` o superior.

#### 5. Deploy

```
Click en "Save and Deploy"
⏱ Espera 2-4 minutos
✅ Tu sitio estará en: https://synkko-solar.pages.dev
```

#### 6. Dominio Custom (Opcional)

```
1. En Cloudflare Pages → tu proyecto
2. Tab "Custom domains"
3. Click "Set up a custom domain"
4. Ingresa: www.synkkosolar.com
5. Cloudflare configurará el DNS automáticamente
```

---

## ⚙️ MÉTODO 2: Con Adaptador Cloudflare (Avanzado)

### ✅ Usa este método si necesitas:
- Edge Runtime de Cloudflare
- Workers específicos
- KV Storage
- D1 Database
- R2 Storage

### 📦 Instalación del Adaptador

#### 1. Instalar dependencias

```bash
cd synkko-solar
npm install --save-dev @cloudflare/next-on-pages
```

#### 2. Actualizar package.json

Agrega estos scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "pages:build": "npx @cloudflare/next-on-pages",
    "preview": "npm run pages:build && wrangler pages dev",
    "deploy": "npm run pages:build && wrangler pages deploy"
  }
}
```

#### 3. Crear wrangler.toml

Crea este archivo en la raíz del proyecto:

```toml
name = "synkko-solar"
compatibility_date = "2024-01-01"
pages_build_output_dir = ".vercel/output/static"

[env.production]
name = "synkko-solar"
routes = [
  { pattern = "synkkosolar.com", custom_domain = true },
  { pattern = "www.synkkosolar.com", custom_domain = true }
]
```

#### 4. Actualizar next.config.js

Reemplaza el contenido de `next.config.js` con:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Optimizaciones para Cloudflare
  experimental: {
    runtime: 'nodejs',
  },
}

module.exports = nextConfig
```

#### 5. Build y Deploy Local

```bash
# Build para Cloudflare
npm run pages:build

# Preview local (requiere wrangler CLI)
npm install -g wrangler
npm run preview

# Deploy a producción
wrangler login
npm run deploy
```

#### 6. Deploy Automático con GitHub

Si usas GitHub, Cloudflare detectará `wrangler.toml` automáticamente:

```yaml
# En Cloudflare Pages:
Build command: npm run pages:build
Build output directory: .vercel/output/static
```

---

## 🔧 Configuración Avanzada

### Variables de Entorno

En Cloudflare Pages dashboard:

```
Settings → Environment variables

Production:
  NODE_VERSION = 18
  NEXT_PUBLIC_SITE_URL = https://synkkosolar.com
  
Preview:
  NODE_VERSION = 18
  NEXT_PUBLIC_SITE_URL = https://preview.synkkosolar.pages.dev
```

### Headers de Seguridad

Crea `public/_headers`:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

### Redirects

Crea `public/_redirects`:

```
# Redirigir www a no-www
https://www.synkkosolar.com/* https://synkkosolar.com/:splat 301!

# Forzar HTTPS
http://synkkosolar.com/* https://synkkosolar.com/:splat 301!
```

---

## 🆚 Comparativa: Cloudflare vs Vercel

| Feature | Cloudflare Pages | Vercel |
|---------|-----------------|--------|
| **Precio Free Tier** | Ilimitado | 100 GB bandwidth |
| **CDN Global** | ✅ 275+ ubicaciones | ✅ 90+ ubicaciones |
| **Build Time** | 20 min/mes gratis | Ilimitado |
| **Dominios Custom** | Ilimitados | 1 por proyecto |
| **Image Optimization** | Manual | Automático ✅ |
| **Edge Functions** | Workers (paid) | Gratis |
| **Analytics** | Web Analytics ✅ | Analytics (paid) |
| **DDoS Protection** | ✅ Incluido | ✅ Incluido |

**Recomendación:** 
- **Cloudflare** → Mejor para tráfico alto y presupuesto limitado
- **Vercel** → Mejor para desarrollo rápido y optimización automática

---

## 🐛 Troubleshooting Cloudflare

### Error: "Build failed"

**Causa:** Node version incorrecta

**Solución:**
```
Cloudflare Pages → Settings → Environment variables
Agregar: NODE_VERSION = 18
```

---

### Error: "Module not found"

**Causa:** Dependencias no instaladas

**Solución:**
```bash
# Asegúrate que package-lock.json esté en el repo
git add package-lock.json
git commit -m "Add package-lock"
git push
```

---

### Imágenes no optimizadas

**Causa:** Cloudflare no tiene Image Optimization nativo

**Solución 1 - Usar Cloudflare Images (Paid):**
```javascript
// next.config.js
module.exports = {
  images: {
    loader: 'cloudflare',
    path: 'https://imagedelivery.net/YOUR_ACCOUNT_HASH/',
  },
}
```

**Solución 2 - Desactivar optimización:**
```javascript
// next.config.js
module.exports = {
  images: {
    unoptimized: true,
  },
}
```

**Solución 3 - Usar Cloudinary (Recomendado):**
```bash
npm install next-cloudinary

# Sube imágenes a Cloudinary
# Usa componente de next-cloudinary
```

---

### Rutas dinámicas no funcionan

**Causa:** Static export no soporta dynamic routes

**Solución:** Usa el adaptador `@cloudflare/next-on-pages` (Método 2)

---

## 📊 Monitoreo en Cloudflare

### 1. Web Analytics (Gratis)

```
Cloudflare Dashboard → Analytics → Web Analytics
→ Add site: synkkosolar.com
→ Copia el script
```

Agregar a `app/layout.js`:

```javascript
export default function RootLayout({ children }) {
  return (
    <html lang="es-MX">
      <head>
        <script 
          defer 
          src='https://static.cloudflareinsights.com/beacon.min.js' 
          data-cf-beacon='{"token": "TU_TOKEN"}'
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 2. Real User Monitoring

```
Cloudflare Dashboard → Speed → Optimization
→ Enable "Real User Monitoring"
```

---

## 🚀 Optimizaciones Específicas para Cloudflare

### 1. Activar Cache

```
Cloudflare Dashboard → Caching → Configuration
→ Caching Level: Standard
→ Browser Cache TTL: 4 hours
```

### 2. Auto Minify

```
Cloudflare Dashboard → Speed → Optimization
☑ JavaScript
☑ CSS
☑ HTML
```

### 3. Brotli Compression

```
Cloudflare Dashboard → Speed → Optimization
☑ Brotli (mejor que Gzip)
```

### 4. Early Hints

```
Cloudflare Dashboard → Speed → Optimization
☑ Enable Early Hints
```

---

## 📋 Checklist de Deploy

```
Pre-Deploy:
  [ ] Código en GitHub/GitLab
  [ ] package.json con scripts correctos
  [ ] NODE_VERSION >= 18

Cloudflare Setup:
  [ ] Proyecto conectado a Git
  [ ] Build command: npm run build
  [ ] Output directory: .next
  [ ] NODE_VERSION variable configurada

Post-Deploy:
  [ ] Build exitoso (verde)
  [ ] Sitio accesible en *.pages.dev
  [ ] Todas las rutas funcionan
  [ ] Imágenes cargan correctamente
  [ ] Formularios funcionan

Optimización:
  [ ] Dominio custom configurado
  [ ] SSL activo (automático)
  [ ] Analytics configurado
  [ ] Cache habilitado
  [ ] Auto Minify activado
```

---

## 💡 Tips Pro para Cloudflare

### 1. Preview Deployments

Cada push a una rama crea un preview:
```
main branch → https://synkko-solar.pages.dev
dev branch  → https://dev.synkko-solar.pages.dev
```

### 2. Rollback Instantáneo

```
Cloudflare Pages → Deployments
→ Click en deployment anterior
→ "Rollback to this deployment"
```

### 3. Webhooks para Rebuild

```
Settings → Builds & deployments → Deploy hooks
→ Create deploy hook
→ Úsalo en servicios externos para trigger builds
```

---

## 🎯 Recomendación Final

**Para SYNKKO SOLAR, usa MÉTODO 1 (Deploy Directo)**

✅ **Por qué:**
- Tu sitio es mayormente estático
- No necesitas Edge Functions complejas
- Setup más rápido
- Menos mantenimiento

**Usa MÉTODO 2 solo si necesitas:**
- Integración con Cloudflare Workers
- KV Storage para datos
- Edge rendering específico

---

## 🆘 Ayuda Rápida

### Comandos Útiles

```bash
# Ver logs de build
cloudflare pages deployment tail

# Limpiar cache
cloudflare cache purge --all

# Ver analytics
cloudflare pages deployment list
```

### Recursos

- **Docs Cloudflare Pages:** https://developers.cloudflare.com/pages/
- **Next.js on Cloudflare:** https://developers.cloudflare.com/pages/framework-guides/nextjs/
- **Community:** https://community.cloudflare.com/

---

## 🎊 ¡Listo para Deploy!

**Pasos resumidos:**

```bash
1. git push (tu código a GitHub)
2. Cloudflare Pages → Connect to Git
3. Select repo → Configure build
4. Deploy
5. ¡Sitio en línea! 🚀
```

**URL final:** `https://synkko-solar.pages.dev`

---

**¿Dudas? Revisa la sección de Troubleshooting arriba.** 👆
