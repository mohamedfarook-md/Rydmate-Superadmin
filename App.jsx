import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Modal from "./components/Modal";

import Overview from "./sections/Overview";
import Customers from "./sections/Customers";
import Drivers from "./sections/Drivers";
import Trips from "./sections/Trips";
import Deals from "./sections/Deals";
import Promotions from "./sections/Promotions";
import Salary from "./sections/Salary";
import Revenue from "./sections/Revenue";

const App = () => {
  useEffect(() => {
    // keep global functions available (converted from original)
    window.toggleNotifications = () => alert("Notifications panel - 8 new notifications");
    window.logout = function () {
      if (confirm("Are you sure you want to logout?")) {
        alert("Logging out...");
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    };

    window.toggleSidebar = function () {
      const sidebar = document.getElementById("sidebar");
      const overlay = document.getElementById("sidebarOverlay");
      sidebar.classList.toggle("open");
      overlay.classList.toggle("show");
    };

    // Show/hide modal helpers
    window.showModal = function (modalId) {
      const el = document.getElementById(modalId);
      if (el) el.classList.add("show");
    };
    window.closeModal = function (modalId) {
      const el = document.getElementById(modalId);
      if (el) el.classList.remove("show");
    };

    // preserve chart resizing calls array used by sections
    window.charts = window.charts || {};

    // handle click outside a modal to close (keeps original behaviour)
    window.onclick = function (event) {
      if (event.target.classList && event.target.classList.contains("modal")) {
        event.target.classList.remove("show");
      }
    };
  }, []);

  return (
    <div className="app-root">
      <div className="sidebar-overlay" id="sidebarOverlay" onClick={() => window.toggleSidebar()}></div>

      <Navbar />
      <Sidebar />

      <main className="main-content">
        <Overview />
        <Customers />
        <Drivers />
        <Trips />
        <Deals />
        <Promotions />
        <Salary />
        <Revenue />
      </main>

      <Modal id="detailsModal" titleId="detailsModalTitle" bodyId="detailsModalBody" />
      <Modal id="historyModal" titleId="historyModalTitle" bodyId="historyModalBody" />
      <Modal id="addDriverModal" titleId="addDriverModalTitle" bodyId="addDriverModalBody" />
    </div>
  );
};

export default App;
