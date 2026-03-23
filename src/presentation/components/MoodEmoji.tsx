import React from "react";
import { Mood } from "../../enums";
import { moodConfig } from "../../config/mood.config";

interface IProps {
  mood: Mood;
  selected?: boolean;
  onClick?: (mood: Mood) => void;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { emoji: "text-xl", label: "text-xs", padding: "p-2" },
  md: { emoji: "text-2xl", label: "text-xs", padding: "p-3" },
  lg: { emoji: "text-4xl", label: "text-sm", padding: "p-4" },
};

const MoodEmoji: React.FC<IProps> = ({ mood, selected = false, onClick, size = "md" }) => {
  const config = moodConfig[mood];
  const sizes = sizeMap[size];

  return (
    <button
      onClick={() => onClick?.(mood)}
      className={`flex flex-col items-center gap-1.5 ${sizes.padding} rounded-2xl border transition-all duration-150 active:scale-95 ${
        selected
          ? "border-orange-300 bg-orange-50 shadow-sm"
          : "border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-white"
      }`}
    >
      <span className={sizes.emoji}>{config.emoji}</span>
      <span className={`${sizes.label} font-medium capitalize ${selected ? "text-orange-500" : "text-gray-400"}`}>
        {config.label}
      </span>
    </button>
  );
};

export default MoodEmoji;