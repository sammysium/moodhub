export interface IUserPreferences {
  customMoodColors: Record<string, string>;
  calmingRecommendations: string[];
}
 
export interface IUser {
  id: string;
  name: string;
  preferences?: IUserPreferences;
  createdAt: Date;
}
 