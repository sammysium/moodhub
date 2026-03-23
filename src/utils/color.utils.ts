import tinycolor from "tinycolor2";
import { Mood } from "../enums";
import { moodConfig } from "../config/mood.config";

export interface IMoodColors {
  base: string;
  background: string;
  foreground: string;
  border: string;
}

export const getMoodColors = (mood: Mood): IMoodColors => {
  const base = moodConfig[mood].baseColor;
  const color = tinycolor(base);

return {
  base,
  background: color.lighten(15).desaturate(5).toHexString(),
  foreground: color.darken(30).saturate(10).toHexString(),
  border: color.lighten(5).toHexString(),
};
};

export const getMoodEmoji = (mood: Mood): string => {
  return moodConfig[mood].emoji;
};

export const getMoodLabel = (mood: Mood): string => {
  return moodConfig[mood].label;
};