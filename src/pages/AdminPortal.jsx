import React, { useState } from "react";

const defaultGuidelines = [
  {
    id: 1,
    nutrient: "Iron",
    ageRange: "10–18 yrs",
    notes: "Include leafy greens, lentils, jaggery, sprouts 4–5 times/week.",
  },
  {
    id: 2,
    nutrient: "Calcium",
    ageRange: "5–18 yrs",
    notes:
      "Milk/curd/paneer/ragi or fortified plant milk at least 2 servings/day.",
  },
  {
    id: 3,
    nutrient: "Vitamin D",
    ageRange: "All",
    notes: "Safe sun exposure + fortified foods; consider medical check if low.",
  },
];

const demoAssessments = [
  {
    id: 1,
    childName: "Aarav",
    age: 12,
    mood: "Tired",
    riskFlag: "Iron / Lifestyle",
    lastUpdated: "2025-11-20",
  },
  {
    id: 2,
    childName: "Ananya",
    age: 9,
    mood: "Happy",
    riskFlag: "Mild veg & fruit gap",
    lastUpdated: "2025-11-21",
  },
  {
    id: 3,
    childName: "Rohan",
    age: 16,
    mood: "Stressed",
    riskFlag: "Screen time & meal skipping",
    lastUpdated: "2025-11-22",
  },
];

export default function AdminPortal({ theme }) {
  const [guidelines, setGuidelines] = useState(defaultGuidelines);
  const [form, setForm] = useState({
    nutrient: "",
    ageRange: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!form.nutrient.trim()) newErrors.nutrient = "Nutrient is required.";
    if (!form.ageRange.trim())
      newErrors.ageRange = "Age range is required (e.g., 10–18 yrs).";
    if (!form.notes.trim())
      newErrors.notes = "Please add at least one useful guideline note.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!validate()) return;

    const newItem = {
      id: Date.now(),
      nutrient: form.nutrient.trim(),
      ageRange: form.ageRange.trim(),
      notes: form.notes.trim(),
    };
    setGuidelines((prev) => [...prev, newItem]);
    setForm({ nutrient: "", ageRange: "", notes: "" });
    setErrors({});
  }

  function handleDelete(id) {
    setGuidelines((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <section className="page">
      <div className="page-header">
        <h2>Admin Console</h2>
        <p>
          Manage nutritional data, update dietary recommendations, and monitor
          user health assessments.
        </p>
      </div>

      <div className="grid-two">
        <div className="card">
          <h3>Nutrient Guidelines</h3>
          <p className="card-intro">
            Maintain a simple knowledge base that powers recommendations for
            users.
          </p>

          <div className="guidelines-list">
            {guidelines.map((g) => (
              <div key={g.id} className="guideline-item">
                <div className="guideline-header">
                  <span className="guideline-nutrient">{g.nutrient}</span>
                  <span className="guideline-age">{g.ageRange}</span>
                </div>
                <p className="guideline-notes">{g.notes}</p>
                <button
                  className="btn btn-text"
                  type="button"
                  onClick={() => handleDelete(g.id)}
                >
                  Remove
                </button>
              </div>
            ))}
            {guidelines.length === 0 && (
              <p className="placeholder-text">
                No guidelines yet. Add your first one using the form on the
                right.
              </p>
            )}
          </div>
        </div>

        <div className="card">
          <h3>Add / Update Guideline</h3>
          <form className="admin-form" onSubmit={handleAdd} noValidate>
            <div className="form-row">
              <label>
                Nutrient<span className="required">*</span>
              </label>
              <input
                type="text"
                name="nutrient"
                value={form.nutrient}
                onChange={handleChange}
                placeholder="e.g., Iron, Vitamin B12"
              />
              {errors.nutrient && (
                <span className="error-text">{errors.nutrient}</span>
              )}
            </div>

            <div className="form-row">
              <label>
                Age Range<span className="required">*</span>
              </label>
              <input
                type="text"
                name="ageRange"
                value={form.ageRange}
                onChange={handleChange}
                placeholder="e.g., 10–18 yrs"
              />
              {errors.ageRange && (
                <span className="error-text">{errors.ageRange}</span>
              )}
            </div>

            <div className="form-row">
              <label>
                Guideline Notes<span className="required">*</span>
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Short, practical recommendation for this nutrient and age range."
              />
              {errors.notes && (
                <span className="error-text">{errors.notes}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              style={{ backgroundColor: theme.accent }}
            >
              Save Guideline
            </button>
          </form>
        </div>
      </div>

      <div className="card card-wide">
        <h3>User Health Assessments (Sample Data)</h3>
        <p className="card-intro">
          In a real system, this table would be filled from a database. Here we
          show demo data to illustrate how admins can track risk and mood over
          time.
        </p>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Child</th>
                <th>Age</th>
                <th>Recent Mood</th>
                <th>Risk Flag</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {demoAssessments.map((row) => (
                <tr key={row.id}>
                  <td>{row.childName}</td>
                  <td>{row.age}</td>
                  <td>{row.mood}</td>
                  <td>{row.riskFlag}</td>
                  <td>{row.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
