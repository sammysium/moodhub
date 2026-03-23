import { v4 as uuidv4 } from "uuid";
import type { IMood } from "../icontracts";
import { getDB, STORES } from "../db/database";
import { Mood } from "../enums";

export const addMood = async (entry: Omit<IMood, "moodId" | "timestamp" | "updatedAt">): Promise<IMood> => {
  const db = await getDB();

  const mood: IMood = {
    ...entry,
    moodId: uuidv4(),
    timestamp: new Date(),
  };

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.MOODS, "readwrite");
    const store = transaction.objectStore(STORES.MOODS);
    const request = store.add(mood);

    request.onsuccess = () => resolve(mood);
    request.onerror = () => reject(request.error);
  });
};

export const editMoodNote = async (moodId: string, note: string): Promise<IMood> => {
  const db = await getDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.MOODS, "readwrite");
    const store = transaction.objectStore(STORES.MOODS);
    const getRequest = store.get(moodId);

    getRequest.onsuccess = () => {
      const existing: IMood = getRequest.result;

      if (!existing) return reject(new Error("Mood entry not found"));

      const updated: IMood = {
        ...existing,
        note,
        updatedAt: new Date(),
      };

      const putRequest = store.put(updated);
      putRequest.onsuccess = () => resolve(updated);
      putRequest.onerror = () => reject(putRequest.error);
    };

    getRequest.onerror = () => reject(getRequest.error);
  });
};

export const getMoodsByUserId = async (userId: string): Promise<IMood[]> => {
  const db = await getDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.MOODS, "readonly");
    const store = transaction.objectStore(STORES.MOODS);
    const index = store.index("userId");
    const request = index.getAll(userId);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getMoodsByDateRange = async (
  userId: string,
  from: Date,
  to: Date
): Promise<IMood[]> => {
  const moods = await getMoodsByUserId(userId);
  return moods.filter((entry) => {
    const ts = new Date(entry.timestamp);
    return ts >= from && ts <= to;
  });
};

export const getMoodsByType = async (
  userId: string,
  mood: Mood
): Promise<IMood[]> => {
  const moods = await getMoodsByUserId(userId);
  return moods.filter((entry) => entry.mood === mood);
};

export const getTodaysMoods = async (userId: string): Promise<IMood[]> => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
  return getMoodsByDateRange(userId, startOfDay, endOfDay);
};