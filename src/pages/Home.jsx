import React from "react";
import { Link } from "react-router-dom";

const moodMessages = {
  neutral:
    "Start with a quick dietary check-up and make sure everything is on track.",
  happy:
    "Great mood! Let’s keep that energy supported with a balanced nutrient intake.",
  tired:
    "Feeling tired? We’ll look for missing nutrients that might be draining energy.",
  stressed:
    "Stress can affect food choices. Let’s gently rebalance meals and nutrients.",
  worried:
    "It’s okay to worry. We’ll turn that worry into an action plan for better health.",
};

export default function Home({ theme, currentMood }) {
  return (
    <section className="page home-page">
      <div className="hero">
        <div className="hero-text">
          <h1>
            Mood-Based <span style={{ color: theme.accent }}>Nutrition</span>{" "}
            Analyzer
          </h1>
          <p className="hero-subtitle">
            A gentle, science-inspired tool to understand how{" "}
            <strong>feelings, food, and nutrient needs</strong> connect in
            children and adolescents.
          </p>

          <div className="hero-mood-card">
            <h3>Current Mood Insight</h3>
            <p>{moodMessages[currentMood] || moodMessages.neutral}</p>
          </div>

          <div className="hero-actions">
            <Link
              to="/user"
              className="btn btn-primary"
              style={{ backgroundColor: theme.accent }}
            >
              Start Child Assessment
            </Link>
            <Link to="/admin" className="btn btn-secondary">
              Go to Admin Console
            </Link>
          </div>

          <div className="hero-feature-grid">
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <h4>Dietary Analysis</h4>
              <p>Structured questions designed for kids and teens.</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🧠</span>
              <h4>Mood-Aware</h4>
              <p>
                Recommendations adapt to the child’s emotional state and stress
                level.
              </p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💊</span>
              <h4>Nutrient Risk Flags</h4>
              <p>
                Highlights possible deficiencies in iron, calcium, vitamins and
                more.
              </p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⏱️</span>
              <h4>Timely Interventions</h4>
              <p>
                Suggests simple, practical steps parents and caregivers can take
                today.
              </p>
            </div>
          </div>
        </div>

        <div className="hero-card">
          <h2>Quick Overview</h2>
          <ul className="overview-list">
            <li>
              ✅ Designed for <strong>children & adolescents</strong>
            </li>
            <li>✅ Focus on mood, lifestyle, and diet patterns</li>
            <li>✅ Admins manage nutrient data & guidelines</li>
            <li>✅ Built-in form validation & clear error messages</li>
          </ul>
          <p className="hero-note">
            This tool is an educational aid and does not replace professional
            medical advice.
          </p>
        </div>
      </div>
    </section>
  );
}
