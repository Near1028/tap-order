// Tipos compartidos del frontend.
// Cuando se conecte Supabase, estos tipos se reemplazarán (o se derivarán)
// de los generados con `supabase gen types`.

/** Dinero siempre en centavos (entero). Q25.00 = 2500. */
export type Cents = number;

export type VenueType = "bar" | "discoteca";

export type Venue = {
  id: string;
  slug: string; // aparece en la URL: /el-patio
  name: string;
  type: VenueType; // para filtrar la lista de locales
  kind: string; // texto que se muestra: "Bar & Cocina"
  address: string;
  isOpen: boolean;
  /** Foto de portada opcional (ej. "/locales/el-patio.jpg" dentro de /public). */
  coverUrl?: string;
};

export type Category = {
  id: string;
  name: string;
};

/** Ícono de respaldo mientras un producto no tenga foto. */
export type ProductIcon = "beer" | "cocktail" | "shot" | "food";

export type Product = {
  id: string;
  venueId: string;
  categoryId: string;
  name: string;
  description: string;
  price: Cents;
  available: boolean; // false = "Agotado"
  imageUrl?: string;
  icon: ProductIcon;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderStatus = "por_pagar" | "preparando" | "listo";

export type OrderLine = {
  productId: string;
  // El pedido guarda una copia del nombre y precio (regla 6 de la base de datos).
  name: string;
  unitPrice: Cents;
  quantity: number;
};

export type Order = {
  code: string; // "A024"
  venueSlug: string;
  lines: OrderLine[];
  total: Cents;
  createdAt: number; // milisegundos (Date.now())
};
