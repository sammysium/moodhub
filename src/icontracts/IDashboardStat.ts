import { Mood } from "../enums";

export interface IInsight {
  message: string;
  mood?: Mood;
}

export interface IDashboardStats {
  dominantMood: Mood | null;
  averageEnergy: number;
  totalEntries: number;
  period: "day" | "week" | "month";
  insights: IInsight[];
  moodBreakdown: Partial<Record<Mood, number>>;
}