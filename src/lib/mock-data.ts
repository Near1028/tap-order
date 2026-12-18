// Datos de ejemplo para trabajar el frontend sin base de datos.
// Todo lo inventado (locales, productos, precios, tiempos) vive en este archivo.
// Más adelante estas funciones leerán de Supabase; las páginas no tendrán
// que cambiar porque solo llaman a getVenue / getVenues / getMenu.

import type { Category, Product, Venue } from "./types";

// Locales de ejemplo (nombres inventados).
const venues: Venue[] = [
  {
    id: "venue-el-patio",
    slug: "el-patio",
    name: "El Patio",
    type: "bar",
    kind: "Bar & Cocina",
    zone: "Zona 4",
    address: "Zona 4, Ciudad de Guatemala",
    isOpen: true,
    closesAt: "01:00",
    pickupPoint: "barra 1",
    waitMinutes: 8,
    distanceMeters: 350,
  },
  {
    id: "venue-neon",
    slug: "neon-club",
    name: "Neón Club",
    type: "discoteca",
    kind: "Discoteca",
    zone: "Zona 10",
    address: "Zona Viva, Zona 10",
    isOpen: true,
    closesAt: "03:00",
    pickupPoint: "barra principal",
    waitMinutes: 12,
    distanceMeters: 1400,
  },
  {
    id: "venue-la-terraza",
    slug: "la-terraza",
    name: "La Terraza 10",
    type: "bar",
    kind: "Rooftop bar",
    zone: "Zona 10",
    address: "Zona 10, Ciudad de Guatemala",
    isOpen: true,
    closesAt: "00:00",
    pickupPoint: "barra 1",
    waitMinutes: 6,
    distanceMeters: 1200,
  },
  {
    id: "venue-la-esquina",
    slug: "cerveceria-la-esquina",
    name: "Cervecería La Esquina",
    type: "bar",
    kind: "Bar de cervezas",
    zone: "Cayalá, Zona 16",
    address: "Cayalá, Zona 16",
    isOpen: true,
    closesAt: "23:30",
    pickupPoint: "barra 1",
    waitMinutes: 5,
    distanceMeters: 4800,
  },
  {
    id: "venue-boveda",
    slug: "boveda",
    name: "Bóveda",
    type: "discoteca",
    kind: "Discoteca",
    zone: "Zona 1",
    address: "Centro Histórico, Zona 1",
    isOpen: false,
    closesAt: "03:00",
    pickupPoint: "barra 2",
    waitMinutes: 10,
    distanceMeters: 3100,
  },
  {
    id: "venue-luna",
    slug: "mezcaleria-luna",
    name: "Mezcalería Luna",
    type: "bar",
    kind: "Bar & Mezcal",
    zone: "Antigua Guatemala",
    address: "Antigua Guatemala",
    isOpen: true,
    closesAt: "01:00",
    pickupPoint: "barra 1",
    waitMinutes: 7,
    distanceMeters: 38000,
  },
  {
    id: "venue-pulso",
    slug: "pulso",
    name: "Pulso",
    type: "discoteca",
    kind: "Discoteca",
    zone: "Zona 14",
    address: "Zona 14, Ciudad de Guatemala",
    isOpen: false,
    closesAt: "03:00",
    pickupPoint: "barra 1",
    waitMinutes: 10,
    distanceMeters: 5600,
  },
];

const categories: Category[] = [
  { id: "cocteles", name: "Cócteles" },
  { id: "cervezas", name: "Cervezas" },
  { id: "shots", name: "Shots" },
  { id: "comida", name: "Comida" },
  { id: "sin-alcohol", name: "Sin alcohol" },
];

// Menú de ejemplo. Por ahora TODOS los locales comparten este mismo menú;
// con Supabase cada local tendrá el suyo (filtrado por venue_id).
const products: Omit<Product, "venueId">[] = [
  {
    id: "mojito-maracuya",
    categoryId: "cocteles",
    name: "Mojito de maracuyá",
    description: "Ron, maracuyá y hierbabuena fresca.",
    price: 5500,
    available: true,
    alcohol: true,
    icon: "cocktail",
  },
  {
    id: "gin-tonic",
    categoryId: "cocteles",
    name: "Gin tonic",
    description: "Ginebra, agua tónica y limón, con mucho hielo.",
    price: 5000,
    available: true,
    alcohol: true,
    icon: "cocktail",
    modifiers: [
      {
        id: "ginebra",
        name: "Ginebra",
        selection: "single",
        options: [
          { id: "ginebra-casa", name: "De la casa", price: 0 },
          { id: "ginebra-premium", name: "Premium", price: 1500 },
        ],
      },
      {
        id: "gin-extras",
        name: "Extras",
        selection: "multiple",
        options: [
          { id: "romero", name: "Romero", price: 300 },
          { id: "pepino", name: "Pepino", price: 500 },
        ],
      },
    ],
  },
  {
    id: "cuba-libre",
    categoryId: "cocteles",
    name: "Cuba libre",
    description: "Ron, cola y limón.",
    price: 4000,
    available: true,
    alcohol: true,
    icon: "cocktail",
    modifiers: [
      {
        id: "ron",
        name: "Ron",
        selection: "single",
        options: [
          { id: "ron-nacional", name: "Nacional", price: 0 },
          { id: "ron-12", name: "Añejo 12 años", price: 1500 },
        ],
      },
    ],
  },
  {
    id: "gallo-355",
    categoryId: "cervezas",
    name: "Gallo 355 ml",
    description: "Lager guatemalteca. Ligera y bien fría.",
    price: 2500,
    available: true,
    alcohol: true,
    icon: "beer",
  },
  {
    id: "michelada",
    categoryId: "cervezas",
    name: "Michelada clásica",
    description: "Cerveza con limón, sal y un toque picante.",
    price: 3500,
    available: true,
    alcohol: true,
    icon: "beer",
  },
  {
    id: "moza-355",
    categoryId: "cervezas",
    name: "Moza 355 ml",
    description: "Cerveza oscura, suave y con notas tostadas.",
    price: 2800,
    available: false,
    alcohol: true,
    icon: "beer",
  },
  {
    id: "shot-quetzalteca",
    categoryId: "shots",
    name: "Shot de Quetzalteca",
    description: "Clásico guatemalteco, servido bien frío.",
    price: 2000,
    available: true,
    alcohol: true,
    icon: "shot",
  },
  {
    id: "shot-tequila",
    categoryId: "shots",
    name: "Shot de tequila",
    description: "Con limón y sal.",
    price: 3000,
    available: true,
    alcohol: true,
    icon: "shot",
  },
  {
    id: "nachos",
    categoryId: "comida",
    name: "Nachos con chirmol y guacamol",
    description: "Totopos, chirmol fresco y guacamol de la casa.",
    price: 4500,
    available: true,
    alcohol: false,
    icon: "food",
    modifiers: [
      {
        id: "nachos-extras",
        name: "Extras",
        selection: "multiple",
        options: [
          { id: "guacamol-extra", name: "Guacamol extra", price: 1000 },
          { id: "jalapenos", name: "Jalapeños", price: 500 },
        ],
      },
    ],
  },
  {
    id: "alitas",
    categoryId: "comida",
    name: "Alitas BBQ",
    description: "8 piezas con aderezo ranch.",
    price: 6500,
    available: true,
    alcohol: false,
    icon: "food",
    modifiers: [
      {
        id: "salsa",
        name: "Salsa",
        selection: "single",
        options: [
          { id: "salsa-bbq", name: "BBQ", price: 0 },
          { id: "salsa-bufalo", name: "Búfalo", price: 0 },
          { id: "salsa-mango", name: "Mango habanero", price: 0 },
        ],
      },
    ],
  },
  {
    id: "agua-pura",
    categoryId: "sin-alcohol",
    name: "Agua pura",
    description: "Botella de 600 ml.",
    price: 1500,
    available: true,
    alcohol: false,
    icon: "soft",
  },
  {
    id: "limonada",
    categoryId: "sin-alcohol",
    name: "Limonada",
    description: "Con hierbabuena.",
    price: 2200,
    available: true,
    alcohol: false,
    icon: "soft",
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

export function getProductIds(): string[] {
  return products.map((p) => p.id);
}
