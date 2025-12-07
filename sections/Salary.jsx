import React, { useEffect } from "react";
import Chart from "chart.js/auto";

export default function Salary() {
  useEffect(() => {
    const salaryChart = document.getElementById("salaryChart");
    if (salaryChart && !window.charts.salary) {
      window.charts.salary = new Chart(salaryChart.getContext("2d"), {
        type: "line",
        data: { labels: ["Jan","Feb","Mar","Apr","May","June"], datasets: [{ label: "Payroll", data: [400000,380000,420000,678999,679999,800000] }] },
        options: { maintainAspectRatio: false },
      });
    }
    const pie = document.getElementById("salaryPieChart");
    if (pie && !window.charts.salaryPie) {
      window.charts.salaryPie = new Chart(pie.getContext("2d"), { type: "doughnut", data: { labels: ["Salaries","Bonus","Taxes"], datasets:[{data:[70,20,10]}] }, options:{ maintainAspectRatio:false } });
    }
  }, []);

  return (
    <div id="salary" className="section">
      <div className="page-header">
        <h1 className="page-title">Salary Management</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header"><div className="stat-label">Total Payroll</div><div className="stat-icon"><i className="fa-solid fa-money-bill-wave"></i></div></div>
          <div className="stat-value">₹45.2L</div>
        </div>
        <div className="stat-card">
          <div className="stat-header"><div className="stat-label">Paid This Month</div><div className="stat-icon"><i className="fa-solid fa-circle-check"></i></div></div>
          <div className="stat-value">₹38.5L</div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card">
          <div className="card-header"><h2 className="card-title">Monthly Payroll Trend</h2></div>
          <div className="chart-container"><canvas id="salaryChart"></canvas></div>
        </div>

        <div className="card">
          <div className="card-header"><h2 className="card-title">Salary Components</h2></div>
          <div className="chart-container"><canvas id="salaryPieChart"></canvas></div>
        </div>
      </div>
    </div>
  );
}
