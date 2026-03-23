import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { IUser } from "../../icontracts";
import { useMood } from "../../store/mood.context";
import { setUserCookie } from "../../services/user.service";

interface IProps {}

const LoginScreen: React.FC<IProps> = () => {
    const { setUser } = useMood();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const dummyUser: IUser = {
      id: import.meta.env.VITE_DB_USER_ID ?? "user-001",
      name: "BJ",
      createdAt: new Date(),
    };
    setUserCookie(dummyUser);
    setUser(dummyUser);
    navigate("/dashboard");
  };

  return (
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg, #FFF8F0 0%, #FFF0FA 50%, #F0F4FF 100%)" }}>
      <div className="w-full max-w-md">
 
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🌤️</div>
          <h1 className="text-2xl font-semibold text-gray-700">Hey, welcome back</h1>
          <p className="text-sm text-gray-400 mt-1">MoodHub is happy to see you 😊</p>
        </div>
 
        <div className="bg-white rounded-3xl border border-orange-100 p-8 shadow-sm">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-200 transition"
              />
            </div>
 
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-200 transition"
              />
            </div>
 
            <button
              onClick={handleLogin}
              className="w-full bg-orange-400 hover:bg-orange-500 active:scale-95 text-white text-sm font-medium py-3 rounded-2xl transition-all duration-150 mt-2"
            >
              Let's go 🚀
            </button>
          </div>
        </div>
 
        <p className="text-center text-xs text-gray-300 mt-6">
          MoodHub by CuraTech 💛
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;