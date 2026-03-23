export const Mood  = {
  HAPPY : "happy",
  CALM : "calm",
  FOCUSED : "focused",
  SAD : "sad",
  ANXIOUS : "anxious",
  ANGRY : "angry",
  TIRED : "tired",
  GRATEFUL : "grateful",
} as const;

export type Mood = (typeof Mood)[keyof typeof Mood];
 