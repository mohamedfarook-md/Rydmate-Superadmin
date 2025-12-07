import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-btn" onClick={() => window.toggleSidebar()}>
          <i className="fa-solid fa-bars"></i>
        </button>
        <div className="navbar-brand">
          Rydmate <span>SUPER ADMIN</span>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-bar">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search anything..." id="searchInput" />
        </div>

        <div className="notification-icon" onClick={() => window.toggleNotifications()}>
          <i className="fa-solid fa-bell"></i>
          <span className="notification-badge">8</span>
        </div>

        <div className="admin-info" onClick={() => alert("Admin profile clicked")}>
          <div className="admin-details">
            <div className="admin-name">Admin User</div>
            <div className="admin-role">Super Administrator</div>
          </div>
          <div className="admin-avatar">AU</div>
        </div>
      </div>
    </nav>
  );
}
