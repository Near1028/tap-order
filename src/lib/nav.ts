// Tipos de transición entre páginas (ver globals.css y page-transition.tsx).
// Se pasan a <Link transitionTypes={...}> o a router.push(url, { transitionTypes }).
export const FORWARD = ["nav-forward"]; // avanzar: entra desde la derecha
export const BACK = ["nav-back"]; // regresar: entra desde la izquierda
export const TAB = ["nav-tab"]; // cambiar de pestaña: fundido
