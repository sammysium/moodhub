import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { IDashboardStats } from "../../icontracts";
import { Mood } from "../../enums";
import { getMoodColors, getMoodEmoji, getMoodLabel } from "../../utils/color.utils";

interface IProps {
  stats: IDashboardStats;
}

interface IChartData {
  mood: Mood;
  count: number;
  color: string;
  emoji: string;
  label: string;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    const d: IChartData = payload[0].payload;
    return (
      <div className="bg-white border border-gray-100 rounded-2xl px-3 py-2 shadow-sm text-xs text-gray-600">
        {d.emoji} {d.label} — {d.count} {d.count === 1 ? "time" : "times"}
      </div>
    );
  }
  return null;
};

const CustomTick = ({ x, y, payload }: any) => {
  const mood = payload.value as Mood;
  return (
    <text x={x} y={y + 16} textAnchor="middle" fontSize={18}>
      {getMoodEmoji(mood)} - {mood}
    </text>
  );
};

const MoodBarChart: React.FC<IProps> = ({ stats }) => {
  const data: IChartData[] = (Object.keys(stats.moodBreakdown) as Mood[]).map((mood) => ({
    mood,
    count: stats.moodBreakdown[mood] ?? 0,
    color: getMoodColors(mood).base,
    emoji: getMoodEmoji(mood),
    label: getMoodLabel(mood),
  }));

  if (!data.length) return null;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 mt-4">
      <p className="text-sm font-medium text-gray-500 mb-1">
        {stats.period === "month" ? "This month in review" : "Today in review"}
      </p>
      <p className="text-xs text-gray-300 mb-4">How often you felt each way</p>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barCategoryGap="30%">
          <XAxis
            dataKey="mood"
            tick={<CustomTick />}
            axisLine={false}
            tickLine={false}
            height={40}
          />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.mood} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MoodBarChart;