import React, { createContext, useContext, useReducer } from "react";
import type { IMood, IUser } from "../icontracts";
import { addMood, editMoodNote, getMoodsByDateRange } from "../services/mood.service";
import  { Mood } from "../enums";


type Period = "day" | "week" | "month";

interface MoodState {
  entries: IMood[];
  period: Period;
  loading: boolean;
  error: string | null;
  userId: IUser | null;
  activeMood: Mood
}

type MoodAction =
  | { type: "SET_ENTRIES"; payload: IMood[] }
  | { type: "ADD_ENTRY"; payload: IMood }
  | { type: "EDIT_NOTE"; payload: { moodId: string; note: string } }
  | { type: "SET_PERIOD"; payload: Period }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_ACTIVE_MOOD"; payload: Mood }
  | { type: "SET_USER"; payload: IUser};

interface MoodContextType {
  state: MoodState;
  addEntry: (entry: Omit<IMood, "moodId" | "timestamp" | "updatedAt">) => Promise<void>;
  setUser: (user: IUser) => void;
  editNote: (moodId: string, note: string) => Promise<void>;
  setActiveMood: (mood: Mood) => void;
  setPeriod: (period: Period) => void;
  fetchEntries: (userId: string) => Promise<void>;
}

const initialState: MoodState = {
  entries: [],
  period: "day",
  loading: false,
  error: null,
  userId: null,
  activeMood: Mood.HAPPY
};

const moodReducer = (state: MoodState, action: MoodAction): MoodState => {
  switch (action.type) {
    case "SET_ENTRIES":
      return { ...state, entries: action.payload };
    case "ADD_ENTRY":
      return { ...state, entries: [action.payload, ...state.entries] };
    case "EDIT_NOTE":
      return {
        ...state,
        entries: state.entries.map((entry) =>
          entry.moodId === action.payload.moodId
            ? { ...entry, note: action.payload.note, updatedAt: new Date() }
            : entry
        ),
      };
    case "SET_PERIOD":
      return { ...state, period: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SET_USER":
      return {...state, userId: action.payload};
    case "SET_ACTIVE_MOOD":
      return {...state, activeMood: action.payload};
    default:
      return state;
  }
};

const MoodContext = createContext<MoodContextType | null>(null);

export const MoodProvider: React.FC<{children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(moodReducer, initialState);

  const getDateRange = (period: Period): { from: Date; to: Date } => {
    const now = new Date();
    const to = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    let from: Date;

    switch (period) {
      case "week":
        from = new Date(now);
        from.setDate(now.getDate() - 6);
        from.setHours(0, 0, 0, 0);
        break;
      case "month":
        from = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
        break;
      default:
        from = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
    }

    return { from, to };
  };

  const fetchEntries = async (uid: string) => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });
    try {
      const { from, to } = getDateRange(state.period);
      const entries = await getMoodsByDateRange(uid, from, to);
      const sorted = entries.sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      dispatch({ type: "SET_ENTRIES", payload: sorted });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: "Failed to load mood entries." });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const addEntry = async (entry: Omit<IMood, "moodId" | "timestamp" | "updatedAt">) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const newEntry = await addMood(entry);
      dispatch({ type: "ADD_ENTRY", payload: newEntry });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: "Failed to add mood entry." });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const editNote = async (moodId: string, note: string) => {
    try {
      await editMoodNote(moodId, note);
      dispatch({ type: "EDIT_NOTE", payload: { moodId, note } });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: "Failed to update note." });
    }
  };

  const setPeriod = (period: Period) => {
    dispatch({ type: "SET_PERIOD", payload: period });
  };

  const setUser = (user: IUser) => { 
    dispatch({ type: "SET_USER", payload: user });
  }

    const setActiveMood = (mood: Mood) => { 
    dispatch({ type: "SET_ACTIVE_MOOD", payload: mood });
  }



  return (
    <MoodContext.Provider value={{ state, addEntry, editNote, setPeriod, fetchEntries, setUser, setActiveMood }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = (): MoodContextType => {
  const context = useContext(MoodContext);
  if (!context) throw new Error("useMood must be used within a MoodProvider");
  return context;
};