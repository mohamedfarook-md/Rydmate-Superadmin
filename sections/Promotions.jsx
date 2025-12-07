import React from "react";

export default function Promotions() {
  return (
    <div id="promotions" className="section">
      <div className="page-header">
        <h1 className="page-title">Promotions Management</h1>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => alert("Create New Promotion")}>
            <i className="fa-solid fa-plus"></i> Create Promotion
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-label">Active Promotions</div>
            <div className="stat-icon">
              <i className="fa-solid fa-bullhorn"></i>
            </div>
          </div>
          <div className="stat-value">8</div>
        </div>
      </div>
    </div>
  );
}
