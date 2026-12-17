// Datos de ejemplo para trabajar el frontend sin base de datos.
// Más adelante estas funciones leerán de Supabase; las páginas no tendrán
// que cambiar porque solo llaman a getVenue / getMenu.

import type { Category, Product, Venue } from "./types";

// Locales de ejemplo (nombres inventados).
const venues: Venue[] = [
  {
    id: "venue-el-patio",
    slug: "el-patio",
    name: "El Patio",
    type: "bar",
    kind: "Bar & Cocina",
    address: "Zona 4, Ciudad de Guatemala",
    isOpen: true,
  },
  {
    id: "venue-neon",
    slug: "neon-club",
    name: "Neón Club",
    type: "discoteca",
    kind: "Discoteca",
    address: "Zona Viva, Zona 10",
    isOpen: true,
  },
  {
    id: "venue-la-terraza",
    slug: "la-terraza",
    name: "La Terraza 10",
    type: "bar",
    kind: "Rooftop bar",
    address: "Zona 10, Ciudad de Guatemala",
    isOpen: true,
  },
  {
    id: "venue-la-esquina",
    slug: "cerveceria-la-esquina",
    name: "Cervecería La Esquina",
    type: "bar",
    kind: "Bar de cervezas",
    address: "Cayalá, Zona 16",
    isOpen: true,
  },
  {
    id: "venue-boveda",
    slug: "boveda",
    name: "Bóveda",
    type: "discoteca",
    kind: "Discoteca",
    address: "Centro Histórico, Zona 1",
    isOpen: false,
  },
  {
    id: "venue-luna",
    slug: "mezcaleria-luna",
    name: "Mezcalería Luna",
    type: "bar",
    kind: "Bar & Mezcal",
    address: "Antigua Guatemala",
    isOpen: true,
  },
  {
    id: "venue-pulso",
    slug: "pulso",
    name: "Pulso",
    type: "discoteca",
    kind: "Discoteca",
    address: "Zona 14, Ciudad de Guatemala",
    isOpen: false,
  },
];

const categories: Category[] = [
  { id: "cervezas", name: "Cervezas" },
  { id: "cocteles", name: "Cócteles" },
  { id: "shots", name: "Shots" },
  { id: "comida", name: "Comida" },
];

// Menú de ejemplo. Por ahora TODOS los locales comparten este mismo menú;
// con Supabase cada local tendrá el suyo (filtrado por venue_id).
const products: Omit<Product, "venueId">[] = [
  {
    id: "gallo-355",
    categoryId: "cervezas",
    name: "Gallo 355 ml",
    description: "Lager guatemalteca. Ligera y bien fría.",
    price: 2500,
    available: true,
    icon: "beer",
  },
  {
    id: "michelada",
    categoryId: "cervezas",
    name: "Michelada clásica",
    description: "Cerveza con limón, sal y un toque picante.",
    price: 3500,
    available: true,
    icon: "cocktail",
  },
  {
    id: "mojito-maracuya",
    categoryId: "cocteles",
    name: "Mojito de maracuyá",
    description: "Ron, maracuyá y hierbabuena fresca.",
    price: 5500,
    available: true,
    icon: "cocktail",
  },
  {
    id: "nachos",
    categoryId: "comida",
    name: "Nachos con chirmol y guacamol",
    description: "Totopos, chirmol fresco y guacamol de la casa.",
    price: 4500,
    available: true,
    icon: "food",
  },
  {
    id: "moza-355",
    categoryId: "cervezas",
    name: "Moza 355 ml",
    description: "Cerveza oscura, suave y con notas tostadas.",
    price: 2800,
    available: false,
    icon: "beer",
  },
  {
    id: "cuba-libre",
    categoryId: "cocteles",
    name: "Cuba libre",
    description: "Ron añejo, cola y limón.",
    price: 4000,
    available: true,
    icon: "cocktail",
  },
  {
    id: "shot-quetzalteca",
    categoryId: "shots",
    name: "Shot de Quetzalteca",
    description: "Clásico guatemalteco, servido bien frío.",
    price: 2000,
    available: true,
    icon: "shot",
  },
  {
    id: "shot-tequila",
    categoryId: "shots",
    name: "Shot de tequila",
    description: "Con limón y sal.",
    price: 3000,
    available: true,
    icon: "shot",
  },
  {
    id: "alitas",
    categoryId: "comida",
    name: "Alitas BBQ",
    description: "8 alitas con salsa BBQ y aderezo ranch.",
    price: 6500,
    available: true,
    icon: "food",
  },
];

export function getVenues(): Venue[] {
  return venues;
}

export function getVenueSlugs(): string[] {
  return venues.map((v) => v.slug);
}

export function getVenue(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

export function getMenu(venueId: string): {
  categories: Category[];
  products: Product[];
} {
  return {
    categories,
    products: products.map((p) => ({ ...p, venueId })),
  };
}
