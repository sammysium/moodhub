import { Mood, EnergyLevel } from "../enums/index";

 
export interface IMood {
  moodId: string;
  userId: string;
  energy?: EnergyLevel;
  note?: string;
  mood: Mood;
  timestamp: Date;
  updatedAt?: Date;
}
 