import React, { useState } from "react";

function analyzeDiet(formData) {
  const {
    age,
    fruitsPerDay,
    veggiesPerDay,
    dairyIntake,
    activityMinutes,
    screenTime,
    mood,
  } = formData;

  const risks = [];
  const recommendations = [];
  const followUp = [];

  // Basic age-based checks
  if (age < 5 || age > 18) {
    followUp.push(
      "This tool is optimized for ages 5–18. Please review results with a pediatrician for younger or older children."
    );
  }

  // Fruits / Veggies
  if (fruitsPerDay < 2 || veggiesPerDay < 2) {
    risks.push("Low fiber and vitamin intake (fruits & vegetables).");
    recommendations.push(
      "Aim for at least 2 servings of fruit and 3 servings of vegetables daily. Start by adding one colourful fruit to breakfast and one vegetable to dinner."
    );
  }

  // Dairy / Calcium
  if (dairyIntake === "rarely" || dairyIntake === "never") {
    risks.push("Possible calcium and vitamin D insufficiency.");
    recommendations.push(
      "Include calcium-rich options like milk, curd, paneer, fortified plant milk, or ragi. Try pairing them with snacks the child already likes."
    );
  }

  // Activity & Screen time
  if (activityMinutes < 45 || screenTime > 3) {
    risks.push("Lifestyle pattern that can affect weight and energy.");
    recommendations.push(
      "Target 60 minutes of active play most days, and slowly reduce screen time by 15–20 minutes per week."
    );
  }

  // Mood-specific interventions
  if (mood === "tired") {
    recommendations.push(
      "For tiredness, include iron-rich foods like green leafy vegetables, jaggery, sprouts, and lentils, along with vitamin C sources (orange, lemon, amla) to improve absorption."
    );
  }
  if (mood === "stressed") {
    recommendations.push(
      "When stress is high, avoid skipping meals. Offer smaller, frequent, comforting but healthy options like khichdi, curd rice, or fruit with nuts."
    );
  }
  if (mood === "worried") {
    followUp.push(
      "Since there is worry about health, consider maintaining a simple 1-week food and mood diary and review it with a pediatrician or nutritionist."
    );
  }

  if (risks.length === 0) {
    recommendations.push(
      "Current pattern looks generally balanced. Continue offering a variety of colourful fruits, vegetables, whole grains and sufficient water."
    );
  }

  return { risks, recommendations, followUp };
}

export default function UserPortal({ theme, setCurrentMood }) {
  const [formData, setFormData] = useState({
    childName: "",
    age: "",
    gender: "",
    mood: "neutral",
    mealsPerDay: "",
    fruitsPerDay: "",
    veggiesPerDay: "",
    dairyIntake: "daily",
    activityMinutes: "",
    screenTime: "",
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function validate() {
    const newErrors = {};

    if (!formData.childName.trim()) {
      newErrors.childName = "Child name is required.";
    }
    const ageNum = Number(formData.age);
    if (!formData.age) {
      newErrors.age = "Age is required.";
    } else if (Number.isNaN(ageNum) || ageNum <= 0) {
      newErrors.age = "Enter a valid age.";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender.";
    }

    const mealsNum = Number(formData.mealsPerDay);
    if (!formData.mealsPerDay) {
      newErrors.mealsPerDay = "This field is required.";
    } else if (Number.isNaN(mealsNum) || mealsNum < 2 || mealsNum > 7) {
      newErrors.mealsPerDay = "Enter meals between 2 and 7.";
    }

    const fruitsNum = Number(formData.fruitsPerDay);
    if (formData.fruitsPerDay === "") {
      newErrors.fruitsPerDay = "Please enter an approximate value.";
    } else if (Number.isNaN(fruitsNum) || fruitsNum < 0 || fruitsNum > 10) {
      newErrors.fruitsPerDay = "Enter fruits between 0 and 10.";
    }

    const vegNum = Number(formData.veggiesPerDay);
    if (formData.veggiesPerDay === "") {
      newErrors.veggiesPerDay = "Please enter an approximate value.";
    } else if (Number.isNaN(vegNum) || vegNum < 0 || vegNum > 10) {
      newErrors.veggiesPerDay = "Enter vegetables between 0 and 10.";
    }

    const activityNum = Number(formData.activityMinutes);
    if (!formData.activityMinutes) {
      newErrors.activityMinutes = "Please enter daily activity minutes.";
    } else if (
      Number.isNaN(activityNum) ||
      activityNum < 0 ||
      activityNum > 300
    ) {
      newErrors.activityMinutes = "Enter a realistic value (0–300).";
    }

    const screenNum = Number(formData.screenTime);
    if (!formData.screenTime) {
      newErrors.screenTime = "Please enter daily screen time hours.";
    } else if (Number.isNaN(screenNum) || screenNum < 0 || screenNum > 12) {
      newErrors.screenTime = "Enter hours between 0 and 12.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "mood") {
      setCurrentMood(value);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setResult(null);

    const ok = validate();
    if (!ok) return;

    try {
      const analysis = analyzeDiet({
        ...formData,
        age: Number(formData.age),
        fruitsPerDay: Number(formData.fruitsPerDay),
        veggiesPerDay: Number(formData.veggiesPerDay),
        activityMinutes: Number(formData.activityMinutes),
        screenTime: Number(formData.screenTime),
      });
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setResult({
        risks: [],
        recommendations: [],
        followUp: [
          "Something went wrong while analyzing the data. Please check the values and try again.",
        ],
      });
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <h2>Child & Adolescent Diet + Mood Assessment</h2>
        <p>
          Fill in the details below to get a quick analysis of dietary patterns,
          emotional context, and possible nutrient risks.
        </p>
      </div>

      <div className="grid-two">
        <form className="card" onSubmit={handleSubmit} noValidate>
          <h3>Diet & Mood Details</h3>

          <div className="form-row">
            <label>
              Child Name<span className="required">*</span>
            </label>
            <input
              type="text"
              name="childName"
              value={formData.childName}
              onChange={handleChange}
              placeholder="e.g., Aarav, Ananya"
            />
            {errors.childName && (
              <span className="error-text">{errors.childName}</span>
            )}
          </div>

          <div className="form-row-inline">
            <div className="form-row">
              <label>
                Age (years)<span className="required">*</span>
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="1"
                max="18"
              />
              {errors.age && <span className="error-text">{errors.age}</span>}
            </div>

            <div className="form-row">
              <label>
                Gender<span className="required">*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="female">Girl</option>
                <option value="male">Boy</option>
                <option value="other">Other / Prefer not to say</option>
              </select>
              {errors.gender && (
                <span className="error-text">{errors.gender}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <label>
              How is the child feeling today?<span className="required">*</span>
            </label>
            <select name="mood" value={formData.mood} onChange={handleChange}>
              <option value="neutral">Neutral / Normal</option>
              <option value="happy">Happy & Energetic</option>
              <option value="tired">Tired / Low Energy</option>
              <option value="stressed">Stressed / Irritable</option>
              <option value="worried">Worried About Health</option>
            </select>
            <p className="field-hint">
              Mood will influence the type of recommendations you see.
            </p>
          </div>

          <div className="form-row-inline">
            <div className="form-row">
              <label>
                Meals per day<span className="required">*</span>
              </label>
              <input
                type="number"
                name="mealsPerDay"
                value={formData.mealsPerDay}
                onChange={handleChange}
                placeholder="3"
              />
              {errors.mealsPerDay && (
                <span className="error-text">{errors.mealsPerDay}</span>
              )}
            </div>

            <div className="form-row">
              <label>
                Fruit servings per day<span className="required">*</span>
              </label>
              <input
                type="number"
                name="fruitsPerDay"
                value={formData.fruitsPerDay}
                onChange={handleChange}
                placeholder="e.g., 1–3"
              />
              {errors.fruitsPerDay && (
                <span className="error-text">{errors.fruitsPerDay}</span>
              )}
            </div>

            <div className="form-row">
              <label>
                Vegetable servings per day
                <span className="required">*</span>
              </label>
              <input
                type="number"
                name="veggiesPerDay"
                value={formData.veggiesPerDay}
                onChange={handleChange}
                placeholder="e.g., 2–4"
              />
              {errors.veggiesPerDay && (
                <span className="error-text">{errors.veggiesPerDay}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <label>
              Dairy / Calcium-rich foods<span className="required">*</span>
            </label>
            <select
              name="dairyIntake"
              value={formData.dairyIntake}
              onChange={handleChange}
            >
              <option value="daily">Daily</option>
              <option value="few">Few times a week</option>
              <option value="rarely">Rarely</option>
              <option value="never">Never</option>
            </select>
          </div>

          <div className="form-row-inline">
            <div className="form-row">
              <label>
                Active play / exercise (minutes per day)
                <span className="required">*</span>
              </label>
              <input
                type="number"
                name="activityMinutes"
                value={formData.activityMinutes}
                onChange={handleChange}
                placeholder="e.g., 40"
              />
              {errors.activityMinutes && (
                <span className="error-text">{errors.activityMinutes}</span>
              )}
            </div>

            <div className="form-row">
              <label>
                Screen time (hours per day)
                <span className="required">*</span>
              </label>
              <input
                type="number"
                name="screenTime"
                value={formData.screenTime}
                onChange={handleChange}
                placeholder="e.g., 3"
              />
              {errors.screenTime && (
                <span className="error-text">{errors.screenTime}</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            style={{ backgroundColor: theme.accent }}
          >
            Analyze Diet & Mood
          </button>

          <p className="form-disclaimer">
            This tool provides educational guidance only and is not a diagnosis.
          </p>
        </form>

        <div className="card">
          <h3>Analysis & Recommendations</h3>
          {!result && (
            <p className="placeholder-text">
              Results will appear here after you submit the form. Make sure all
              required fields are filled correctly.
            </p>
          )}

          {result && (
            <>
              {result.risks.length > 0 && (
                <div className="result-block">
                  <h4>Possible Risk Areas</h4>
                  <ul className="result-list risk-list">
                    {result.risks.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.recommendations.length > 0 && (
                <div className="result-block">
                  <h4>Dietary & Lifestyle Suggestions</h4>
                  <ul className="result-list">
                    {result.recommendations.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.followUp.length > 0 && (
                <div className="result-block">
                  <h4>Follow-up & Timely Interventions</h4>
                  <ul className="result-list followup-list">
                    {result.followUp.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
