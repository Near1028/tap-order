# Tap Order — Decisiones del proyecto

Última actualización: 2026-12-19

## Qué es

App web (PWA) para que el cliente de un bar, restaurante o discoteca pida su comida o bebida escaneando un QR, sin mesero y sin hacer cola, y luego recoja el pedido en la barra.

- **País:** Guatemala (moneda GTQ)
- **Modelo:** plataforma para **varios locales** (multi-local / multi-tenant)
- **Repositorio:** `tap-order` (GitHub)

## Partes del sistema

1. **Vista del cliente:** menú, carrito, pago, estado del pedido.
2. **Vista de barra/cocina:** pedidos en tiempo real; marcar "preparando" y "listo".
3. **Panel del dueño del local:** menú, precios, stock, reportes.
4. **Panel de super admin:** dar de alta locales y cobrarles la suscripción.

## Stack acordado

| Capa | Tecnología |
|---|---|
| Framework full-stack | **Next.js + TypeScript** |
| Diseño | **Tailwind CSS + shadcn/ui** (Mantine opcional más adelante para el panel admin) |
| Base de datos | **PostgreSQL en Supabase** (SQL, servicio externo, región US East) |
| Tablas | Se crean desde el **panel visual de Supabase**, no en el código |
| Conexión app ↔ base | Cliente de Supabase + tipos de TypeScript generados (`supabase gen types`) |
| Login y roles | Supabase Auth |
| Tiempo real | Supabase Realtime |
| Aislamiento entre locales | Reglas de seguridad por fila (RLS) con `venue_id` |
| Archivos | Supabase Storage |
| Pagos | **Recurrente**. Alternativas: pasarela de BAC, BAM o NeoNet. Además, opción "pagar en barra". |
| Formato | PWA (sin instalar nada; se entra por QR) |
| Hosting | Vercel (app) + Supabase Cloud (base) |

### Descartado y por qué

- **Drizzle / ORM:** se quiere diseñar la base desde el panel, no en código.
- **NoSQL (MongoDB, Firebase):** los datos son relacionales, con transacciones, reportes y dinero.
- **Stripe:** no opera de forma nativa en Guatemala.
- **Elysia, Hono, Laravel, Phoenix:** buenas opciones, pero Supabase ya resuelve login, tiempo real y aislamiento entre locales. Elysia queda como opción para una API separada en el futuro.
- **styled-components, MUI, Bootstrap:** pesados, en declive o con problemas con Next.js moderno.

### Paquetes instalados (2026-12-16)

| Paquete | Versión | Para qué |
|---|---|---|
| next | 16.5.2 | Framework (App Router, carpeta `src/`, Turbopack) |
| react / react-dom | 19.3.1 | UI |
| typescript | 5 | Tipos |
| tailwindcss | 4.3.3 | Estilos |
| shadcn (estilo `base-nova`, sobre Base UI) | 4.24.1 | Componentes en `src/components/ui` |
| cn | 0.5.2 | Unir clases (reemplaza clsx + tailwind-merge; oficial de shadcn) |
| lucide-react | 1.93 | Íconos |
| @supabase/supabase-js | 2.120 | Cliente de Supabase |
| @supabase/ssr | 0.12 | Sesión de login en Next.js |
| supabase (CLI, dev) | 3.6.0 | `supabase gen types` |
| zod | 4.6 | Validación |
| react-hook-form + @hookform/resolvers | 7.93 / 7.0 | Formularios |
| qrcode.react | 4.2 | QR del local |

- **PWA:** se usa el `manifest` nativo de Next.js (`app/manifest.ts`). Si más adelante se quiere que funcione sin internet, se agrega Serwist.
- **Zona horaria:** `Intl.DateTimeFormat` con `America/Guatemala`, sin librería extra.
- **Gestor de paquetes:** npm.

## Reglas de base de datos

1. Todas las tablas llevan `venue_id`, con índice y RLS.
2. Dinero en centavos (`integer`) o en `numeric`; nunca en `float`.
3. Fechas en `timestamptz` (UTC); se muestran en hora de Guatemala (UTC-6).
4. Identificadores UUID.
5. Historial de estados del pedido con la hora de cada cambio.
6. El pedido guarda una copia del nombre y precio del producto.
7. Tres ambientes: desarrollo, pruebas y producción.
8. Backups activados. Exportar el esquema periódicamente.
9. Usar connection pooling (Supavisor) por Vercel.
10. Credenciales solo en variables de entorno.

## Repositorio

- **Hash algorithm:** SHA-1 (por compatibilidad con Vercel y otras herramientas).
- **Licencia:** al ser un producto comercial, repositorio **privado** y licencia **propietaria** (todos los derechos reservados). No usar MIT ni Apache si el repositorio es público.

## MVP (definido el 2026-12-16)

**Objetivo:** que un cliente pida desde el celular y recoja en la barra sin problemas.

**Flujo principal:** escanear QR → ver menú → carrito → enviar pedido → la barra lo recibe en tiempo real → lo prepara → el cliente ve "listo" en su celular → recoge con su número de pedido.

### Entra

**Cliente** (sin crear cuenta)
- Menú por categorías, con foto, descripción y precio en GTQ.
- Carrito con cantidades y una nota de texto libre por producto (ej. "sin hielo").
- El cliente escribe su nombre y recibe un número de pedido corto (ej. #A23).
- Estado del pedido en tiempo real: recibido → preparando → listo, con vibración o sonido cuando está listo.
- **Pago: solo "pagar en barra".**

**Barra / cocina**
- Lista de pedidos en tiempo real, con sonido de alerta cuando entra uno nuevo.
- Cambiar estado: preparando → listo → entregado; también cancelar.
- Marcar el pedido como pagado o no pagado.

**Dueño del local**
- Crear, editar y borrar categorías y productos (precio y foto).
- Interruptor "disponible / agotado" por producto (sin stock con cantidades).
- Generar e imprimir el QR del local.
- Reporte simple de ventas y pedidos del día.
- Login para el dueño y para el personal de barra.

**Base técnica**
- Multi-local desde el primer día (`venue_id` + RLS), aunque al inicio haya un solo local.

### Fuera del MVP (después)
- Pagos en línea con Recurrente (justo después del piloto).
- Panel de super admin: al inicio los locales se dan de alta a mano en Supabase y la suscripción se cobra por fuera.
- Stock con cantidades, modificadores (tamaños, extras con precio) y combos.
- FEL, propinas y promociones.
- WhatsApp o SMS, cuentas de cliente e historial de pedidos.
- Pedidos a la mesa (en el MVP solo se recoge en la barra).
- Reportes avanzados, varios idiomas y app nativa.

### Criterios de éxito del piloto
- Los pedidos llegan a la barra en menos de 2 segundos.
- El local procesa pedidos reales durante 2 a 4 semanas sin volver al papel.
- Un cliente nuevo hace su pedido en menos de 1 minuto.

### Por decidir
- Local piloto (bar, restaurante o discoteca).

## Frontend del cliente (2026-12-16)

- Inicio `/`: lista de bares y discotecas (para quien entra sin QR), con filtro Todos / Bares / Discotecas. 7 locales de ejemplo con nombres inventados; por ahora todos comparten el mismo menú.
- Rutas: `/[venue]` bienvenida, `/[venue]/menu`, `/[venue]/carrito`, `/[venue]/pedido` (el slug del local va en la URL del QR, ej. `/el-patio`).
- Datos de ejemplo en `src/lib/mock-data.ts`; se reemplazarán por consultas a Supabase sin cambiar las páginas.
- Carrito y pedido activo se guardan en `localStorage` del celular.
- El avance del estado del pedido está **simulado por tiempo** (10 s → preparando, 20 s → listo) hasta tener la vista de barra y Supabase Realtime.
- Tema oscuro único, tipografía Inter.
- **Marca visible: Traguix** (2026-12-17). El proyecto y el repositorio siguen llamándose `tap-order`. Paleta tomada del logo: fondo `#08060c`, morado principal `#9e52f6` (botones, precios, selección), degradado de acento coral `#eb4d69` → ámbar `#f19d45`; el verde queda solo para estados ("Abierto", "Listo"). Logo y favicon/íconos PWA en `public/brand/` y `src/app/` (icon.png, apple-icon.png, favicon.ico).
- Se quitó la referencia a mesa ("Mesa 08") del carrito: el MVP es solo recogida en barra (2026-12-17).
- La categoría "Para picar" se llama "Comida".
- Página `/cuenta` (2026-12-17): iniciar sesión y crear cuenta del cliente, solo frontend (valida con zod + react-hook-form, no guarda nada). Se entra desde "Ingresar" en la lista de locales. Pedir sin cuenta sigue siendo posible. **Cambia el alcance:** las cuentas de cliente estaban fuera del MVP; el usuario dará más contexto de la idea antes de conectarlo a Supabase Auth.
- Pendiente: el diseño no incluye nombre del cliente ni nota por producto (sí están en el MVP).

## Diseño final (rama `rediseno-final`, 2026-12-17)

Fuente: `docs/diseno/` (GUIA.md, capturas, tokens.css, logo). Se adaptó el proyecto existente, sin empezar de cero.

- **Estilo:** tokens de `docs/diseno/tokens.css` dentro de `globals.css` (fondo negro, superficie `#0D0D0D`, morado `#A94DFF`, rosa `#FF2F6D`, naranja `#FFAE1A`, radios 12/16 px, brillo solo en botón principal, número de pedido, tab activo y Escanear). Geist + Geist Mono. Textos de 16 px mínimo, controles de 48 px, tratando de **tú**. Precios con formato `Q45`.
- **Marca:** Traguix, con los SVG oficiales de `docs/diseno/logo/`.
- **Flujo del piloto:** Bienvenida con edad → Inicio (lista de locales, solo cambió el estilo) → Lugar `/[venue]` → Escanear `/escanear` → Menú `/[venue]/menu` → Producto `/[venue]/menu/[producto]` → Carrito → Estado del pedido (`recibido` naranja, `preparando` rosa, `listo` morado).
- **El QR lleva directo al menú** (`/[venue]/menu`). Escanear acepta la URL del QR o el código del local escrito a mano. Librería: `qr-scanner`. La cámara necesita HTTPS (o localhost).
- **Modificadores incluidos** (antes estaban fuera del MVP): grupos de opción única ("Ginebra") y múltiple ("Extras") con precio; el carrito guarda producto + opciones elegidas, y una nota para la barra.
- **Confirmación de edad:** quien indica ser menor no ve ni puede pedir productos con alcohol (`alcohol: true`) en ninguna pantalla. Hoy se guarda en el celular; **falta validarlo en el servidor**.
- **Barra inferior:** Inicio, Lugares, Escanear, Logros, Perfil. Lugares y Perfil muestran "Próximamente" (necesitan cuentas); Logros ya funciona con datos en el celular (ver "Logros: sellos por bebida").
- Se mantiene el botón "Log in" en los encabezados (no está en el diseño; pedido antes por el usuario).
- Se agregaron ilustraciones (íconos de línea) en las filas de productos y locales; la guía pide "sin imágenes", el usuario pidió incluirlas. Las fotos reales siguen pendientes.
- Los precios y totales se muestran calculados en el cliente; **en la app real se recalculan en el servidor**.

## Entrar al menú sin escanear (2026-12-17)

- El QR ya no es obligatorio: desde Inicio se **busca** el lugar (por nombre, tipo o zona, sin importar tildes), se abre su detalle y se toca **"Ver el menú"**. "Escanear" sigue como segunda opción.
- Cada local tiene un **menú de ejemplo propio** según su tipo (`menu` en `mock-data.ts`): bar & cocina, discoteca (con botellas y rondas), rooftop (vinos y para compartir), cervecería (artesanales con tamaño media pinta / pinta) y mezcalería.
- Un local **cerrado** muestra su menú, pero no deja pedir (sin "+", producto con "Cerrado ahora").
- Pendiente de decidir: ¿se permite pedir sin estar en el local? Hoy nada lo impide (el QR no se valida). Opciones: pedir solo tras escanear, o confirmar "Ya estoy en el local" antes de enviar.

## Estilo vidrio y transiciones (2026-12-18)

- **Barra inferior flotante de vidrio** (estilo iOS): cápsula translúcida con desenfoque, separada del borde. Vive en el layout raíz (`TabBar` en `layout.tsx`), así no se recrea al navegar y la píldora morada se desliza a la pestaña activa. Se oculta en Producto y Cuenta. Reemplaza el punto de 4 px del diseño original; las etiquetas bajan a 13 px para caber en la cápsula.
- **Transiciones entre páginas** con `<ViewTransition>` de React 19.3: avanzar desliza a la izquierda, regresar a la derecha, cambiar de pestaña hace fundido. El nombre del lugar y del producto "viajan" entre pantallas. Tipos en `src/lib/nav.ts` (`FORWARD`, `BACK`, `TAB`). El botón atrás del navegador no anima (limitación de React/Next).
- **Encabezados de vidrio**: fijos arriba, se vuelven translúcidos al hacer scroll; en Lugar y Producto aparece un título pequeño al centro.
- Tokens nuevos de vidrio en `globals.css` (`--vidrio`, `--vidrio-barra`, `--vidrio-borde`, `--desenfoque`...). Sin soporte de desenfoque o con "reducir transparencia", se usa fondo sólido. Con "reducir movimiento", no hay animaciones.
- Nota técnica: un contenedor con `view-transition-name` impide que el desenfoque vea la página de atrás; por eso el nombre va en la cápsula, no en `<nav>`.

## Logros: sellos por bebida (2026-12-19)

- **Un álbum por lugar:** cada bebida del menú tiene su propio sello (forma y color). La primera vez da el sello; repetirla suma a la cantidad (`×4`) y al récord total.
- **Cuándo se gana:** al tocar "Ya lo recogí". Los pedidos cancelados no cuentan. Se cuentan las unidades pedidas.
- **No dan sello ni suman:** la comida y lo que es para varias personas (`shared: true`: botellas, cubetazo, ronda de shots).
- **Comparar:** muestra qué ha tomado cada quien y su total, pero **ordena por sellos distintos, no por cantidad**. Se mantiene la regla de la guía ("no crees logros por cantidad de alcohol"): no hay premios por cantidad, y el agua y lo demás sin alcohol también dan sello.
- **Menores:** no ven sellos, totales ni comparaciones de bebidas con alcohol.
- **Hoy es solo frontend:** los sellos viven en `localStorage` y las personas para comparar son inventadas (`getFriends` en `mock-data.ts`).
- **Falta (Supabase):** cuentas; dar los sellos en el servidor cuando la barra marque "entregado"; amigos con aceptación de ambos, para que nadie vea el récord de un desconocido.

## Pendiente / para más adelante

- Decidir si el dinero va directo a cada local o pasa por la plataforma (consultar con contador).
- Facturación electrónica FEL (SAT) con un certificador autorizado.
- Notificaciones por WhatsApp o SMS (Twilio).
- Redis para caché si crece el tráfico.
- App nativa (React Native + Expo) si hace falta.

## Hoja de ruta

1. ✅ Stack definido
2. ✅ MVP definido
3. ⏭️ **Diseñar la base de datos (tablas en Supabase)** ← siguiente paso
4. 🟡 Diseñar las pantallas: vista del cliente diseñada en Figma (archivo "Tap-order") e implementada en el frontend con datos de ejemplo (2026-12-16); faltan barra y admin
5. 🟡 Montar el proyecto: Next.js, shadcn y Supabase ya instalados (2026-12-16); faltan login y multi-local
6. Flujo principal: pedido → barra en tiempo real → recoger
7. Prueba piloto en un local real (pago en barra)
8. Integrar pagos en línea (Recurrente)
