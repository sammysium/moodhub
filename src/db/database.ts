import type { IMood } from "../icontracts";

//
const DB_NAME = import.meta.env.VITE_DB_NAME || "moodhub";
const DB_VERSION =  import.meta.env.VITE_DB_VERSION ? parseInt(import.meta.env.VITE_DB_VERSION) : 1;

export const STORES = {
  MOODS: "moods"
} as const;

let db: IDBDatabase | null = null;

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (db) return resolve(db);

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      if (!database.objectStoreNames.contains(STORES.USERS)) {
        database.createObjectStore(STORES.USERS, { keyPath: "id" });
      }

      if (!database.objectStoreNames.contains(STORES.MOODS)) {
        const moodStore = database.createObjectStore(STORES.MOODS, {
          keyPath: "moodId",
        });
        moodStore.createIndex("userId", "userId", { unique: false });
        moodStore.createIndex("timestamp", "timestamp", { unique: false });
        moodStore.createIndex("mood", "mood", { unique: false });
      }
    };

    request.onsuccess = (event) => {
      db = (event.target as IDBOpenDBRequest).result;
      resolve(db);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
};

export const getDB = async (): Promise<IDBDatabase> => {
  if (db) return db;
  return await initDB();
};

export const withStore = async (
  storeName: string,
  mode: IDBTransactionMode,
  callback: (store: IDBObjectStore) => IDBRequest
): Promise<IMood> => {
  const database = await getDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const request = callback(store);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};