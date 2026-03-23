export const EnergyLevel = {
  BARELY_THERE: "barely_there",
  LOW: "low",
  NEUTRAL: "neutral",
  HIGH: "high",
  INTENSE: "intense",
} as const;

export type EnergyLevel = (typeof EnergyLevel)[keyof typeof EnergyLevel];