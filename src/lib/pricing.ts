// Cálculo de precios con modificadores.
// OJO: en la app real el precio final se recalcula en el servidor; esto es
// solo para mostrarlo en pantalla.

import type { Cents, Product } from "./types";

/** Opciones elegidas al abrir un producto: la primera de cada grupo "single". */
export function defaultOptionIds(product: Product): string[] {
  return (product.modifiers ?? [])
    .filter((g) => g.selection === "single" && g.options.length > 0)
    .map((g) => g.options[0].id);
}

/** Identificador de línea: mismo producto + mismas opciones = misma línea. */
export function lineIdFor(productId: string, optionIds: string[]) {
  return [productId, ...[...optionIds].sort()].join("|");
}

/** Precio unitario: base + opciones elegidas. */
export function unitPrice(product: Product, optionIds: string[]): Cents {
  const extras = (product.modifiers ?? [])
    .flatMap((g) => g.options)
    .filter((o) => optionIds.includes(o.id))
    .reduce((sum, o) => sum + o.price, 0);
  return product.price + extras;
}

/**
 * Texto corto de lo elegido, para el carrito:
 * "Sin cambios", "Con pepino", "Premium, con romero y pepino".
 * No menciona la opción por defecto de cada grupo "single".
 */
export function describeOptions(product: Product, optionIds: string[]) {
  const changes: string[] = [];
  const extras: string[] = [];

  for (const group of product.modifiers ?? []) {
    const chosen = group.options.filter((o) => optionIds.includes(o.id));
    if (group.selection === "single") {
      const choice = chosen[0];
      if (choice && choice.id !== group.options[0].id) changes.push(choice.name);
    } else {
      extras.push(...chosen.map((o) => o.name.toLowerCase()));
    }
  }

  if (extras.length > 0) {
    const list =
      extras.length === 1
        ? extras[0]
        : `${extras.slice(0, -1).join(", ")} y ${extras.at(-1)}`;
    changes.push(`con ${list}`);
  }
  if (changes.length === 0) return "Sin cambios";
  const text = changes.join(", ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
