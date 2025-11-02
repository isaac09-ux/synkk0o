# 🎬 Catálogo de Animaciones - SYNKKO SOLAR

Este documento detalla todas las animaciones implementadas con Framer Motion.

---

## 🌟 Animaciones Globales

### 1. Navigation Active State (Header)
**Ubicación:** `components/Header.jsx`

```jsx
<motion.div
  layoutId="activeNav"
  className="absolute inset-0 bg-card border border-line rounded-xl -z-10"
  transition={{ type: "spring", stiffness: 380, damping: 30 }}
/>
```

**Efecto:** El fondo del link activo se mueve suavemente entre pestañas.
**Tipo:** Layout animation con shared layout ID
**Duración:** ~300ms (spring)

---

### 2. Brand Dot Rotation
**Ubicación:** `components/Header.jsx`

```jsx
<motion.div 
  className="w-2.5 h-2.5 rounded-full bg-gradient-brand"
  whileHover={{ scale: 1.2, rotate: 180 }}
  transition={{ duration: 0.3 }}
/>
```

**Efecto:** El punto del logo escala y rota al hacer hover.
**Trigger:** Hover sobre el logo
**Duración:** 300ms

---

## 🏠 Home Page

### 3. Hero Fade In
**Ubicación:** `app/page.js`

```jsx
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
>
```

**Efecto:** La sección hero aparece gradualmente.
**Trigger:** Mount del componente
**Duración:** 600ms

---

### 4. Hero Text Slide Up
**Ubicación:** `app/page.js`

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3, duration: 0.6 }}
>
```

**Efecto:** El texto del hero se desliza hacia arriba con fade.
**Trigger:** Mount del componente
**Delay:** 300ms después del hero
**Duración:** 600ms

---

### 5. Card Stagger (Why SYNKKO / Comparison)
**Ubicación:** `app/page.js`

```jsx
<motion.div
  initial={{ opacity: 0, x: -20 }} // o x: 20 para la derecha
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: 0.4 }}
>
```

**Efecto:** Las tarjetas se deslizan desde los lados.
**Trigger:** Mount del componente
**Dirección:** Izquierda → derecha para tarjeta 1, derecha → izquierda para tarjeta 2

---

### 6. KPI Pills
**Ubicación:** `app/page.js`

```jsx
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.5 + idx * 0.1 }}
>
```

**Efecto:** Los pills aparecen secuencialmente con escala.
**Trigger:** Mount del componente
**Stagger:** 100ms entre cada pill

---

## 🛒 Product Cards

### 7. Card Entry on Scroll
**Ubicación:** `components/ProductCard.jsx`

```jsx
<motion.article
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.4 }}
>
```

**Efecto:** Las tarjetas de producto aparecen al hacer scroll.
**Trigger:** Entrada al viewport (con margen de 50px)
**Comportamiento:** Solo se anima una vez (`once: true`)
**Duración:** 400ms

---

### 8. Image Hover Scale
**Ubicación:** `components/ProductCard.jsx`

```jsx
<motion.div 
  className="relative aspect-video..."
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.3 }}
>
```

**Efecto:** La imagen crece ligeramente al hacer hover.
**Trigger:** Hover sobre la imagen
**Escala:** 2% mayor
**Duración:** 300ms

---

## 🔍 Heater Filter

### 9. Filter Panel Slide Down
**Ubicación:** `components/HeaterFilters.jsx`

```jsx
<motion.div
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
>
```

**Efecto:** El panel de filtros se desliza hacia abajo.
**Trigger:** Mount del componente
**Duración:** Instant (default ~200ms)

---

### 10. Clear Button Pop
**Ubicación:** `components/HeaterFilters.jsx`

```jsx
{hasActiveFilters && (
  <motion.button
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
  >
)}
```

**Efecto:** El botón "Limpiar" aparece con pop cuando hay filtros activos.
**Trigger:** Cuando `hasActiveFilters` es true
**Tipo:** AnimatePresence implícito

---

## 💰 Quote Calculator

### 11. Calculate Button Press
**Ubicación:** `components/QuoteCalculator.jsx`

```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
```

**Efecto:** El botón crece al hover y se comprime al hacer clic.
**Triggers:** Hover y click
**Escalas:** 1.02 (hover), 0.98 (tap)

---

### 12. Results Expand
**Ubicación:** `components/QuoteCalculator.jsx`

```jsx
<AnimatePresence mode="wait">
  {result && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
    >
```

**Efecto:** Los resultados se expanden verticalmente con fade.
**Trigger:** Cuando `result` cambia de null a valor
**Comportamiento:** Sale con animación inversa
**Duración:** ~300ms

---

## 📧 Contact Form

### 13. Form Entry
**Ubicación:** `components/ContactForm.jsx`

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>
```

**Efecto:** El formulario aparece con slide up.
**Trigger:** Mount del componente

---

### 14. Submit Button
**Ubicación:** `components/ContactForm.jsx`

```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  disabled={isSubmitting}
>
```

**Efecto:** Idéntico al botón del cotizador.
**Estados:** Normal, hover, tap, disabled

---

### 15. Success Message
**Ubicación:** `components/ContactForm.jsx`

```jsx
{submitted && (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
  >
)}
```

**Efecto:** Mensaje de éxito aparece con slide up.
**Trigger:** Cuando `submitted` es true
**Duración:** ~200ms

---

## ❓ FAQ Accordion

### 16. FAQ Item Entry (Staggered)
**Ubicación:** `components/FAQ.jsx`

```jsx
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
>
```

**Efecto:** Cada pregunta aparece secuencialmente.
**Trigger:** Mount del componente
**Stagger:** 50ms entre cada item

---

### 17. Chevron Rotation
**Ubicación:** `components/FAQ.jsx`

```jsx
<motion.div
  animate={{ rotate: isOpen ? 180 : 0 }}
  transition={{ duration: 0.2 }}
>
  <ChevronDown />
</motion.div>
```

**Efecto:** El ícono rota 180° al abrir/cerrar.
**Trigger:** Click en la pregunta
**Duración:** 200ms

---

### 18. Answer Expand/Collapse
**Ubicación:** `components/FAQ.jsx`

```jsx
<AnimatePresence initial={false}>
  {isOpen && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
```

**Efecto:** La respuesta se expande/contrae verticalmente.
**Trigger:** Click en la pregunta
**Tipo:** Height animation con fade
**Duración:** 300ms

---

## 🎨 Paleta de Velocidades

| Tipo de Animación | Duración | Uso |
|-------------------|----------|-----|
| **Micro** | 150-200ms | Hovers, chevrons |
| **Rápida** | 300ms | Slides, fades simples |
| **Media** | 400-600ms | Entry animations, scrolls |
| **Lenta** | 600-800ms | Hero, transiciones complejas |

---

## 🧪 Testing de Animaciones

### Reducir Motion (Accesibilidad)

Framer Motion respeta automáticamente `prefers-reduced-motion`. Los usuarios con sensibilidad al movimiento verán transiciones instantáneas.

```jsx
// Automático - no requiere configuración
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  // Si prefers-reduced-motion: reduce, la animación es instantánea
/>
```

---

## 🚀 Performance

### GPU Acceleration

Todas las transformaciones usan propiedades GPU-accelerated:
- `opacity`
- `transform` (scale, translate, rotate)
- `filter` (usado minimamente)

### Layout Thrashing Prevention

`layoutId` animations optimizan el DOM:
```jsx
<motion.div layoutId="activeNav" />
```

---

## 📊 Comparativa con Vanilla CSS

| Aspecto | CSS Puro | Framer Motion |
|---------|----------|---------------|
| **Código** | `@keyframes + transition` | JSX declarativo |
| **Condicional** | Clases dinámicas | Estado React |
| **Secuencial** | `animation-delay` manual | `transition.delay` |
| **Scroll** | Intersection Observer | `whileInView` |
| **Mantenibilidad** | ⭐⭐ | ⭐⭐⭐⭐⭐ |

---

**Total de animaciones únicas: 18**

¡Todas optimizadas para 60fps! 🎬
