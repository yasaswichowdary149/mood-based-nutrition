import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home.jsx";
import UserPortal from "./pages/UserPortal.jsx";
import AdminPortal from "./pages/AdminPortal.jsx";
import NotFound from "./pages/NotFound.jsx";

const moodThemes = {
  neutral: {
    label: "Neutral",
    gradient: "linear-gradient(135deg, #eef2ff, #e0f2fe)",
    accent: "#4f46e5",
  },
  happy: {
    label: "Happy & Energetic",
    gradient: "linear-gradient(135deg, #fef9c3, #bbf7d0)",
    accent: "#16a34a",
  },
  tired: {
    label: "Tired / Low Energy",
    gradient: "linear-gradient(135deg, #e0f2fe, #e5e7eb)",
    accent: "#0ea5e9",
  },
  stressed: {
    label: "Stressed / Anxious",
    gradient: "linear-gradient(135deg, #fee2e2, #e0f2fe)",
    accent: "#f97316",
  },
  worried: {
    label: "Worried About Health",
    gradient: "linear-gradient(135deg, #ede9fe, #fee2e2)",
    accent: "#7c3aed",
  },
};

export default function App() {
  const [currentMood, setCurrentMood] = useState("neutral");

  const theme = useMemo(() => moodThemes[currentMood] || moodThemes.neutral, [
    currentMood,
  ]);

  return (
    <div
      className="app-root"
      style={{
        backgroundImage: theme.gradient,
      }}
    >
      <NavBar
        currentMood={currentMood}
        setCurrentMood={setCurrentMood}
        moodThemes={moodThemes}
      />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={<Home theme={theme} currentMood={currentMood} />}
          />
          <Route
            path="/user"
            element={<UserPortal theme={theme} setCurrentMood={setCurrentMood} />}
          />
          <Route path="/admin" element={<AdminPortal theme={theme} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <span>© {new Date().getFullYear()} Mood-Based Nutrition Analyzer</span>
        <span className="footer-tagline">
          Caring for children’s health, one mood at a time.
        </span>
      </footer>
    </div>
  );
}
