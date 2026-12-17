// Datos de ejemplo para trabajar el frontend sin base de datos.
// Más adelante estas funciones leerán de Supabase; las páginas no tendrán
// que cambiar porque solo llaman a getVenue / getMenu.

import type { Category, Product, Venue } from "./types";

const venues: Venue[] = [
  {
    id: "venue-el-patio",
    slug: "el-patio",
    name: "El Patio",
    kind: "Bar & Cocina",
    address: "Zona 4, Ciudad de Guatemala",
    isOpen: true,
    tableLabel: "Mesa 08",
  },
];

const categories: Category[] = [
  { id: "cervezas", name: "Cervezas" },
  { id: "cocteles", name: "Cócteles" },
  { id: "shots", name: "Shots" },
  { id: "para-picar", name: "Para picar" },
];

const products: Product[] = [
  {
    id: "gallo-355",
    venueId: "venue-el-patio",
    categoryId: "cervezas",
    name: "Gallo 355 ml",
    description: "Lager guatemalteca. Ligera y bien fría.",
    price: 2500,
    available: true,
    icon: "beer",
  },
  {
    id: "michelada",
    venueId: "venue-el-patio",
    categoryId: "cervezas",
    name: "Michelada clásica",
    description: "Cerveza con limón, sal y un toque picante.",
    price: 3500,
    available: true,
    icon: "cocktail",
  },
  {
    id: "mojito-maracuya",
    venueId: "venue-el-patio",
    categoryId: "cocteles",
    name: "Mojito de maracuyá",
    description: "Ron, maracuyá y hierbabuena fresca.",
    price: 5500,
    available: true,
    icon: "cocktail",
  },
  {
    id: "nachos",
    venueId: "venue-el-patio",
    categoryId: "para-picar",
    name: "Nachos con chirmol y guacamol",
    description: "Totopos, chirmol fresco y guacamol de la casa.",
    price: 4500,
    available: true,
    icon: "food",
  },
  {
    id: "moza-355",
    venueId: "venue-el-patio",
    categoryId: "cervezas",
    name: "Moza 355 ml",
    description: "Cerveza oscura, suave y con notas tostadas.",
    price: 2800,
    available: false,
    icon: "beer",
  },
  {
    id: "cuba-libre",
    venueId: "venue-el-patio",
    categoryId: "cocteles",
    name: "Cuba libre",
    description: "Ron añejo, cola y limón.",
    price: 4000,
    available: true,
    icon: "cocktail",
  },
  {
    id: "shot-quetzalteca",
    venueId: "venue-el-patio",
    categoryId: "shots",
    name: "Shot de Quetzalteca",
    description: "Clásico guatemalteco, servido bien frío.",
    price: 2000,
    available: true,
    icon: "shot",
  },
  {
    id: "shot-tequila",
    venueId: "venue-el-patio",
    categoryId: "shots",
    name: "Shot de tequila",
    description: "Con limón y sal.",
    price: 3000,
    available: true,
    icon: "shot",
  },
  {
    id: "alitas",
    venueId: "venue-el-patio",
    categoryId: "para-picar",
    name: "Alitas BBQ",
    description: "8 alitas con salsa BBQ y aderezo ranch.",
    price: 6500,
    available: true,
    icon: "food",
  },
];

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
    products: products.filter((p) => p.venueId === venueId),
  };
}
