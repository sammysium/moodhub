import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Mood, EnergyLevel } from "../../enums";
import { getMoodColors, getMoodEmoji, getMoodLabel } from "../../utils/color.utils";
import type { IMood } from "../../icontracts";

interface IProps {
  entries: IMood[];
  date: Date;
}

interface IChartData {
  hour: string;
  energy: number;
  dominant: Mood | null;
  emoji: string;
  count: number;
}

const energyToNumber = (energy?: EnergyLevel): number => {
  const map: Record<EnergyLevel, number> = {
    barely_there: 1,
    low: 2,
    neutral: 3,
    high: 4,
    intense: 5,
  };
  return energy ? (map[energy] ?? 3) : 3;
};

const getDominantMood = (entries: IMood[]): Mood | null => {
  if (!entries.length) return null;
  const counts: Partial<Record<Mood, number>> = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1]! - a[1]!)[0][0] as Mood;
};

const formatHour = (h: number) => {
  if (h === 0) return "12am";
  if (h < 12) return `${h}am`;
  if (h === 12) return "12pm";
  return `${h - 12}pm`;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    const d: IChartData = payload[0].payload;
    if (!d.dominant) return null;
    return (
      <div className="bg-white border border-gray-100 rounded-2xl px-3 py-2 shadow-sm text-xs text-gray-600">
        <p className="font-medium">{d.emoji} {getMoodLabel(d.dominant)}</p>
        <p className="text-gray-400">{d.count} {d.count === 1 ? "entry" : "entries"} at {d.hour}</p>
      </div>
    );
  }
  return null;
};

const MoodHourlySeries: React.FC<IProps> = ({ entries, date }) => {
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

  const activeHours = Object.keys(entriesByHour).map(Number).sort((a, b) => a - b);

  if (!activeHours.length) return null;

  const data: IChartData[] = activeHours.map((hour) => {
    const hourEntries = entriesByHour[hour];
    const dominant = getDominantMood(hourEntries);
    const avgEnergy =
      hourEntries.reduce((sum, e) => sum + energyToNumber(e.energy), 0) / hourEntries.length;

    return {
      hour: formatHour(hour),
      energy: Math.round(avgEnergy * 10) / 10,
      dominant,
      emoji: dominant ? getMoodEmoji(dominant) : "·",
      count: hourEntries.length,
    };
  });

  const overallDominant = getDominantMood(entries.filter((e) => {
    const d = new Date(e.timestamp);
    return (
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  }));

  const colors = overallDominant ? getMoodColors(overallDominant) : getMoodColors(Mood.CALM);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 mt-4">
      <p className="text-sm font-medium text-gray-500 mb-1">Energy through the day</p>
      <p className="text-xs text-gray-300 mb-4">Average energy level per hour</p>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="timeSeriesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.base} stopOpacity={0.25} />
              <stop offset="95%" stopColor={colors.base} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis hide domain={[0, 6]} />
          <ReferenceLine y={3} stroke="#e5e7eb" strokeDasharray="4 4" />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: colors.border, strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="energy"
            stroke={colors.base}
            strokeWidth={2.5}
            fill="url(#timeSeriesGradient)"
            dot={{ fill: colors.base, strokeWidth: 0, r: 5 }}
            activeDot={{ fill: colors.base, strokeWidth: 2, stroke: "#fff", r: 7 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex justify-between mt-3 px-1">
        <span className="text-xs text-gray-300">low energy</span>
        <span className="text-xs text-gray-300">high energy</span>
      </div>
    </div>
  );
};

export default MoodHourlySeries;