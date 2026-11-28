
import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    season: "1",
    yr: "1",
    mnth: "6",
    day: "15",
    hr: "8",
    weekday: "1",
    holiday: "0",
    workingday: "1",
    weathersit: "1",
    temp: "0.5",
    atemp: "0.5",
    hum: "0.6",
    windspeed: "0.2",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      const response = await fetch("https://bike-rental-demand-prediction.vercel.app/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          Object.fromEntries(
            Object.entries(formData).map(([key, value]) => [
              key,
              Number(value),
            ])
          )
        ),
      });

      if (!response.ok) {
        throw new Error("Unable to generate prediction.");
      }

      const result = await response.json();

      setPrediction(result.predicted_rentals);
    } catch (err) {
      setError(
        "Could not connect to the prediction server. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">🚲 BikeDemand</div>
        <span className="header-tag">Machine Learning Project</span>
      </header>

      <main className="main-container">
        <section className="hero">
          <p className="eyebrow">BIKE RENTAL DEMAND PREDICTION</p>
          <h1>Predict Bike Rental Demand</h1>
          <p>
            Enter weather and time conditions to estimate the expected
            number of bike rentals.
          </p>
        </section>

        <form className="prediction-form" onSubmit={handleSubmit}>
          <h2>Rental Conditions</h2>
          <p className="form-description">
            Provide the details below to prepare your prediction.
          </p>

          <div className="form-grid">
            <div className="field">
              <label>Season</label>
              <select name="season" value={formData.season} onChange={handleChange}>
                <option value="1">Spring</option>
                <option value="2">Summer</option>
                <option value="3">Fall</option>
                <option value="4">Winter</option>
              </select>
            </div>

            <div className="field">
              <label>Year</label>
              <select name="yr" value={formData.yr} onChange={handleChange}>
                <option value="0">2011</option>
                <option value="1">2012</option>
              </select>
            </div>

            <div className="field">
              <label>Month</label>
              <select name="mnth" value={formData.mnth} onChange={handleChange}>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2000, i).toLocaleString("en", { month: "long" })}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Day of Month</label>
              <input type="number" name="day" min="1" max="31" required value={formData.day} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Hour (0–23)</label>
              <input type="number" name="hr" min="0" max="23" required value={formData.hr} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Day of Week</label>
              <select name="weekday" value={formData.weekday} onChange={handleChange}>
                <option value="0">Sunday</option>
                <option value="1">Monday</option>
                <option value="2">Tuesday</option>
                <option value="3">Wednesday</option>
                <option value="4">Thursday</option>
                <option value="5">Friday</option>
                <option value="6">Saturday</option>
              </select>
            </div>

            <div className="field">
              <label>Holiday</label>
              <select name="holiday" value={formData.holiday} onChange={handleChange}>
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="field">
              <label>Working Day</label>
              <select name="workingday" value={formData.workingday} onChange={handleChange}>
                <option value="1">Yes</option>
                <option value="0">No</option>
              </select>
            </div>

            <div className="field">
              <label>Weather</label>
              <select name="weathersit" value={formData.weathersit} onChange={handleChange}>
                <option value="1">Clear / Partly Cloudy</option>
                <option value="2">Mist / Cloudy</option>
                <option value="3">Light Rain / Snow</option>
              </select>
            </div>

            <div className="field">
              <label>Temperature (0–1)</label>
              <input type="number" step="0.01" min="0" max="1" name="temp" required value={formData.temp} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Feels-like Temperature (0–1)</label>
              <input type="number" step="0.01" min="0" max="1" name="atemp" required value={formData.atemp} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Humidity (0–1)</label>
              <input type="number" step="0.01" min="0" max="1" name="hum" required value={formData.hum} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Windspeed (0–1)</label>
              <input type="number" step="0.01" min="0" max="1" name="windspeed" required value={formData.windspeed} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="predict-button" disabled={loading}>
            {loading ? "Generating Prediction..." : "Predict Bike Demand →"}
          </button>

          {prediction !== null && (
            <div className="prediction-result">
              <h3>Prediction Result</h3>
              <p>Estimated Bike Rentals</p>
              <strong>{prediction}</strong>
              <p>bikes expected to be rented</p>
            </div>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}
        </form>

        <footer>
          Built with React, FastAPI and Scikit-learn
        </footer>
      </main>
    </div>
  );
}

export default App;
