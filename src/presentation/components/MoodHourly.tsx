import React from "react";
import { Mood } from "../../enums";
import { getMoodEmoji } from "../../utils/color.utils";
import type { IMood } from "../../icontracts";

interface IProps {
  entries: IMood[];
  date: Date;
}

const getDominantMood = (entries: IMood[]): Mood | null => {
  if (!entries.length) return null;
  const counts: Partial<Record<Mood, number>> = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1]! - a[1]!)[0][0] as Mood;
};

const MoodHourly: React.FC<IProps> = ({ entries, date }) => {
  const dateLabel = date.toLocaleDateString("default", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const entriesByHour: Record<number, IMood[]> = {};
  entries.forEach((entry) => {
    const d = new Date(entry.timestamp);
    const sameDay =
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate();

    if (sameDay) {
      const hour = d.getHours();
      if (!entriesByHour[hour]) entriesByHour[hour] = [];
      entriesByHour[hour].push(entry);
    }
  });

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const activeHours = hours.filter((h) => entriesByHour[h]?.length);

  const formatHour = (h: number) => {
    if (h === 0) return "12 AM";
    if (h < 12) return `${h} AM`;
    if (h === 12) return "12 PM";
    return `${h - 12} PM`;
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5">
      <p className="text-sm font-medium text-gray-500 mb-4">{dateLabel}</p>

      {activeHours.length === 0 ? (
        <p className="text-sm text-gray-300 text-center py-6">No moods logged yet today</p>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {activeHours.map((hour) => {
            const dominant = getDominantMood(entriesByHour[hour]);
            return (
              <div key={hour} className="flex flex-col items-center gap-1.5 min-w-[52px]">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl">
                  {dominant ? getMoodEmoji(dominant) : "·"}
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {formatHour(hour)}
                </span>
                {dominant && <span className="text-xs text-gray-400 whitespace-nowrap">
                  {dominant}
                </span>}
                  
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MoodHourly;