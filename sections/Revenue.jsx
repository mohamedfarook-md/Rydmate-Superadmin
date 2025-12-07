import React, { useEffect } from "react";
import Chart from "chart.js/auto";

export default function Revenue() {
  useEffect(() => {
    const r = document.getElementById("revenueDetailChart");
    if (r && !window.charts.revenueDetail) {
      window.charts.revenueDetail = new Chart(r.getContext("2d"), {
        type: "line",
        data: { labels: ["Jul","Aug","Sep","Oct","Nov"], datasets:[{label:"Revenue", data:[150000,160000,170000,180000,190000]}] },
        options: { maintainAspectRatio: false }
      });
    }
  }, []);

  return (
    <div id="revenue" className="section">
      <div className="page-header">
        <h1 className="page-title">Revenue Analytics</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header"><div className="stat-label">Total Revenue</div><div className="stat-icon"><i className="fa-solid fa-chart-line"></i></div></div>
          <div className="stat-value">₹12.5M</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h2 className="card-title">Revenue Trend</h2></div>
        <div className="chart-container"><canvas id="revenueDetailChart"></canvas></div>
      </div>
    </div>
  );
}
