import React from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function NavBar({ currentMood, setCurrentMood, moodThemes }) {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="logo-circle">🍎</div>
        <div className="logo-text">
          <span className="logo-title">NutriMood</span>
          <span className="logo-subtitle">
            Emotion-aware dietary analysis for kids & teens
          </span>
        </div>
      </div>

      <nav className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " nav-link-active" : "")
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/user"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " nav-link-active" : "")
          }
        >
          User Portal
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " nav-link-active" : "")
          }
        >
          Admin
        </NavLink>
      </nav>

      <div className="navbar-right">
        <label className="mood-select-label">
          Mood:
          <select
            className="mood-select"
            value={currentMood}
            onChange={(e) => setCurrentMood(e.target.value)}
          >
            {Object.entries(moodThemes).map(([key, config]) => (
              <option key={key} value={key}>
                {config.label}
              </option>
            ))}
          </select>
        </label>
        <span
          className="mood-indicator-dot"
          style={{ backgroundColor: moodThemes[currentMood].accent }}
          title={`Current mood: ${moodThemes[currentMood].label}`}
        ></span>
      </div>
    </header>
  );
}
