// Pequeño "almacén" guardado en localStorage (en el celular del cliente).
// Se usa con useSyncExternalStore para que React se re-renderice al cambiar.

type Listener = () => void;

export function createLocalStore<T>(key: string, initial: T) {
  const listeners = new Set<Listener>();
  let cachedRaw: string | null = null;
  let cachedValue: T = initial;

  function read(): T {
    const raw = window.localStorage.getItem(key);
    if (raw === cachedRaw) return cachedValue; // misma referencia = no re-render
    cachedRaw = raw;
    try {
      cachedValue = raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      cachedValue = initial;
    }
    return cachedValue;
  }

  function write(value: T) {
    window.localStorage.setItem(key, JSON.stringify(value));
    listeners.forEach((l) => l());
  }

  function subscribe(listener: Listener) {
    listeners.add(listener);
    // Sincroniza si el cliente tiene la app abierta en otra pestaña.
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return {
    subscribe,
    getSnapshot: read,
    getServerSnapshot: () => initial,
    update(fn: (prev: T) => T) {
      write(fn(read()));
    },
  };
}
