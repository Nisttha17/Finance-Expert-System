import React, { useState, useEffect } from "react";

function History() {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    loadFromLocalStorage();
  }, []);

  // Function to load data from localStorage
  const loadFromLocalStorage = () => {
    setLoading(true);
    try {
      const savedData = JSON.parse(
        localStorage.getItem("financeHistory") || "[]",
      );

      // Transform localStorage data to match the table format
      const transformedData = savedData.map((item) => ({
        id: item.id,
        date: item.date,
        income: item.input?.income || 0,
        expenses: item.input?.expenses || 0,
        debt: item.input?.debt || 0,
        risk: item.input?.risk || "N/A",
        score: item.result?.financialScore || 0,
        recommendations: item.result?.recommendations || [],
      }));

      // Reverse to show newest first
      setHistoryData(transformedData.reverse());
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  // Refresh function (reloads from localStorage)
  const fetchHistory = () => {
    loadFromLocalStorage();
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = [
      "Date",
      "Income (₹)",
      "Expenses (₹)",
      "Debt (₹)",
      "Risk Level",
      "Financial Score",
    ];
    const rows = historyData.map((item) => [
      item.date,
      item.income,
      item.expenses,
      item.debt,
      item.risk,
      item.score,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `finance-history-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Get score color
  const getScoreColor = (score) => {
    if (score >= 70) return "#28a745";
    if (score >= 40) return "#ffc107";
    return "#dc3545";
  };

  // Get risk badge class
  const getRiskBadge = (risk) => {
    switch (risk?.toLowerCase()) {
      case "low":
        return { text: "🟢 Low", color: "#28a745" };
      case "medium":
        return { text: "🟡 Medium", color: "#ffc107" };
      case "high":
        return { text: "🔴 High", color: "#dc3545" };
      default:
        return { text: risk || "N/A", color: "#666" };
    }
  };

  return (
    <div className="history-container">
      <h1>📜 Finance History</h1>
      <p>
        Your past financial analyses are stored here (locally in your browser).
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <button onClick={fetchHistory} style={{ background: "#28a745" }}>
          🔄 Refresh
        </button>
        <button
          onClick={exportToCSV}
          style={{ background: "#17a2b8" }}
          disabled={historyData.length === 0}
        >
          📥 Export to CSV
        </button>
      </div>

      {/* Info message about localStorage */}
      <div
        style={{
          backgroundColor: "#e7f3ff",
          border: "1px solid #2196F3",
          borderRadius: "8px",
          padding: "10px",
          marginBottom: "20px",
          fontSize: "14px",
        }}
      >
        💾 Data is stored locally in your browser. To keep data permanently,
        consider implementing a backend database.
      </div>

      {loading ? (
        <div className="loading-spinner"></div>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Income (₹)</th>
              <th>Expenses (₹)</th>
              <th>Debt (₹)</th>
              <th>Risk Level</th>
              <th>Financial Score</th>
            </tr>
          </thead>
          <tbody>
            {historyData.length > 0 ? (
              historyData.map((item) => {
                const riskBadge = getRiskBadge(item.risk);
                return (
                  <tr key={item.id}>
                    <td>{item.date}</td>
                    <td>₹{item.income?.toLocaleString("en-IN")}</td>
                    <td>₹{item.expenses?.toLocaleString("en-IN")}</td>
                    <td>₹{item.debt?.toLocaleString("en-IN")}</td>
                    <td>
                      <span
                        style={{
                          color: riskBadge.color,
                          fontWeight: "bold",
                        }}
                      >
                        {riskBadge.text}
                      </span>
                    </td>
                    <td>
                      <span
                        style={{
                          color: getScoreColor(item.score),
                          fontWeight: "bold",
                          background: `${getScoreColor(item.score)}20`,
                          padding: "5px 10px",
                          borderRadius: "20px",
                        }}
                      >
                        {item.score}/100
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  📭 No history records found. Go to <strong>Analyze</strong>{" "}
                  page to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Summary section */}
      {historyData.length > 0 && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <strong>📊 Summary:</strong> Total {historyData.length} analysis
          {historyData.length !== 1 ? "s" : ""} performed. Best score:{" "}
          {Math.max(...historyData.map((item) => item.score))}/100
        </div>
      )}
    </div>
  );
}

export default History;
