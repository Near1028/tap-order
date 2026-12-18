# App de pedidos para bares, restaurantes y discotecas (Guatemala)

PWA móvil. El usuario escanea el QR del local, pide desde su celular, paga en la barra y recoge cuando su pedido está listo. También descubre lugares y gana logros.

## Fuente de verdad del diseño

1. `diseno/capturas/`: cómo debe verse cada pantalla (390 × 844). Compara siempre tu resultado con estas imágenes.
2. `diseno/pantallas/*.dc.html`: medidas, textos, íconos y comportamiento exactos. Usan un formato propio (`<x-dc>`, `<sc-for>`, `{{ }}`, `support.js`) y no abren solos en el navegador. Léelos como referencia; no copies ese formato a la app.
3. `diseno/tokens.css`: colores, radios, brillos y tipografías. Úsalos; no inventes otros.
4. `diseno/logo/`: logo e icono.

## Reglas de diseño

- Minimalista, con sensación de app nativa. Sin imágenes, fotos ni ilustraciones.
- Jerarquía por tamaño y peso, no por color. El color de acento se usa poco.
- Brillo solo en el botón principal, el número de pedido, el tab activo y el botón Escanear.
- Geist para textos. Geist Mono para precios, números de pedido, contadores y etiquetas en mayúsculas.
- Márgenes laterales de 20 px, espaciado en múltiplos de 4, radios de 12 a 16 px.
- Íconos de Lucide, 24 px, trazo 1.5.
- Texto de 16 px como mínimo. Controles de 48 px de alto como mínimo.
- Precios en quetzales, con el formato `Q45`.
- Toda la interfaz en español de Guatemala, tratando de tú.
- Respeta las áreas seguras (`env(safe-area-inset-*)`), el foco visible y `prefers-reduced-motion`.

## Barra inferior

Alto de 84 px con área segura. Inicio, Lugares, Escanear, Logros y Perfil. Escanear es un círculo de 56 px que sobresale. El tab activo va en morado, con un punto de 4 px debajo. No aparece en Bienvenida, Producto ni Logro desbloqueado. En el menú y el carrito, el botón flotante va encima de la barra.

## Pantallas y flujo

| Captura | Pantalla | Lleva a |
|---|---|---|
| 01 | Bienvenida, con confirmación de edad | Inicio |
| 02 | Inicio: pedido activo, pedir de nuevo, lugares cercanos | Preparando, Escanear, Producto, Lugares, Lugar |
| 03 | Lugares: búsqueda y filtros | Lugar |
| 04 | Detalle del lugar | Escanear |
| 05 | Escanear QR, linterna o código manual | Menú |
| 06 | Menú por categorías | Producto, Carrito |
| 07 | Producto: opciones, extras, cantidad, total en vivo | Carrito |
| 08 | Carrito: cantidades, nota, total, estado vacío | Recibido |
| 09 | Recibido: pagar en la barra | Preparando |
| 10 | Preparando | Listo |
| 11 | Listo para recoger | Logro desbloqueado |
| 12 | Logro desbloqueado | Logros, Inicio |
| 13 | Logros | |
| 14 | Perfil y ajustes | |

## Comportamiento

- Estados del pedido: `recibido` (naranja), `preparando` (rosa), `listo` (morado). El pedido pasa a preparación cuando la barra confirma el pago.
- En el prototipo se cambia de estado tocando los pasos. En la app real lo cambia el local, no el cliente.
- El carrito se comparte entre pantallas y sobrevive a una recarga. En el prototipo cada pantalla guarda sus datos por separado; no imites eso.
- Quien indica que es menor de 18 años no debe ver ni poder pedir alcohol, en ninguna pantalla. El prototipo todavía no lo hace. Valídalo también en el servidor.
- Los logros premian conocer lugares, tomar agua y acompañar con comida. No crees logros por cantidad de alcohol.
- Los precios y totales se calculan en el servidor.

## Datos de ejemplo

Los locales, productos, precios, tiempos y la usuaria "Andrea López" son inventados. Ponlos en un solo archivo de datos, fácil de reemplazar.

## Sin definir: pregunta antes de decidir

- Nombre final: las pantallas dicen "Tap Order" y el logo dice "Traguix".
- Cómo confirma el local el pago y cambia el estado del pedido. Falta diseñar el panel del local.
- Registro e inicio de sesión.
- Base de datos, hosting y avisos push.
