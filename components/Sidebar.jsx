import React from "react";

function activateSidebarItem(evt) {
  // this mirrors original showSection behaviour by using event target.
  // We'll rely on showSection to change active item and sections.
}

export default function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar">
      <ul className="sidebar-menu">
        <li className="sidebar-item active" onClick={(e) => showSection('overview', e)}>
          <i className="fa-solid fa-chart-line"></i>
          <span>Overview</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('customers', e)}>
          <i className="fa-solid fa-users"></i>
          <span>Customers</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('drivers', e)}>
          <i className="fa-solid fa-car"></i>
          <span>Drivers</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('trips', e)}>
          <i className="fa-solid fa-route"></i>
          <span>Trip Tracking</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('deals', e)}>
          <i className="fa-solid fa-tags"></i>
          <span>Deals</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('promotions', e)}>
          <i className="fa-solid fa-bullhorn"></i>
          <span>Promotions</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('salary', e)}>
          <i className="fa-solid fa-wallet"></i>
          <span>Salary Management</span>
        </li>
        <li className="sidebar-item" onClick={(e) => showSection('revenue', e)}>
          <i className="fa-solid fa-dollar-sign"></i>
          <span>Revenue</span>
        </li>
      </ul>

      <button className="logout-btn" onClick={() => window.logout()}>
        <i className="fa-solid fa-arrow-right-from-bracket"></i>
        <span>Logout</span>
      </button>
    </aside>
  );
}

/* we define showSection globally so other components can call it like original.
   This preserves the same IDs and DOM behaviours. */
window.showSection = function (sectionId, event) {
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
  const el = document.getElementById(sectionId);
  if (el) el.classList.add("active");

  document.querySelectorAll(".sidebar-item").forEach((item) => item.classList.remove("active"));
  if (event && event.currentTarget) {
    event.currentTarget.classList.add("active");
  } else {
    const found = [...document.querySelectorAll(".sidebar-item")].find((it) =>
      it.textContent.trim().toLowerCase().includes(sectionId)
    );
    if (found) found.classList.add("active");
  }

  if (window.innerWidth <= 1024) {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("show");
  }

  setTimeout(() => {
    if (window.charts) Object.values(window.charts).forEach((c) => c && c.resize && c.resize());
  }, 100);
};
