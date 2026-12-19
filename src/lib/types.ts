// Tipos compartidos del frontend.
// Cuando se conecte Supabase, estos tipos se reemplazarán (o se derivarán)
// de los generados con `supabase gen types`.

/** Dinero siempre en centavos (entero). Q25 = 2500. */
export type Cents = number;

export type VenueType = "bar" | "discoteca";

/** Menú de ejemplo que usa cada local (ver mock-data.ts). */
export type MenuId =
  "patio" | "discoteca" | "terraza" | "cerveceria" | "mezcaleria";

export type Venue = {
  id: string;
  slug: string; // aparece en la URL y en el QR: /el-patio/menu
  name: string;
  type: VenueType; // para filtrar la lista de locales
  menu: MenuId;
  kind: string; // texto que se muestra: "Bar & Cocina"
  zone: string; // "Zona 4"
  address: string;
  isOpen: boolean;
  closesAt: string; // "01:00"
  pickupPoint: string; // dónde se recoge: "barra 1"
  waitMinutes: number; // espera aproximada en barra
  distanceMeters: number; // de ejemplo; luego vendrá de la ubicación
  /** Foto de portada opcional (ej. "/locales/el-patio.jpg" dentro de /public). */
  coverUrl?: string;
};

export type Category = {
  id: string;
  name: string;
};

/** Ilustración que se muestra mientras un producto no tenga foto. */
export type ProductIcon =
  "beer" | "cocktail" | "shot" | "wine" | "food" | "soft";

/** Una opción de un modificador: "Premium +Q15", "Pepino +Q5". */
export type ModifierOption = {
  id: string;
  name: string;
  price: Cents; // 0 = "Incluida"
};

/**
 * Grupo de modificadores del producto.
 * - single: se elige exactamente una (la primera viene elegida).
 * - multiple: se eligen cero o varias.
 */
export type ModifierGroup = {
  id: string;
  name: string;
  selection: "single" | "multiple";
  options: ModifierOption[];
};

export type Product = {
  id: string;
  venueId: string;
  categoryId: string;
  name: string;
  description: string;
  price: Cents;
  available: boolean; // false = "Agotado"
  alcohol: boolean; // los menores de edad no lo ven ni lo pueden pedir
  /** Para varias personas (botella, cubetazo): no da sello ni suma al récord. */
  shared?: boolean;
  modifiers?: ModifierGroup[];
  imageUrl?: string;
  icon: ProductIcon;
};

/** Una línea del carrito: el mismo producto con otras opciones es otra línea. */
export type CartItem = {
  lineId: string;
  productId: string;
  optionIds: string[];
  quantity: number;
};

export type OrderStatus = "recibido" | "preparando" | "listo";

export type OrderLine = {
  productId: string;
  // El pedido guarda una copia del nombre y precio (regla 6 de la base de datos).
  name: string;
  detail: string; // "Con pepino"
  unitPrice: Cents;
  quantity: number;
};

export type Order = {
  code: string; // "A-047"
  venueSlug: string;
  lines: OrderLine[];
  note: string;
  total: Cents;
  createdAt: number; // milisegundos (Date.now())
};

/** Respuesta de la pantalla de bienvenida. */
export type AgeAnswer = "adult" | "minor";

/** Una bebida del álbum de sellos de un local. */
export type AlbumDrink = Pick<Product, "id" | "name" | "icon" | "alcohol">;

/** Álbum de un local: un sello distinto por cada bebida de su menú. */
export type Album = {
  slug: string;
  name: string;
  kind: string;
  drinks: AlbumDrink[];
};

/** Bebidas recogidas: local -> bebida -> cantidad. Con 1 o más hay sello. */
export type StampCounts = Record<string, Record<string, number>>;

export type Friend = { id: string; name: string; stamps: StampCounts };
