
import type { Mood } from "../enums";
 
export interface IRecommendation {
  id: string;
  moodId: Mood;
  message: string;
  type: string;
}
 