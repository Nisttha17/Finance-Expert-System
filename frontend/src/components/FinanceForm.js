import React, { useState } from "react";

function FinanceForm() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [debt, setDebt] = useState("");
  const [risk, setRisk] = useState("medium");
  const [result, setResult] = useState([]);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    if (!income || income <= 0) {
      newErrors.income = "Income is required and must be greater than 0";
    }
    if (!expenses || expenses < 0) {
      newErrors.expenses = "Expenses cannot be negative";
    }
    if (!debt || debt < 0) {
      newErrors.debt = "Debt cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔴 NEW FUNCTION: Save analysis to localStorage
  const saveToLocalStorage = (financialScore, recommendations) => {
    const existingData = JSON.parse(
      localStorage.getItem("financeHistory") || "[]",
    );

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      input: {
        income: Number(income),
        expenses: Number(expenses),
        debt: Number(debt),
        risk: risk,
      },
      result: {
        financialScore: financialScore,
        recommendations: recommendations,
      },
    };

    existingData.push(newEntry);
    localStorage.setItem("financeHistory", JSON.stringify(existingData));
    console.log("✅ Data saved to localStorage:", newEntry);
  };

  const analyzeFinance = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          income: Number(income),
          expenses: Number(expenses),
          debt: Number(debt),
          risk: risk,
        }),
      });

      const data = await response.json();
      setScore(data.financialScore ?? null);
      setResult(data.recommendations ?? []);

      // 🔴 NEW: Save to localStorage after getting response
      saveToLocalStorage(data.financialScore, data.recommendations);

      // Show notification based on score
      if (data.financialScore < 40) {
        alert(
          "⚠️ Your financial health needs attention! Check recommendations.",
        );
      } else if (data.financialScore >= 70) {
        alert("🎉 Great job! Your financial health is excellent!");
      }
    } catch (error) {
      console.error("Error calling API:", error);
      setScore(null);
      setResult([]);
      alert("Error connecting to server. Please make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Get risk class for styling
  const getRiskClass = () => {
    switch (risk) {
      case "low":
        return "risk-low";
      case "medium":
        return "risk-medium";
      case "high":
        return "risk-high";
      default:
        return "";
    }
  };

  // Get score color
  const getScoreColor = () => {
    if (score >= 70) return "#28a745";
    if (score >= 40) return "#ffc107";
    return "#dc3545";
  };

  return (
    <div className="analyze-container">
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 data-tooltip="Your total monthly income">💰 INCOME</h3>
          <input
            type="number"
            id="income"
            name="income"
            className="form-input"
            placeholder="Enter your income"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
          {errors.income && (
            <small style={{ color: "#dc3545", fontSize: "12px" }}>
              {errors.income}
            </small>
          )}
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your total monthly expenses">💸 EXPENSES</h3>
          <input
            type="number"
            id="expenses"
            name="expenses"
            className="form-input"
            placeholder="Enter your expenses"
            value={expenses}
            onChange={(e) => setExpenses(e.target.value)}
          />
          {errors.expenses && (
            <small style={{ color: "#dc3545", fontSize: "12px" }}>
              {errors.expenses}
            </small>
          )}
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your total outstanding debt">🏦 DEBT</h3>
          <input
            type="number"
            id="debt"
            name="debt"
            className="form-input"
            placeholder="Enter your debt "
            value={debt}
            onChange={(e) => setDebt(e.target.value)}
          />
          {errors.debt && (
            <small style={{ color: "#dc3545", fontSize: "12px" }}>
              {errors.debt}
            </small>
          )}
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your risk tolerance level">⚠️ RISK TOLERANCE</h3>
          <select
            id="risk"
            name="risk"
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="form-input"
          >
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      <div className="text-center" style={{ marginTop: "2rem" }}>
        <button onClick={analyzeFinance} disabled={loading}>
          {loading ? "🔄 Analyzing..." : "📊 Analyze Finance"}
        </button>
      </div>

      {/* Financial Score Display with Gauge */}
      {score !== null && (
        <div
          className="recommendations"
          style={{ marginTop: "2rem", textAlign: "center" }}
        >
          <h3>📈 Financial Health Score</h3>

          {/* Score Gauge */}
          <div
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              background: `conic-gradient(${getScoreColor()} 0deg ${score * 3.6}deg, #e0e0e0 ${score * 3.6}deg 360deg)`,
              margin: "20px auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "110px",
                height: "110px",
                borderRadius: "50%",
                background: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "32px",
                  fontWeight: "bold",
                  color: getScoreColor(),
                }}
              >
                {score}
              </span>
              <span style={{ fontSize: "12px", color: "#666" }}>/100</span>
            </div>
          </div>

          <p>
            {score >= 70
              ? "🎉 Excellent! Keep up the good work!"
              : score >= 40
                ? "⚠️ Good, but room for improvement."
                : "🔴 Needs attention. Consider financial advice."}
          </p>
        </div>
      )}

      {/* Recommendations Section */}
      <div className="recommendations">
        <h3>💡 Recommendations</h3>
        {Array.isArray(result) && result.length > 0 ? (
          result.map((r, index) => (
            <div
              key={index}
              style={{
                marginBottom: "1rem",
                padding: "1rem",
                background: "white",
                borderRadius: "10px",
                borderLeft: `4px solid ${score >= 70 ? "#28a745" : score >= 40 ? "#ffc107" : "#dc3545"}`,
              }}
            >
              <p>
                <strong>💬 Advice:</strong> {r.recommendation}
              </p>
              <p>
                <strong>📊 Confidence:</strong>{" "}
                <span className={getRiskClass()}>{r.confidence}</span>
              </p>
              <p>
                <strong>❓ Reason:</strong> {r.reason}
              </p>
            </div>
          ))
        ) : (
          <p style={{ color: "#666", textAlign: "center" }}>
            No recommendations yet. Fill in your details and click "Analyze
            Finance".
          </p>
        )}
      </div>
    </div>
  );
}

export default FinanceForm;
