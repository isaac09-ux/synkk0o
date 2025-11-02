# 🚀 Guía de Deployment - SYNKKO SOLAR

## Opciones de Hosting

### 1. Vercel (Recomendado) ⭐

**Ventajas:**
- Deploy automático desde Git
- Edge functions globales
- Optimización de imágenes automática
- SSL gratis
- Dominio custom incluido

**Pasos:**

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy a producción
vercel --prod
```

**O usa la interfaz web:**
1. Visita [vercel.com](https://vercel.com)
2. Importa tu repositorio de GitHub
3. Deploy automático con cada push

**Variables de entorno:**
```bash
# No necesarias por ahora, pero para futuro:
vercel env add NEXT_PUBLIC_WHATSAPP
vercel env add EMAIL_SERVICE_API_KEY
```

---

### 2. Netlify

**Pasos:**

1. Conecta tu repo en [netlify.com](https://netlify.com)
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. Deploy

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### 3. Docker (Self-hosted)

**Dockerfile:**
```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

**Build & Run:**
```bash
docker build -t synkko-solar .
docker run -p 3000:3000 synkko-solar
```

---

## 🌐 Configuración de Dominio Custom

### En Vercel:

1. Ve a Settings → Domains
2. Agrega `synkkosolar.com`
3. Actualiza DNS en tu proveedor:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

### En Netlify:

1. Ve a Domain settings
2. Agrega custom domain
3. Actualiza DNS:

```
Type: A
Name: @
Value: [IP de Netlify]

Type: CNAME
Name: www
Value: [tu-sitio].netlify.app
```

---

## 📊 Optimización Pre-Deploy

### 1. Comprimir Imágenes

```bash
# Instalar Sharp (automático con Next.js)
npm install sharp

# Las imágenes se optimizan automáticamente en build
```

### 2. Analizar Bundle

```bash
# Agregar al package.json:
"scripts": {
  "analyze": "ANALYZE=true npm run build"
}

# Ejecutar
npm run analyze
```

### 3. Lighthouse CI

```bash
npm install -g @lhci/cli

lhci autorun --collect.url=http://localhost:3000
```

---

## 🔒 Checklist de Seguridad

- [ ] Variables de entorno configuradas (nunca commits .env)
- [ ] Rate limiting en formularios (Vercel Edge Functions)
- [ ] CORS configurado correctamente
- [ ] CSP headers (Content Security Policy)
- [ ] SSL/HTTPS habilitado

---

## 📈 Monitoreo Post-Deploy

### Google Analytics 4

**app/layout.js:**
```jsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

---

### Vercel Analytics

```bash
npm install @vercel/analytics

# app/layout.js
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🐛 Troubleshooting

### Build falla por imágenes

**Error:** `Image optimization not available`

**Solución:**
```js
// next.config.js
module.exports = {
  images: {
    unoptimized: true, // Solo si el host no soporta optimización
  },
}
```

---

### Fonts no cargan

**Verificar:**
```jsx
// app/layout.js
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

// Debe aplicarse al <html>:
<html className={inter.className}>
```

---

### Rutas 404 en producción

**Next.js requiere trailing slashes o no:**
```js
// next.config.js
module.exports = {
  trailingSlash: false, // o true, consistente
}
```

---

## 🎯 Post-Deploy Checklist

- [ ] Todas las rutas funcionan (/, /fotovoltaico, /calentadores, etc.)
- [ ] Imágenes cargan correctamente
- [ ] Formularios envían datos
- [ ] Filtros de calentadores actualizan URL
- [ ] Animaciones se ven fluidas
- [ ] Responsive en móvil/tablet
- [ ] Lighthouse score > 90
- [ ] WhatsApp links funcionan
- [ ] SEO metadata correcto en cada página

---

## 📞 Soporte

Si algo falla:
1. Revisa logs en Vercel/Netlify dashboard
2. Verifica build local: `npm run build && npm start`
3. Consulta [Next.js Docs](https://nextjs.org/docs)

---

**¡Listo para producción! 🚀**

URL de ejemplo: `https://synkko-solar.vercel.app`
