# Cenco · artículos publicitarios con tu logo (Tenerife)

Propuesta de rediseño de la web de Cenco, taller de artículos publicitarios en La Laguna.
Demo: https://sprombash.github.io/Cenco-Website/

- Hecha con **Astro + Tailwind** (estática, sin servidor).
- Producto real primero: trabajos hechos con referencia, catálogos con puente al presupuesto.
- Presupuesto que se envía por WhatsApp o correo con el mensaje ya escrito (sin guardar datos).
- Accesible (WCAG 2.2 AA, áreas táctiles de 44 px) y responsive de 320 a 1440 px.

Los datos no confirmados por la empresa (email, pedido mínimo, plazos, técnicas, titular) aparecen marcados como **ejemplo**.

```bash
npm ci && npm run dev     # desarrollo
npm run build             # genera dist/
```

Se publica sola en GitHub Pages con cada push a `master` (`.github/workflows/pages.yml`).
