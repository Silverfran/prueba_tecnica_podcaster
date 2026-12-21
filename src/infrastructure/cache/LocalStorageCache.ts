import type { Cache } from './Cache';

interface CacheEntry {
  savedAt: number;
  value: unknown;
}

interface LocalStorageCacheOptions {
  ttlMs: number;
  /** Cambiar la version invalida todas las entradas que escribio una version anterior de la app. */
  namespace?: string;
  storage?: Storage;
  /** Reloj inyectable, para poder simular el paso del tiempo en los tests. */
  now?: () => number;
}

/**
 * Cache persistente en localStorage con caducidad por entrada.
 * Un fallo del almacenamiento (cuota llena, modo privado, datos corruptos) nunca rompe
 * la app: se registra como warning y se trata como si no hubiera cache.
 */
export class LocalStorageCache implements Cache {
  private readonly ttlMs: number;
  private readonly namespace: string;
  private readonly storage: Storage;
  private readonly now: () => number;

  constructor({ ttlMs, namespace = 'podcaster:v1', storage, now }: LocalStorageCacheOptions) {
    this.ttlMs = ttlMs;
    this.namespace = namespace;
    this.storage = storage ?? window.localStorage;
    this.now = now ?? Date.now;
  }

  get(key: string): unknown {
    const storageKey = this.storageKey(key);
    const raw = this.storage.getItem(storageKey);
    if (raw === null) return undefined;

    try {
      const entry = JSON.parse(raw) as CacheEntry;
      if (this.now() - entry.savedAt > this.ttlMs) {
        this.storage.removeItem(storageKey);
        return undefined;
      }
      return entry.value;
    } catch (error) {
      console.warn(`Discarding unreadable cache entry "${storageKey}"`, error);
      this.storage.removeItem(storageKey);
      return undefined;
    }
  }

  set(key: string, value: unknown): void {
    const entry: CacheEntry = { savedAt: this.now(), value };
    try {
      this.storage.setItem(this.storageKey(key), JSON.stringify(entry));
    } catch (error) {
      console.warn(`Could not write cache entry "${key}"`, error);
    }
  }

  private storageKey(key: string): string {
    return `${this.namespace}:${key}`;
  }
}
