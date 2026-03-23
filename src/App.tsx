import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginScreen from "./presentation/screens/LoginScreen";
import { MoodProvider } from "./store/mood.context";
import DashboardScreen from "./presentation/screens/DashboardScreen";

const App = () => {
  return (
    <BrowserRouter>
     <MoodProvider >
      <Routes>
       
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/dashboard" element={<DashboardScreen/>} />
      </Routes>
    </MoodProvider>
    </BrowserRouter>
  );
};

export default App;