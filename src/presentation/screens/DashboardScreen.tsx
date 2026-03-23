import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMood } from "../../store/mood.context";
import { getUserFromCookie } from "../../services/user.service";
import Modal from "../components/Modal";
import AddMoodForm from "../components/AddMoodForm";
import { getMoodColors } from "../../utils/color.utils";
import LockScreen from "./LockScreen";
import Toast from "../components/Toast";

import MoodCalendar from "../components/MoodCalendar";
import MoodHourly from "../components/MoodHourly";
import { greeting } from "../../utils/user.utils";
import MoodBarChart from "../components/MoodBarChart";
import { useDashboardStats } from "../../hooks/useDashboardStats";
import MoodHourlySeries from "../components/MoodHourlySeries";

type DashboardView = "month" | "day" | "monthly_totals";

interface IProps { }

const DashboardScreen: React.FC<IProps> = () => {
  const navigate = useNavigate();
  const { state, fetchEntries, addEntry } = useMood();
  const [view, setView] = useState<DashboardView>("month");
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());
  const [addNewMoodModalOpen, setAddNewMoodModalOpen] = useState(false);
  const [lockScreen, setLockScreen] = useState(false)
  const [showUnlockMessage, setUnlockMessage] = useState(false)

    const stats = useDashboardStats(state.entries, view === "month" ? "month" : "day");


  const bgColor = state.activeMood ? getMoodColors(state.activeMood).background : "#f9fafb"

  useEffect(() => {
    if (!state.userId?.id) {
      navigate("/login")
      return
    }
    const user = getUserFromCookie();
    if (user) fetchEntries(user.id);
  }, [state.period]);

  const handleLock = () => {
    setLockScreen(true)
    setUnlockMessage(true)
  };

  const handleAddMood = async (entry: Parameters<typeof addEntry>[0]) => {
    await addEntry(entry);
    setAddNewMoodModalOpen(false);
  };

  const handleDayClick = (date: Date) => {
    setSelectedDay(date);
    setView("day");
  };


  return (
    <div className="min-h-screen bg-gray-50 relative transition-colors p-8"
      style={{ backgroundColor: bgColor }}
    >

      {/* dashboard content placeholder */}
      <div className="p-2">
        <h1 className="text-xl font-semibold text-gray-700">{greeting()} 👋</h1>
        <p className="text-sm text-gray-400 mt-1">Here's how you've been feeling</p>
      </div>

      <div className="flex gap-2 mb-6 bg-white border border-gray-100 rounded-2xl p-1 w-fit">
        <button
          onClick={() => setView("month")}
          className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-150 ${view === "month"
              ? "bg-orange-400 text-white shadow-sm"
              : "text-gray-400 hover:text-gray-600"
            }`}
        >
          Monthly Calendar
        </button>
        <button
          onClick={() => setView("day")}
          className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-150 ${view === "day"
              ? "bg-orange-400 text-white shadow-sm"
              : "text-gray-400 hover:text-gray-600"
            }`}
        >
          Today
        </button>

        <button
          onClick={() => setView("monthly_totals")}
          className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-150 ${view === "monthly_totals"
              ? "bg-orange-400 text-white shadow-sm"
              : "text-gray-400 hover:text-gray-600"
            }`}
        >
          Monthly Bar Chart
        </button>

      </div>

      {view === "month" &&
        <MoodCalendar entries={state.entries} onDayClick={handleDayClick} />
      }

      {view === "day" &&<>
      <MoodHourly entries={state.entries} date={selectedDay} />
      <MoodHourlySeries entries={state.entries} date={selectedDay}/>
      </>
        
      }

        {view === "monthly_totals" &&
        <MoodBarChart stats={stats}  />
      }

      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <button
          onClick={() => setAddNewMoodModalOpen(true)}
          className="w-12 h-12 rounded-full bg-orange-400 hover:bg-orange-500 active:scale-95 text-white shadow-lg flex items-center justify-center transition-all duration-150"
          title="Log mood"
        >
          <span className="text-xl leading-none">+</span>
        </button>

        <button
          onClick={handleLock}
          className="w-12 h-12 rounded-full bg-white hover:bg-gray-50 active:scale-95 text-gray-400 hover:text-gray-600 border border-gray-200 shadow-lg flex items-center justify-center transition-all duration-150"
          title="Lock screen"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

        </button>
      </div>


      {addNewMoodModalOpen && (
        <Modal
          title={`Hi ${state.userId?.name}`}
          subtitle="How are you feeling?"
          isOpen={addNewMoodModalOpen} onClose={() => setAddNewMoodModalOpen(false)}>
          <AddMoodForm
            userId={state.userId?.id!!}
            onSubmit={handleAddMood}
          />
        </Modal>

      )}

      {showUnlockMessage && <Toast type="success" onClose={() => setUnlockMessage(false)} message="Unlock with Shift + U" />}

      {lockScreen && <LockScreen onUnlock={() => setLockScreen(false)} />}


    </div>
  );
};

export default DashboardScreen;