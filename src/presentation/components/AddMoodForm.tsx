import React, { useState } from "react";
import { Mood, EnergyLevel } from "../../enums";
import type { IMood } from "../../icontracts";
import MoodEmoji from "./MoodEmoji";
import { useMood } from "../../store/mood.context";


interface IProps {
    onSubmit: (entry: Omit<IMood, "moodId" | "timestamp" | "updatedAt">) => void;
    userId: string;
}

const placeholders = [
    "Let your chest out...",
    "Talk it out...",
    "What's going on?",
    "Tell me everything...",
    "I'm listening...",
    "What's on your mind?",
    "Word it al out"
];

const randomPlaceholder = () => placeholders[Math.floor(Math.random() * placeholders.length)];

const AddMoodForm: React.FC<IProps> = ({ onSubmit, userId }) => {
    const { setActiveMood, state } = useMood()
    const activeMood = state.activeMood
    const [isVery, setIsVery] = useState(false);
    const [note, setNote] = useState("")
    const [placeHolder] = useState(randomPlaceholder)

    const moods = Object.values(Mood) as Mood[];

    const handleSubmit = () => {
        if (!activeMood) return;

        onSubmit({
            userId,
            mood: activeMood,
            energy: isVery ? EnergyLevel.INTENSE : EnergyLevel.NEUTRAL,
            note
        });
    };

    return (
        <div>

            <label className="flex items-center gap-3 mb-6 cursor-pointer select-none w-fit">
                <input
                    type="checkbox"
                    checked={isVery}
                    onChange={(e) => setIsVery(e.target.checked)}
                    className="w-4 h-4 accent-orange-400 cursor-pointer"
                />
                <span className="text-sm text-gray-500">
                    I am{" "}
                    <span className={`font-medium transition-colors ${isVery ? "text-orange-400" : "text-gray-400"}`}>
                        very
                    </span>{" "}
                    {activeMood ? (
                        <span className="font-medium text-gray-700 capitalize">{activeMood}</span>
                    ) : (
                        <span className="text-gray-300">...</span>
                    )}
                </span>
            </label>

            {/* mood grid */}
            <div className="grid grid-cols-4 gap-3 mb-6">
                {moods.map((mood) => {
                    return (
                        <MoodEmoji key={mood} mood={mood} onClick={(mood) => setActiveMood(mood)} />
                    );
                })}
            </div>

            <div className="grid mb-6">
                <label>{placeHolder}</label>
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={placeHolder}
                    rows={3}
                    className="w-full px-4 py-3 rounded-2xl border border-black-300"
                />

            </div>



            {/* submit */}
            <button
                onClick={handleSubmit}
                disabled={!activeMood}
                className="w-full py-3 rounded-2xl text-sm font-medium transition-all duration-150 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed bg-orange-400 hover:bg-orange-500 text-white"
            >
                Record 📝
            </button>
        </div>
    );
};

export default AddMoodForm;