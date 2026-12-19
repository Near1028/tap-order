// Datos de ejemplo para trabajar el frontend sin base de datos.
// Todo lo inventado (locales, productos, precios, tiempos) vive en este archivo.
// Más adelante estas funciones leerán de Supabase; las páginas no tendrán
// que cambiar porque solo llaman a getVenue / getVenues / getMenu.

import type {
  Album,
  Category,
  Friend,
  MenuId,
  ModifierGroup,
  Product,
  ProductIcon,
  Venue,
} from "./types";

// Locales de ejemplo (nombres inventados).
const venues: Venue[] = [
  {
    id: "venue-el-patio",
    slug: "el-patio",
    menu: "patio",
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
    menu: "discoteca",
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
    menu: "terraza",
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
    menu: "cerveceria",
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
    menu: "discoteca",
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
    menu: "mezcaleria",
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
    menu: "discoteca",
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

// ---------------------------------------------------------------------------
// MENÚS DE EJEMPLO
// Cada local usa uno de estos menús (campo `menu` del local). Con Supabase,
// cada local tendrá sus propios productos (filtrados por venue_id).

/** Precio en quetzales -> centavos. */
const Q = (quetzales: number) => quetzales * 100;

/** Crea un producto de ejemplo con valores por defecto. */
function item(
  id: string,
  categoryId: string,
  name: string,
  description: string,
  price: number,
  icon: ProductIcon,
  extra: Partial<Omit<Product, "id" | "venueId">> = {},
): Omit<Product, "venueId"> {
  return {
    id,
    categoryId,
    name,
    description,
    price: Q(price),
    icon,
    available: true,
    // Comida y bebidas sin alcohol no llevan alcohol; lo demás sí.
    alcohol: icon !== "food" && icon !== "soft",
    ...extra,
  };
}

/** Grupo de opción única: la primera viene elegida. */
function single(
  id: string,
  name: string,
  options: [string, string, number][],
): ModifierGroup {
  return {
    id,
    name,
    selection: "single",
    options: options.map(([oid, n, q]) => ({ id: oid, name: n, price: Q(q) })),
  };
}

/** Grupo de extras: se eligen cero o varios. */
function multiple(
  id: string,
  name: string,
  options: [string, string, number][],
): ModifierGroup {
  return {
    id,
    name,
    selection: "multiple",
    options: options.map(([oid, n, q]) => ({ id: oid, name: n, price: Q(q) })),
  };
}

const sinAlcohol = [
  item(
    "agua-pura",
    "sin-alcohol",
    "Agua pura",
    "Botella de 600 ml.",
    15,
    "soft",
  ),
  item("limonada", "sin-alcohol", "Limonada", "Con hierbabuena.", 22, "soft", {
    modifiers: [
      single("limonada-tipo", "Tipo", [
        ["limonada-natural", "Natural", 0],
        ["limonada-rosa", "Rosa", 3],
        ["limonada-coco", "Con coco", 5],
      ]),
    ],
  }),
  item("refresco", "sin-alcohol", "Refresco", "Lata de 355 ml.", 15, "soft"),
];

const menus: Record<
  MenuId,
  { categories: Category[]; products: Omit<Product, "venueId">[] }
> = {
  // Bar & Cocina (El Patio)
  patio: {
    categories: [
      { id: "cocteles", name: "Cócteles" },
      { id: "cervezas", name: "Cervezas" },
      { id: "shots", name: "Shots" },
      { id: "comida", name: "Comida" },
      { id: "sin-alcohol", name: "Sin alcohol" },
    ],
    products: [
      item(
        "mojito-maracuya",
        "cocteles",
        "Mojito de maracuyá",
        "Ron, maracuyá y hierbabuena fresca.",
        55,
        "cocktail",
      ),
      item(
        "gin-tonic",
        "cocteles",
        "Gin tonic",
        "Ginebra, agua tónica y limón, con mucho hielo.",
        50,
        "cocktail",
        {
          modifiers: [
            single("ginebra", "Ginebra", [
              ["ginebra-casa", "De la casa", 0],
              ["ginebra-premium", "Premium", 15],
            ]),
            multiple("gin-extras", "Extras", [
              ["romero", "Romero", 3],
              ["pepino", "Pepino", 5],
            ]),
          ],
        },
      ),
      item(
        "cuba-libre",
        "cocteles",
        "Cuba libre",
        "Ron, cola y limón.",
        40,
        "cocktail",
        {
          modifiers: [
            single("ron", "Ron", [
              ["ron-nacional", "Nacional", 0],
              ["ron-12", "Añejo 12 años", 15],
            ]),
          ],
        },
      ),
      item(
        "gallo-355",
        "cervezas",
        "Gallo 355 ml",
        "Lager guatemalteca. Ligera y bien fría.",
        25,
        "beer",
      ),
      item(
        "michelada",
        "cervezas",
        "Michelada clásica",
        "Cerveza con limón, sal y un toque picante.",
        35,
        "beer",
      ),
      item(
        "moza-355",
        "cervezas",
        "Moza 355 ml",
        "Cerveza oscura, suave y con notas tostadas.",
        28,
        "beer",
        { available: false },
      ),
      item(
        "shot-quetzalteca",
        "shots",
        "Shot de Quetzalteca",
        "Clásico guatemalteco, servido bien frío.",
        20,
        "shot",
      ),
      item(
        "shot-tequila",
        "shots",
        "Shot de tequila",
        "Con limón y sal.",
        30,
        "shot",
      ),
      item(
        "nachos",
        "comida",
        "Nachos con chirmol y guacamol",
        "Totopos, chirmol fresco y guacamol de la casa.",
        45,
        "food",
        {
          modifiers: [
            multiple("nachos-extras", "Extras", [
              ["guacamol-extra", "Guacamol extra", 10],
              ["jalapenos", "Jalapeños", 5],
            ]),
          ],
        },
      ),
      item(
        "alitas",
        "comida",
        "Alitas BBQ",
        "8 piezas con aderezo ranch.",
        65,
        "food",
        {
          modifiers: [
            single("salsa", "Salsa", [
              ["salsa-bbq", "BBQ", 0],
              ["salsa-bufalo", "Búfalo", 0],
              ["salsa-mango", "Mango habanero", 0],
            ]),
          ],
        },
      ),
      ...sinAlcohol,
    ],
  },

  // Discotecas (Neón Club, Bóveda, Pulso)
  discoteca: {
    categories: [
      { id: "cocteles", name: "Cócteles" },
      { id: "shots", name: "Shots" },
      { id: "cervezas", name: "Cervezas" },
      { id: "botellas", name: "Botellas" },
      { id: "sin-alcohol", name: "Sin alcohol" },
    ],
    products: [
      item(
        "vodka-tonic",
        "cocteles",
        "Vodka tonic",
        "Vodka, agua tónica y limón.",
        45,
        "cocktail",
        {
          modifiers: [
            multiple("vodka-extras", "Extras", [
              ["doble", "Doble", 20],
              ["energizante", "Con bebida energética", 10],
            ]),
          ],
        },
      ),
      item(
        "margarita",
        "cocteles",
        "Margarita",
        "Tequila, triple sec y limón.",
        50,
        "cocktail",
        {
          modifiers: [
            single("margarita-sabor", "Sabor", [
              ["margarita-clasica", "Clásica", 0],
              ["margarita-fresa", "Fresa", 5],
              ["margarita-mango", "Mango", 5],
            ]),
          ],
        },
      ),
      item(
        "cuba-libre",
        "cocteles",
        "Cuba libre",
        "Ron, cola y limón.",
        40,
        "cocktail",
      ),
      item(
        "shot-tequila",
        "shots",
        "Shot de tequila",
        "Con limón y sal.",
        30,
        "shot",
      ),
      item(
        "shot-jagger",
        "shots",
        "Shot de licor de hierbas",
        "Servido bien frío.",
        35,
        "shot",
      ),
      item(
        "ronda-shots",
        "shots",
        "Ronda de 5 shots",
        "Tequila o Quetzalteca, para compartir.",
        120,
        "shot",
        {
          shared: true,
          modifiers: [
            single("ronda-licor", "Licor", [
              ["ronda-tequila", "Tequila", 0],
              ["ronda-quetzalteca", "Quetzalteca", -20],
            ]),
          ],
        },
      ),
      item(
        "gallo-355",
        "cervezas",
        "Gallo 355 ml",
        "Lager guatemalteca.",
        30,
        "beer",
      ),
      item(
        "cubetazo",
        "cervezas",
        "Cubetazo",
        "6 cervezas Gallo en hielo.",
        160,
        "beer",
        { shared: true },
      ),
      item(
        "botella-ron",
        "botellas",
        "Botella de ron añejo",
        "750 ml, con 4 refrescos y hielo.",
        650,
        "wine",
        { shared: true },
      ),
      item(
        "botella-vodka",
        "botellas",
        "Botella de vodka",
        "750 ml, con 4 bebidas energéticas.",
        750,
        "wine",
        { shared: true, available: false },
      ),
      item(
        "energizante",
        "sin-alcohol",
        "Bebida energética",
        "Lata de 250 ml.",
        30,
        "soft",
      ),
      ...sinAlcohol,
    ],
  },

  // Rooftop bar (La Terraza 10)
  terraza: {
    categories: [
      { id: "cocteles", name: "Cócteles de autor" },
      { id: "vinos", name: "Vinos" },
      { id: "para-compartir", name: "Para compartir" },
      { id: "sin-alcohol", name: "Sin alcohol" },
    ],
    products: [
      item(
        "spritz",
        "cocteles",
        "Spritz",
        "Aperitivo de naranja, espumante y soda.",
        60,
        "cocktail",
      ),
      item(
        "gin-tonic",
        "cocteles",
        "Gin tonic",
        "Ginebra, agua tónica y limón, con mucho hielo.",
        55,
        "cocktail",
        {
          modifiers: [
            single("ginebra", "Ginebra", [
              ["ginebra-casa", "De la casa", 0],
              ["ginebra-premium", "Premium", 15],
            ]),
            multiple("gin-extras", "Extras", [
              ["romero", "Romero", 3],
              ["pepino", "Pepino", 5],
              ["frutos-rojos", "Frutos rojos", 8],
            ]),
          ],
        },
      ),
      item(
        "negroni",
        "cocteles",
        "Negroni",
        "Ginebra, vermut rojo y bitter.",
        65,
        "cocktail",
      ),
      item(
        "vino-copa",
        "vinos",
        "Copa de vino",
        "Tinto o blanco de la casa.",
        45,
        "wine",
        {
          modifiers: [
            single("vino-tipo", "Tipo", [
              ["vino-tinto", "Tinto", 0],
              ["vino-blanco", "Blanco", 0],
              ["vino-rosado", "Rosado", 0],
            ]),
          ],
        },
      ),
      item(
        "vino-botella",
        "vinos",
        "Botella de vino",
        "750 ml, tinto de la casa.",
        260,
        "wine",
        { shared: true },
      ),
      item(
        "tabla-quesos",
        "para-compartir",
        "Tabla de quesos",
        "Quesos, embutidos, pan y mermelada.",
        120,
        "food",
      ),
      item(
        "ceviche",
        "para-compartir",
        "Ceviche de camarón",
        "Con totopos y aguacate.",
        85,
        "food",
      ),
      item(
        "papas-trufa",
        "para-compartir",
        "Papas con trufa",
        "Papas fritas, parmesano y aceite de trufa.",
        55,
        "food",
      ),
      item(
        "mocktail",
        "sin-alcohol",
        "Mocktail de frutos rojos",
        "Frutos rojos, limón y soda.",
        35,
        "soft",
      ),
      ...sinAlcohol,
    ],
  },

  // Bar de cervezas (Cervecería La Esquina)
  cerveceria: {
    categories: [
      { id: "artesanales", name: "Artesanales" },
      { id: "nacionales", name: "Nacionales" },
      { id: "comida", name: "Comida" },
      { id: "sin-alcohol", name: "Sin alcohol" },
    ],
    products: [
      ...(
        [
          ["ipa", "IPA de la casa", "Amarga y con notas cítricas. 6.5 %.", 40],
          [
            "stout",
            "Stout de café",
            "Oscura, con café de Huehuetenango. 5.8 %.",
            42,
          ],
          ["amber", "Amber ale", "Caramelo y malta tostada. 5.2 %.", 38],
          [
            "trigo",
            "Cerveza de trigo",
            "Ligera, turbia y refrescante. 4.8 %.",
            38,
          ],
        ] as const
      ).map(([id, name, description, price]) =>
        item(id, "artesanales", name, description, price, "beer", {
          modifiers: [
            single(`${id}-tamano`, "Tamaño", [
              [`${id}-media`, "Media pinta", 0],
              [`${id}-pinta`, "Pinta", 12],
            ]),
          ],
        }),
      ),
      item(
        "gallo-355",
        "nacionales",
        "Gallo 355 ml",
        "Lager guatemalteca.",
        22,
        "beer",
      ),
      item(
        "moza-355",
        "nacionales",
        "Moza 355 ml",
        "Cerveza oscura y suave.",
        25,
        "beer",
      ),
      item(
        "michelada",
        "nacionales",
        "Michelada",
        "Cerveza con limón, sal y salsas.",
        32,
        "beer",
      ),
      item(
        "hamburguesa",
        "comida",
        "Hamburguesa La Esquina",
        "Carne de res, queso cheddar y tocino. Con papas.",
        75,
        "food",
        {
          modifiers: [
            multiple("hamburguesa-extras", "Extras", [
              ["extra-queso", "Queso extra", 8],
              ["extra-aguacate", "Aguacate", 10],
              ["sin-cebolla", "Sin cebolla", 0],
            ]),
          ],
        },
      ),
      item(
        "papas-fritas",
        "comida",
        "Papas fritas",
        "Con salsa de la casa.",
        30,
        "food",
      ),
      item(
        "chicharrones",
        "comida",
        "Chicharrones",
        "Con guacamol y limón.",
        45,
        "food",
      ),
      ...sinAlcohol,
    ],
  },

  // Bar & Mezcal (Mezcalería Luna)
  mezcaleria: {
    categories: [
      { id: "mezcales", name: "Mezcales" },
      { id: "cocteles", name: "Cócteles" },
      { id: "comida", name: "Para picar" },
      { id: "sin-alcohol", name: "Sin alcohol" },
    ],
    products: [
      item(
        "mezcal-espadin",
        "mezcales",
        "Mezcal espadín",
        "Joven, ahumado y suave. Con naranja y sal.",
        45,
        "shot",
        {
          modifiers: [
            single("espadin-medida", "Medida", [
              ["espadin-caballito", "Caballito", 0],
              ["espadin-doble", "Doble", 35],
            ]),
          ],
        },
      ),
      item(
        "mezcal-tobala",
        "mezcales",
        "Mezcal tobalá",
        "Silvestre, floral y frutal.",
        75,
        "shot",
      ),
      item(
        "paloma",
        "cocteles",
        "Paloma de mezcal",
        "Mezcal, toronja, limón y soda.",
        55,
        "cocktail",
      ),
      item(
        "mezcal-tonic",
        "cocteles",
        "Mezcal tonic",
        "Mezcal, agua tónica y pepino.",
        55,
        "cocktail",
      ),
      item(
        "tacos",
        "comida",
        "Tacos al pastor",
        "3 tacos con piña, cilantro y cebolla.",
        50,
        "food",
        {
          modifiers: [
            single("tacos-tortilla", "Tortilla", [
              ["tortilla-maiz", "Maíz", 0],
              ["tortilla-harina", "Harina", 0],
            ]),
          ],
        },
      ),
      item(
        "guacamole",
        "comida",
        "Guacamole con chapulines",
        "Con totopos recién hechos.",
        55,
        "food",
      ),
      item(
        "jamaica",
        "sin-alcohol",
        "Agua de jamaica",
        "Natural, poco dulce.",
        18,
        "soft",
      ),
      ...sinAlcohol,
    ],
  },
};

export function getVenues(): Venue[] {
  return venues;
}

export function getVenueSlugs(): string[] {
  return venues.map((v) => v.slug);
}

export function getVenue(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

/** Menú del local (categorías y productos), según su `menu`. */
export function getMenu(venueId: string): {
  categories: Category[];
  products: Product[];
} {
  const venue = venues.find((v) => v.id === venueId);
  const menu = menus[venue?.menu ?? "patio"];
  return {
    categories: menu.categories,
    products: menu.products.map((p) => ({ ...p, venueId })),
  };
}

/** Productos del menú de un local (para pre-generar sus páginas). */
export function getProductIds(venueSlug: string): string[] {
  const venue = getVenue(venueSlug);
  return venue ? getMenu(venue.id).products.map((p) => p.id) : [];
}

// ---------------------------------------------------------------------------
// LOGROS: sellos por bebida

/** Álbum de sellos: las bebidas individuales del menú de un local. */
export function getAlbum(slug: string): Album | undefined {
  const venue = getVenue(slug);
  if (!venue) return undefined;
  return {
    slug: venue.slug,
    name: venue.name,
    kind: venue.kind,
    drinks: getMenu(venue.id)
      .products.filter((p) => p.icon !== "food" && !p.shared)
      .map(({ id, name, icon, alcohol }) => ({ id, name, icon, alcohol })),
  };
}

export function getAlbums(): Album[] {
  return venues.flatMap((v) => getAlbum(v.slug) ?? []);
}

// Personas inventadas para probar la comparación. Con cuentas reales, serán
// los amigos que la persona acepte (nadie ve el récord de un desconocido).
const friends: Friend[] = [
  {
    id: "andrea",
    name: "Andrea",
    stamps: {
      "el-patio": { "mojito-maracuya": 2, "gin-tonic": 1, limonada: 3 },
      "la-terraza": { spritz: 1, mocktail: 2 },
    },
  },
  {
    id: "diego",
    name: "Diego",
    stamps: {
      "el-patio": { "gallo-355": 6, "agua-pura": 2 },
      "cerveceria-la-esquina": { ipa: 3, stout: 1 },
    },
  },
  {
    id: "sofia",
    name: "Sofía",
    stamps: {
      "mezcaleria-luna": { paloma: 1, jamaica: 2 },
      "neon-club": { margarita: 1 },
    },
  },
];

export function getFriends(): Friend[] {
  return friends;
}
