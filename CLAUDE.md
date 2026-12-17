# Tap Order

PWA de pedidos por QR para bares, restaurantes y discotecas en Guatemala (multi-local, GTQ). El cliente pide desde el celular y recoge en la barra.

Responder siempre en español.

Las decisiones del proyecto, el stack y la hoja de ruta están en @docs/decisiones.md. Leerlo antes de proponer herramientas o cambios de arquitectura, y actualizarlo cuando se tome una decisión nueva.

Resumen del stack: Next.js + TypeScript, Tailwind + shadcn/ui, Supabase (PostgreSQL, Auth, Realtime, Storage, RLS por `venue_id`), pagos con Recurrente, PWA en Vercel. Las tablas se crean desde el panel de Supabase, no con un ORM.
