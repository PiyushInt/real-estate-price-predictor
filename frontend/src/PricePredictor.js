import React, { useState } from "react";

const API_BASE = "http://127.0.0.1:5000";

export default function PricePredictor() {
  const [form, setForm] = useState({
    transaction_date: "",
    house_age: "",
    distance_to_mrt: "",
    num_convenience: "",
    latitude: "",
    longitude: "",
  });

  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const validate = () => {
    if (
      !form.transaction_date ||
      !form.house_age ||
      !form.distance_to_mrt ||
      !form.num_convenience ||
      !form.latitude ||
      !form.longitude
    ) {
      return "All fields are required.";
    }

    if (Number(form.house_age) < 0) return "House age cannot be negative.";
    if (Number(form.distance_to_mrt) <= 0)
      return "Distance to MRT must be positive.";
    if (Number(form.num_convenience) < 0)
      return "Number of convenience stores cannot be negative.";

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setPrediction(null);
      return;
    }

    setLoading(true);
    setError("");
    setPrediction(null);
    setSource(null);

    try {
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Something went wrong.");
        setPrediction(null);
      } else {
        setPrediction(data.price);
        setSource(data.source);
      }
    } catch (err) {
      setError("Unable to reach server.");
      setPrediction(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSampleData = () => {
    setForm({
      transaction_date: "2013.5",
      house_age: "20",
      distance_to_mrt: "300",
      num_convenience: "5",
      latitude: "24.982",
      longitude: "121.543",
    });
    setError("");
    setPrediction(null);
    setSource(null);
  };

  return (
    <div
      style={{
        maxWidth: 520,
        margin: "2rem auto",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        padding: "1.5rem",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ marginTop: 0 }}>Real Estate Price Predictor</h2>
      <p style={{ fontSize: "0.9rem", color: "#555", marginTop: "0.25rem" }}>
        Based on UCI Real Estate Valuation dataset (New Taipei City, Taiwan).
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            Transaction Date (e.g., 2013.250):
            <input
              type="number"
              step="0.001"
              name="transaction_date"
              value={form.transaction_date}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            House Age (years):
            <input
              type="number"
              name="house_age"
              value={form.house_age}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            Distance to Nearest MRT (meters):
            <input
              type="number"
              name="distance_to_mrt"
              value={form.distance_to_mrt}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            Number of Convenience Stores:
            <input
              type="number"
              name="num_convenience"
              value={form.num_convenience}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            Latitude:
            <input
              type="number"
              step="0.000001"
              name="latitude"
              value={form.latitude}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ fontSize: "0.9rem" }}>
            Longitude:
            <input
              type="number"
              step="0.000001"
              name="longitude"
              value={form.longitude}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.25rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </label>
        </div>

        {error && (
          <div style={{ color: "red", marginBottom: "0.75rem" }}>{error}</div>
        )}

        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            alignItems: "center",
            marginTop: "0.5rem",
          }}
        >
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.5rem 1rem",
              cursor: loading ? "not-allowed" : "pointer",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#2563eb",
              color: "#fff",
              fontSize: "0.95rem",
            }}
          >
            {loading ? "Predicting..." : "Predict Price"}
          </button>

          <button
            type="button"
            onClick={handleSampleData}
            style={{
              padding: "0.45rem 0.9rem",
              borderRadius: "6px",
              border: "1px solid #888",
              backgroundColor: "#f5f5f5",
              cursor: "pointer",
              fontSize: "0.85rem",
            }}
          >
            Use Sample Data
          </button>
        </div>
      </form>

      {prediction !== null && (
        <div style={{ marginTop: "1.25rem" }}>
          <h3 style={{ marginBottom: "0.25rem" }}>
            Predicted Price: {prediction.toFixed(2)}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#555", marginTop: 0 }}>
            Unit: 10000 New Taiwan Dollar per Ping (1 Ping ≈ 3.3 m²)
          </p>
          {source && (
            <small style={{ color: "#555" }}>
              Source:{" "}
              {source === "cache" ? "Cached result" : "Fresh model prediction"}
            </small>
          )}
        </div>
      )}
    </div>
  );
}
