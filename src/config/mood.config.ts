import { Mood } from "../enums";

export interface IMoodConfig {
  emoji: string;
  baseColor: string;
  label: string;
}

export const moodConfig: Record<Mood, IMoodConfig> = {
 [Mood.HAPPY]: {
    emoji: "😊",
    baseColor: "#F5C542", // warm yellow
    label: "Happy",
  },

  [Mood.CALM]: {
    emoji: "😌",
    baseColor: "#6EC6CA", // soft teal
    label: "Calm",
  },

  [Mood.FOCUSED]: {
    emoji: "🎯",
    baseColor: "#4A90E2", // clear blue
    label: "Focused",
  },

  [Mood.SAD]: {
    emoji: "😔",
    baseColor: "#5C6BC0", // muted indigo
    label: "Sad",
  },

  [Mood.ANXIOUS]: {
    emoji: "😰",
    baseColor: "#F2994A", // uneasy orange
    label: "Anxious",
  },

  [Mood.ANGRY]: {
    emoji: "😠",
    baseColor: "#EB5757", // strong red
    label: "Angry",
  },

  [Mood.TIRED]: {
    emoji: "😴",
    baseColor: "#9E9E9E", // neutral gray
    label: "Tired",
  },

  [Mood.GRATEFUL]: {
    emoji: "🙏",
    baseColor: "#27AE60", // grounded green
    label: "Grateful",
  },
};