// /src/services/cacheManager.ts
// Cache Manager with Multi-Tier Storage:
// Tier 1: In-Memory Cache (ultra-fast access)
// Tier 2: IndexedDB (structured, high-volume offline storage)
// Tier 3: Supabase (remote cloud persistence)

const DB_NAME = 'BibliaIA_OfflineDB';
const DB_VERSION = 1;
const STORES = {
  BIBLE_TEXTS: 'bible_texts',
  STUDIES: 'studies',
  NOTES: 'notes',
  FAVORITES: 'favorites',
  AI_CONVERSATIONS: 'ai_conversations',
};

class IndexedDBClient {
  private dbPromise: Promise<IDBDatabase> | null = null;

  private getDB(): Promise<IDBDatabase> {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return Promise.reject(new Error('IndexedDB is not available in this environment'));
    }

    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve, reject) => {
        const request = window.indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;
          Object.values(STORES).forEach((storeName) => {
            if (!db.objectStoreNames.contains(storeName)) {
              db.createObjectStore(storeName, { keyPath: 'id' });
            }
          });
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }

    return this.dbPromise;
  }

  public async get<T>(storeName: string, id: string): Promise<T | null> {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result ? (req.result.data as T) : null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  public async getAll<T>(storeName: string): Promise<T[]> {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = req.result ? req.result.map((r: any) => r.data as T) : [];
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  public async put<T>(storeName: string, id: string, data: T): Promise<void> {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const req = store.put({ id, data, updatedAt: Date.now() });
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.warn('Failed to write to IndexedDB:', e);
    }
  }

  public async delete(storeName: string, id: string): Promise<void> {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const req = store.delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.warn('Failed to delete from IndexedDB:', e);
    }
  }
}

export class CacheManager {
  private static memoryCache = new Map<string, { value: any; expiry: number }>();
  private static idb = new IndexedDBClient();

  /**
   * Retrieves data through Tier 1 (Memory) -> Tier 2 (IndexedDB)
   */
  public static async get<T>(storeName: string, key: string): Promise<T | null> {
    const memKey = `${storeName}:${key}`;
    const memItem = this.memoryCache.get(memKey);
    if (memItem && memItem.expiry > Date.now()) {
      return memItem.value as T;
    }

    // Check IndexedDB
    const idbItem = await this.idb.get<T>(storeName, key);
    if (idbItem !== null) {
      // Warm up memory cache (5 minute TTL)
      this.memoryCache.set(memKey, { value: idbItem, expiry: Date.now() + 5 * 60 * 1000 });
      return idbItem;
    }

    return null;
  }

  /**
   * Writes data simultaneously to Tier 1 (Memory) and Tier 2 (IndexedDB)
   */
  public static async set<T>(storeName: string, key: string, data: T, memoryTtlMs: number = 5 * 60 * 1000): Promise<void> {
    const memKey = `${storeName}:${key}`;
    this.memoryCache.set(memKey, { value: data, expiry: Date.now() + memoryTtlMs });
    await this.idb.put(storeName, key, data);
  }

  /**
   * Clears specific key across caches
   */
  public static async remove(storeName: string, key: string): Promise<void> {
    const memKey = `${storeName}:${key}`;
    this.memoryCache.delete(memKey);
    await this.idb.delete(storeName, key);
  }

  public static getStores() {
    return STORES;
  }
}
