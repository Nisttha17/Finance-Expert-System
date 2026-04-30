import React, { useState, useEffect } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    totalDebt: 0,
    savingsRate: 0,
    riskLevel: "Medium",
    financialScore: 0,
  });

  const [hasHistory, setHasHistory] = useState(false);

  useEffect(() => {
    // Load data from localStorage
    const loadFromLocalStorage = () => {
      try {
        const savedData = JSON.parse(
          localStorage.getItem("financeHistory") || "[]",
        );

        if (savedData.length > 0) {
          setHasHistory(true);
          // Get the most recent analysis
          const latest = savedData[savedData.length - 1];

          // Calculate savings rate
          const income = latest.input?.income || 0;
          const expenses = latest.input?.expenses || 0;
          const debt = latest.input?.debt || 0;
          const riskLevel = latest.input?.risk || "medium";
          const financialScore = latest.result?.financialScore || 0;

          const savingsRateValue =
            income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0;

          setDashboardData({
            totalIncome: income,
            totalExpenses: expenses,
            totalDebt: debt,
            savingsRate: savingsRateValue,
            riskLevel: riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1),
            financialScore: financialScore,
          });
        } else {
          setHasHistory(false);
          setDashboardData({
            totalIncome: 0,
            totalExpenses: 0,
            totalDebt: 0,
            savingsRate: 0,
            riskLevel: "Not Set",
            financialScore: 0,
          });
        }
      } catch (error) {
        console.error("Error loading from localStorage:", error);
        setHasHistory(false);
      }
    };

    loadFromLocalStorage();
  }, []);

  // Calculate savings rate if not provided (fallback)
  const savingsRate =
    dashboardData.savingsRate ||
    (
      ((dashboardData.totalIncome - dashboardData.totalExpenses) /
        dashboardData.totalIncome) *
      100
    ).toFixed(1);

  // Capitalize risk level for display
  const getRiskClass = () => {
    switch (dashboardData.riskLevel.toLowerCase()) {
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

  // Format currency in Indian Rupees
  const formatIndianCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div>
      <h1 style={{ color: "#1e3c72", marginBottom: "0.5rem" }}>
        Finance Dashboard
      </h1>
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        Welcome to your Personal Finance Expert System
      </p>

      {/* Show message if no analysis found */}
      {!hasHistory && (
        <div
          style={{
            backgroundColor: "#fff3cd",
            border: "1px solid #ffc107",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, color: "#856404" }}>
            📊 No financial analysis found. Go to <strong>Analyze</strong> page
            to get started!
          </p>
        </div>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 data-tooltip="Your total monthly income">💰 Total Income</h3>
          <div className="value">
            ₹{formatIndianCurrency(dashboardData.totalIncome)}
          </div>
          <p>Last 30 days</p>
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your total monthly expenses">💸 Total Expenses</h3>
          <div className="value">
            ₹{formatIndianCurrency(dashboardData.totalExpenses)}
          </div>
          <p>Last 30 days</p>
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your total outstanding debt">🏦 Total Debt</h3>
          <div className="value">
            ₹{formatIndianCurrency(dashboardData.totalDebt)}
          </div>
          <p>Outstanding balance</p>
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Percentage of income saved">📈 Savings Rate</h3>
          <div className="value">{savingsRate}%</div>
          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              height: "8px",
              background: "#e0e0e0",
              borderRadius: "4px",
              marginTop: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.min(savingsRate, 100)}%`,
                height: "100%",
                background:
                  savingsRate >= 20
                    ? "#28a745"
                    : savingsRate >= 10
                      ? "#ffc107"
                      : "#dc3545",
                transition: "width 0.5s ease",
              }}
            />
          </div>
          <p style={{ fontSize: "12px", marginTop: "8px" }}>
            {savingsRate >= 20
              ? "✅ Great savings rate!"
              : savingsRate >= 10
                ? "⚠️ Good, try to save more"
                : "🔴 Low savings rate"}
          </p>
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Your risk tolerance level">⚠️ Risk Level</h3>
          <div className={`risk ${getRiskClass()}`}>
            {dashboardData.riskLevel} Risk
          </div>
          <p>Based on your profile</p>
        </div>

        <div className="dashboard-card">
          <h3 data-tooltip="Overall financial health score">
            🎯 Financial Health
          </h3>
          <div className="value">{dashboardData.financialScore}/100</div>
          {/* Mini score bar */}
          <div
            style={{
              width: "100%",
              height: "4px",
              background: "#e0e0e0",
              borderRadius: "2px",
              marginTop: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${dashboardData.financialScore}%`,
                height: "100%",
                background:
                  dashboardData.financialScore >= 70
                    ? "#28a745"
                    : dashboardData.financialScore >= 40
                      ? "#ffc107"
                      : "#dc3545",
              }}
            />
          </div>
        </div>
      </div>

      {/* Quick Tips Section */}
      <div className="recommendations" style={{ marginTop: "2rem" }}>
        <h3>💡 Quick Financial Tips</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>✓ Save at least 20% of your income</li>
          <li>✓ Keep debt-to-income ratio below 36%</li>
          <li>✓ Build an emergency fund for 6 months</li>
          <li>✓ Review your expenses monthly</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
