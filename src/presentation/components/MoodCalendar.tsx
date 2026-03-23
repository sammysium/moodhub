import React from "react";
import { Mood } from "../../enums";
import { getMoodEmoji } from "../../utils/color.utils";
import type { IMood } from "../../icontracts";

interface IProps {
  entries: IMood[];
  onDayClick: (date: Date) => void;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDominantMood = (entries: IMood[]): Mood | null => {
  if (!entries.length) return null;
  const counts: Partial<Record<Mood, number>> = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1]! - a[1]!)[0][0] as Mood;
};

const MoodCalendar: React.FC<IProps> = ({ entries, onDayClick }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const monthName = now.toLocaleString("default", { month: "long", year: "numeric" });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();

  const entriesByDay: Record<number, IMood[]> = {};
  entries.forEach((entry) => {
    const d = new Date(entry.timestamp);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      if (!entriesByDay[day]) entriesByDay[day] = [];
      entriesByDay[day].push(entry);
    }
  });

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5">
      <p className="text-sm font-medium text-gray-500 mb-4">{monthName}</p>

      {/* day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs text-gray-300 font-medium py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;

          const dayEntries = entriesByDay[day] ?? [];
          const dominant = getDominantMood(dayEntries);
          const isToday = day === today;
          const isFuture = day > today;

          return (
            <button
              key={day}
              onClick={() => !isFuture && onDayClick(new Date(year, month, day))}
              disabled={isFuture}
              className={`flex flex-col items-center gap-0.5 py-1.5 rounded-2xl transition-all duration-150 ${isToday
                  ? "bg-orange-50 border border-orange-200"
                  : "hover:bg-gray-50"
                } ${isFuture ? "opacity-25 cursor-default" : "cursor-pointer"}`}
            >

              <span className={`text-xs ${isToday ? "text-orange-400 font-semibold" : "text-gray-400"}`}>
                {day}
              </span>


              <span className="text-base leading-none">
                {dominant ? getMoodEmoji(dominant) : "·"}
              </span>

               {dominant && <span className="text-xs text-gray-400 whitespace-nowrap">
                  {dominant}
                </span>}

            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MoodCalendar;