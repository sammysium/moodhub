import React, { useEffect, useState, useRef } from "react";
import Modal from "../components/Modal";

// fake data to fill it with.
const news = [
  {
    id: 1,
    category: "Technology",
    headline: "AI models are now capable of predicting weather patterns with 94% accuracy",
    source: "Tech Daily",
    time: "2m ago",
  },
  {
    id: 2,
    category: "Health",
    headline: "New study finds that short walks after meals significantly improve focus",
    source: "Wellness Weekly",
    time: "15m ago",
  },
  {
    id: 3,
    category: "Science",
    headline: "Researchers discover a new deep-sea species glowing in three distinct colors",
    source: "Science Now",
    time: "34m ago",
  },
  {
    id: 4,
    category: "World",
    headline: "Global renewable energy capacity hits record high for third year running",
    source: "Global Post",
    time: "1h ago",
  },
  {
    id: 5,
    category: "Business",
    headline: "Remote work continues to rise as companies report higher productivity scores",
    source: "Biz Insider",
    time: "1h ago",
  },
  {
    id: 6,
    category: "Culture",
    headline: "A small café in Tokyo just became the most visited spot on the internet",
    source: "Trend Watch",
    time: "2h ago",
  },
];

const UNLOCK_PIN = import.meta.env.VITE_PIN || "7890";

interface IProps {
  onUnlock: () => void;
}

const LockScreen: React.FC<IProps> = ({ onUnlock }) => {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const pinInputRef = useRef<HTMLInputElement>(null);
 
  useEffect(() => {
    document.documentElement.requestFullscreen?.();
 
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === "U") {
        setPinModalOpen(true);
      }
    };
 
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (document.fullscreenElement) {
        document.exitFullscreen?.();
      }
    };
  }, []);
 
  useEffect(() => {
    if (pinModalOpen) {
      setTimeout(() => pinInputRef.current?.focus(), 100);
    } else {
      setPin("");
      setError(false);
    }
  }, [pinModalOpen]);
 
  const handlePinSubmit = () => {
    if (pin === UNLOCK_PIN) {
      setPinModalOpen(false);
      onUnlock();
    } else {
      setError(true);
      setPin("");
      setTimeout(() => setError(false), 1000);
    }
  };
 
  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateString = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
 
  return (
    <div className="fixed inset-0 z-[9999] bg-gray-900 flex flex-col items-center justify-start overflow-hidden select-none">
 
      {/* time and date */}
      <div className="mt-16 text-center mb-12">
        <p className="text-7xl font-thin text-white tracking-tight">{timeString}</p>
        <p className="text-sm text-gray-400 mt-2">{dateString}</p>
      </div>
 
      {/* news feed */}
      <div className="w-full max-w-lg px-4 space-y-3 overflow-y-auto max-h-[55vh]">
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-orange-400 font-medium">{item.category}</span>
              <span className="text-xs text-gray-500">{item.time}</span>
            </div>
            <p className="text-sm text-gray-200 leading-snug">{item.headline}</p>
            <p className="text-xs text-gray-500 mt-1">{item.source}</p>
          </div>
        ))}
      </div>

 
      {/* pin modal */}
      <Modal
        isOpen={pinModalOpen}
        onClose={() => setPinModalOpen(false)}
        title="Welcome back 👋"
        subtitle="Enter your PIN to unlock"
      >
        <div>
          <input
            ref={pinInputRef}
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
            maxLength={4}
            placeholder="••••"
            className={`w-full px-4 py-3 rounded-2xl border text-center text-lg tracking-widest bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 transition mb-4 ${
              error
                ? "border-red-300 focus:ring-red-100 bg-red-50"
                : "border-gray-300 focus:ring-orange-100 focus:border-orange-200"
            }`}
          />
          {error && (
            <p className="text-xs text-red-400 text-center mb-4">Wrong PIN. Try again.</p>
          )}
          <button
            onClick={handlePinSubmit}
            className="w-full py-3 rounded-2xl text-sm font-medium bg-orange-400 hover:bg-orange-500 active:scale-95 text-white transition-all duration-150"
          >
            Unlock
          </button>
        </div>
      </Modal>
 
    </div>
  );
};
 
export default LockScreen;