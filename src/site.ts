// Datos de Cenco (propuesta de rediseño no desplegada). Lo no confirmado va marcado EJEMPLO.
import type { SiteConfig } from "./lib/types";

export const site: SiteConfig = {
  fictitious: true, // propuesta personal: muestra el aviso en el pie
  lang: "es",
  url: "https://sprombash.github.io",
  base: "/Cenco-Website/", // publicada en GitHub Pages del repo SPROMbash/Cenco-Website
  name: "Cenco",
  tagline: "Artículos publicitarios con tu logo, en Tenerife",
  description: "Cenco personaliza bolsas, textil, tazas, llaveros y agendas con tu logo en La Laguna (Tenerife). Mira trabajos reales y pide presupuesto por WhatsApp.",
  schemaType: "LocalBusiness",
  themeToggle: false,
  defaultTheme: "light",
  legal: { holder: "[POR COMPLETAR: titular de Cenco]", nif: "[POR COMPLETAR: NIF/CIF]" },
  address: { street: "Camino las Gavias, C/ Pedro González, 14", postalCode: "38206", locality: "San Cristóbal de La Laguna", region: "Santa Cruz de Tenerife", country: "ES" },
  geo: { lat: 28.4956634, lng: -16.3307734 }, // OpenStreetMap: C/ Pedro González 14, Las Gavias
  phone: "922 266 122",
  phone2: "922 315 926",
  whatsapp: "34639687333",
  whatsappText: "Hola, me gustaría pedir presupuesto de artículos personalizados.",
  email: "presupuestos@cenco.example", // EJEMPLO: no hay email confirmado (dominio .example, no envía a nadie)
  hours: [{ days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "08:00", closes: "17:00" }],
  social: [],
  thirdParty: { analytics: "none", map: "osm-click" },
  nav: [
    { label: "Trabajos", href: "/#trabajos" },
    { label: "Cómo trabajamos", href: "/#como-trabajamos" },
    { label: "Catálogos", href: "/#catalogos" },
    { label: "Contacto", href: "/#contacto" },
  ],
  cta: { label: "Pide presupuesto", href: "/#presupuesto" },
};
