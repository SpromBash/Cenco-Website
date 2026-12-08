// Contenido de la portada de Cenco. Las fotos y los enlaces de catálogos son reales (web anterior);
// lo marcado `example: true` NO está confirmado por la empresa y la web lo enseña como "dato de ejemplo".
import m01 from "../assets/muestras/muestra-01.webp";
import m02 from "../assets/muestras/muestra-02.webp";
import m03 from "../assets/muestras/muestra-03.webp";
import m04 from "../assets/muestras/muestra-04.webp";
import m05 from "../assets/muestras/muestra-05.webp";
import m06 from "../assets/muestras/muestra-06.webp";
import m07 from "../assets/muestras/muestra-07.webp";
import m08 from "../assets/muestras/muestra-08.webp";
import m09 from "../assets/muestras/muestra-09.webp";
import m12 from "../assets/muestras/muestra-12.webp";

/** Tipos de producto: los del formulario y los de los filtros. */
export const productTypes = ["Regalos promocionales", "Textil", "Papelería y agendas", "Caramelos y chocolates", "Tecnología", "Bolsas", "Otro / no lo sé todavía"] as const;
export type ProductType = (typeof productTypes)[number];

/** Trabajos reales hechos para clientes (fotos de la web original). */
export const works: { ref: string; name: string; alt: string; type: ProductType; img: ImageMetadata }[] = [
  { ref: "M-07", name: "Puzzle de la Reserva Marina", alt: "Puzzle de la Reserva Marina del Mar de Las Calmas con un pez rojo sobre fondo azul", type: "Regalos promocionales", img: m07 },
  { ref: "M-05", name: "Toalla prensada del lagarto", alt: "Toalla prensada en forma de pastilla con un lagarto verde", type: "Textil", img: m05 },
  { ref: "M-01", name: "Calendario con forma de lápiz", alt: "Calendario de sobremesa con forma de lápiz y logotipo impreso", type: "Papelería y agendas", img: m01 },
  { ref: "M-04", name: "Taza a todo color", alt: "Taza blanca con un diseño a todo color", type: "Regalos promocionales", img: m04 },
  { ref: "M-03", name: "Pegatina contenedor de reciclaje", alt: "Pegatina amarilla con forma de contenedor de reciclaje", type: "Otro / no lo sé todavía", img: m03 },
  { ref: "M-02", name: "Reloj de pulsera", alt: "Reloj de pulsera con esfera personalizada", type: "Regalos promocionales", img: m02 },
  { ref: "M-08", name: "Memoria USB con llavero", alt: "Memoria USB azul con anilla de llavero y logotipo", type: "Tecnología", img: m08 },
  { ref: "M-06", name: "Llavero con forma de bombilla", alt: "Llavero metálico con forma de bombilla grabado", type: "Regalos promocionales", img: m06 },
  { ref: "M-12", name: "Portanotas con base de cubo", alt: "Portanotas con pinza sobre un cubo transparente con agua azul", type: "Papelería y agendas", img: m12 },
  { ref: "M-09", name: "Funda para CD grabada", alt: "Funda para CD con cremallera y logotipo grabado en la tapa", type: "Otro / no lo sé todavía", img: m09 },
];

/** Los 4 datos que deciden la compra. TODOS DE EJEMPLO: no confirmados por Cenco. */
export const howWeWork = [
  { label: "Pedido mínimo", value: "Desde 50 unidades", note: "Según el artículo; para menos, pregúntanos.", example: true },
  { label: "Plazo habitual", value: "10–15 días laborables", note: "Desde que apruebas la prueba de tu logo.", example: true },
  { label: "Marcaje", value: "Serigrafía, tampografía, bordado y láser", note: "Te recomendamos la técnica según el material.", example: true },
  { label: "Entrega", value: "En La Laguna o envío a las islas", note: "Recogida en el local o envío a tu empresa.", example: true },
];

/** Catálogos de proveedores (enlaces reales). Título por contenido; el proveedor, secundario. */
export type CatalogGroup = "Regalos" | "Textil" | "Papelería" | "Más";
export const catalogs: { title: string; source: string; group: CatalogGroup; type: ProductType; href: string }[] = [
  { title: "Catálogo general 2025: miles de artículos", source: "generalcatalogue2025.eu", group: "Regalos", type: "Regalos promocionales", href: "https://generalcatalogue2025.eu/9232bf5c5f2307bafca344bd05b274fe/" },
  { title: "Regalo de empresa: catálogo anual", source: "Publitas", group: "Regalos", type: "Regalos promocionales", href: "https://view.publitas.com/md-es/gifts_spa_eur/page/1" },
  { title: "Artículos fabricados a tu medida", source: "Publitas", group: "Regalos", type: "Regalos promocionales", href: "https://view.publitas.com/md-es/24-1-yourchoice_es_vr/page/1" },
  { title: "Guía de ideas de regalo 2025", source: "Enjoy · Flipsnack", group: "Regalos", type: "Regalos promocionales", href: "https://www.flipsnack.com/9FA75F58B7A/inspiration-guide-2025-spanish-non-branded/full-view.html" },
  { title: "Regalos de diseño", source: "Hi!dea", group: "Regalos", type: "Regalos promocionales", href: "https://catalog.hideagifts.com/main/WZYX9WFk/" },
  { title: "Regalo promocional variado", source: "Ledibe", group: "Regalos", type: "Regalos promocionales", href: "https://catalog.on-catalogue.com/view/628448852/" },
  { title: "Camisetas, polos y sudaderas", source: "Roly", group: "Textil", type: "Textil", href: "https://www.roly.es/icatalog/urlCatRoly?lang=es" },
  { title: "Ropa deportiva fabricada a medida", source: "PDF", group: "Textil", type: "Textil", href: "https://www.articulospublicitarios.net/mailing/mailing/PDF/pmas_full_sport.pdf" },
  { title: "Agendas y calendarios", source: "Issuu", group: "Papelería", type: "Papelería y agendas", href: "https://e.issuu.com/embed.html?d=catalogo_professional_partners_2025_-_baja&hideIssuuLogo=true&u=aimfap" },
  { title: "Artículos fabricados en papel", source: "publicatalogue.com", group: "Papelería", type: "Papelería y agendas", href: "https://www.publicatalogue.com/2025/pren/#p=1" },
  { title: "Caramelos y chocolates con tu marca", source: "caramelos-publicitarios.com", group: "Más", type: "Caramelos y chocolates", href: "https://www.caramelos-publicitarios.com/index.php" },
  { title: "Memorias USB personalizadas", source: "PDF", group: "Más", type: "Tecnología", href: "https://www.articulospublicitarios.net/mailing/mailing/PDF/midocean_-_memorias_usb.pdf" },
  { title: "Bolsas personalizadas", source: "cataloghi.cloud", group: "Más", type: "Bolsas", href: "https://www.cataloghi.cloud/HANDLE2023_ES/index.html" },
];
export const catalogGroups: CatalogGroup[] = ["Regalos", "Textil", "Papelería", "Más"];
