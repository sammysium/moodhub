import { useMemo } from "react";
import type { IMood, IDashboardStats, IInsight } from "../icontracts";
import { Mood, EnergyLevel } from "../enums";
import { getMoodLabel } from "../utils/color.utils";

const energyToNumber = (energy: EnergyLevel): number => {
  const map: Record<EnergyLevel, number> = {
    barely_there: 1,
    low: 2,
    neutral: 3,
    high: 4,
    intense: 5,
  };
  return map[energy] ?? 3;
};

const getDominantMood = (entries: IMood[]): Mood | null => {
  if (!entries.length) return null;
  const counts: Partial<Record<Mood, number>> = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1]! - a[1]!)[0][0] as Mood;
};

const generateInsights = (
  entries: IMood[],
  dominantMood: Mood | null,
  period: "day" | "week" | "month"
): IInsight[] => {
  const insights: IInsight[] = [];

  if (!entries.length) {
    insights.push({ message: "No moods logged yet. How are you feeling?" });
    return insights;
  }

  if (dominantMood) {
    const label = getMoodLabel(dominantMood).toLowerCase();
    const periodLabel = period === "day" ? "today" : `this ${period}`;
    insights.push({
      message: `You've been mostly ${label} ${periodLabel}.`,
      mood: dominantMood,
    });
  }

  const moodCounts: Partial<Record<Mood, number>> = {};
  entries.forEach((e) => {
    moodCounts[e.mood] = (moodCounts[e.mood] ?? 0) + 1;
  });

  const negativeMoods = [Mood.SAD, Mood.ANGRY, Mood.ANXIOUS, Mood.TIRED];
  const positiveMoods = [Mood.HAPPY, Mood.CALM, Mood.FOCUSED, Mood.GRATEFUL];

  const negativeCount = negativeMoods.reduce((sum, m) => sum + (moodCounts[m] ?? 0), 0);
  const positiveCount = positiveMoods.reduce((sum, m) => sum + (moodCounts[m] ?? 0), 0);

  if (negativeCount > positiveCount && negativeCount > 2) {
    insights.push({ message: "Rough patch. Be kind to yourself. 🤍" });
  } else if (positiveCount > negativeCount && positiveCount > 2) {
    insights.push({ message: "You're doing well. Keep that energy. ✨" });
  }

  const intenseEntries = entries.filter((e) => e.energy === EnergyLevel.INTENSE);
  if (intenseEntries.length >= 2) {
    insights.push({
      message: `You felt things intensely ${intenseEntries.length} times. That takes a lot out of you.`,
    });
  }

  if (period === "month" && entries.length >= 10) {
    const byDay: Record<number, IMood[]> = {};
    entries.forEach((e) => {
      const day = new Date(e.timestamp).getDay();
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(e);
    });

    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const hardestDay = Object.entries(byDay)
      .map(([day, dayEntries]) => {
        const negCount = dayEntries.filter((e) => negativeMoods.includes(e.mood)).length;
        return { day: parseInt(day), negCount };
      })
      .sort((a, b) => b.negCount - a.negCount)[0];

    if (hardestDay && hardestDay.negCount > 1) {
      insights.push({
        message: `${dayNames[hardestDay.day]}s seem to be tough for you.`,
      });
    }
  }

  return insights;
};

export const useDashboardStats = (
  entries: IMood[],
  period: "day" | "week" | "month"
): IDashboardStats => {
  return useMemo(() => {
    const dominantMood = getDominantMood(entries);

    const averageEnergy =
      entries.length > 0
        ? Math.round(
            (entries.reduce((sum, e) => sum + energyToNumber(e.energy ?? EnergyLevel.NEUTRAL), 0) /
              entries.length) *
              10
          ) / 10
        : 0;

    const insights = generateInsights(entries, dominantMood, period);

    const moodBreakdown: Partial<Record<Mood, number>> = {};
    entries.forEach((e) => {
      moodBreakdown[e.mood] = (moodBreakdown[e.mood] ?? 0) + 1;
    });

    return {
      dominantMood,
      averageEnergy,
      totalEntries: entries.length,
      period,
      insights,
      moodBreakdown,
    };
  }, [entries, period]);
};