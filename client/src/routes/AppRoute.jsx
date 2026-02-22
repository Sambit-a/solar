import { Routes, Route } from "react-router-dom";
import SolarAuthPages from "../pages/Auth";
import SolarHomepage from "../pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import SolarRecommendationsAI from "../pages/Ai";
import SolarDashboard from "../pages/Dashboard";
import SolarChatbot from "../pages/Chatbot";

function AppRoutes() {
  return (
    <Routes>
      {/* Auth Pages */}
      <Route path="/login" element={<SolarAuthPages />} />
      <Route path="/signup" element={<SolarAuthPages />} />

      {/* Protected Pages */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <SolarHomepage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/aibot"
        element={
          <ProtectedRoute>
            <SolarChatbot />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <SolarDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/suggestion"
        element={
          <ProtectedRoute>
            <SolarRecommendationsAI />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
