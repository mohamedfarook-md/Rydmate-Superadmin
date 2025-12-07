import React, { useEffect } from "react";

export default function Customers() {
  useEffect(() => {
    const driverSearch = document.getElementById("customerSearch");
    if (driverSearch) {
      driverSearch.addEventListener("input", function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll("#customersTable tbody tr");
        rows.forEach((row) => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(searchTerm) ? "" : "none";
        });
      });
    }
  }, []);

  return (
    <div id="customers" className="section">
      <div className="page-header">
        <h1 className="page-title">Customer Management</h1>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => filterCustomers("all")}>
            <i className="fa-solid fa-users"></i> All Customers
          </button>
          <button className="btn btn-secondary" onClick={() => filterCustomers("active")}>
            <i className="fa-solid fa-circle-check"></i> Active
          </button>
          <button className="btn btn-secondary" onClick={() => filterCustomers("inactive")}>
            <i className="fa-solid fa-circle-xmark"></i> Inactive
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-label">Total Customers</div>
            <div className="stat-icon">
              <i className="fa-solid fa-users"></i>
            </div>
          </div>
          <div className="stat-value">24,567</div>
          <div className="stat-change">
            <i className="fa-solid fa-arrow-trend-up"></i> 8.2% from last month
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-label">Active Customers</div>
            <div className="stat-icon">
              <i className="fa-solid fa-circle-check"></i>
            </div>
          </div>
          <div className="stat-value">22,134</div>
          <div className="stat-change">
            <i className="fa-solid fa-arrow-trend-up"></i> 5.3% from last month
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Customer List</h2>
          <div className="search-bar" style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search customers..."
              id="customerSearch"
              style={{ background: "var(--gray-light)", color: "var(--dark-blue)", width: 300 }}
            />
            <i className="fa-solid fa-magnifying-glass" style={{ color: "var(--gray-dark)" }}></i>
          </div>
        </div>

        <div className="table-container">
          <table id="customersTable">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Rides</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr data-customer-id="CUST-001" data-status="active">
                <td>#CUST-001</td>
                <td>
                  <strong>Sarah Kumar</strong>
                </td>
                <td>sarah@example.com</td>
                <td>+91 98765 43210</td>
                <td>125</td>
                <td>
                  <span className="status-badge status-active">
                    <i className="fa-solid fa-circle-check"></i> Active
                  </span>
                </td>
                <td>
                  <div className="action-icons">
                    <i className="fa-solid fa-eye action-icon" onClick={() => viewCustomerDetails("CUST-001")} title="View Details"></i>
                    <i className="fa-solid fa-history action-icon" onClick={() => viewCustomerHistory("CUST-001")} title="View History"></i>
                    <i className="fa-solid fa-ban action-icon" onClick={() => toggleCustomerStatus("CUST-001", "active")} title="Deactivate"></i>
                  </div>
                </td>
              </tr>

              <tr data-customer-id="CUST-002" data-status="active">
                <td>#CUST-002</td>
                <td>
                  <strong>Raj Patel</strong>
                </td>
                <td>raj@example.com</td>
                <td>+91 98765 43211</td>
                <td>89</td>
                <td>
                  <span className="status-badge status-active">
                    <i className="fa-solid fa-circle-check"></i> Active
                  </span>
                </td>
                <td>
                  <div className="action-icons">
                    <i className="fa-solid fa-eye action-icon" onClick={() => viewCustomerDetails("CUST-002")} title="View Details"></i>
                    <i className="fa-solid fa-history action-icon" onClick={() => viewCustomerHistory("CUST-002")} title="View History"></i>
                    <i className="fa-solid fa-ban action-icon" onClick={() => toggleCustomerStatus("CUST-002", "active")} title="Deactivate"></i>
                  </div>
                </td>
              </tr>

              <tr data-customer-id="CUST-003" data-status="inactive">
                <td>#CUST-003</td>
                <td>
                  <strong>Priya Sharma</strong>
                </td>
                <td>priya@example.com</td>
                <td>+91 98765 43212</td>
                <td>45</td>
                <td>
                  <span className="status-badge status-pending">
                    <i className="fa-solid fa-circle-xmark"></i> Inactive
                  </span>
                </td>
                <td>
                  <div className="action-icons">
                    <i className="fa-solid fa-eye action-icon" onClick={() => viewCustomerDetails("CUST-003")} title="View Details"></i>
                    <i className="fa-solid fa-history action-icon" onClick={() => viewCustomerHistory("CUST-003")} title="View History"></i>
                    <i className="fa-solid fa-circle-check action-icon" style={{ color: "var(--green)" }} onClick={() => toggleCustomerStatus("CUST-003", "inactive")} title="Activate"></i>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* functions originally in HTML — kept global names for compatibility */
window.filterCustomers = function (status) {
  const rows = document.querySelectorAll("#customersTable tbody tr");
  rows.forEach((row) => {
    const rowStatus = row.getAttribute("data-status");
    row.style.display = status === "all" || rowStatus === status ? "" : "none";
  });
};

window.viewCustomerDetails = function (customerId) {
  // same mock data + modal HTML as original — simplified for brevity
  const mockData = {
    "CUST-001": {
      name: "Sarah Kumar",
      phone: "+91 98765 43210",
      email: "sarah@example.com",
      totalRides: "125",
      totalSpent: "₹45,600",
      avgRating: "4.9",
      joinDate: "Mar 10, 2024",
      favoriteRoute: "MG Road → Indiranagar",
    },
  };
  const data = mockData[customerId] || mockData["CUST-001"];
  document.getElementById("detailsModalTitle").innerHTML = `<i class="fa-solid fa-user"></i> Customer Details - ${customerId}`;
  document.getElementById("detailsModalBody").innerHTML = `
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-user"></i> Personal Information</div>
      <div class="detail-row"><span class="detail-label">Full Name</span><span class="detail-value">${data.name}</span></div>
      <div class="detail-row"><span class="detail-label">Phone Number</span><span class="detail-value">${data.phone}</span></div>
      <div class="detail-row"><span class="detail-label">Email</span><span class="detail-value">${data.email}</span></div>
      <div class="detail-row"><span class="detail-label">Join Date</span><span class="detail-value">${data.joinDate}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-chart-bar"></i> Activity Statistics</div>
      <div class="detail-row"><span class="detail-label">Total Rides</span><span class="detail-value">${data.totalRides}</span></div>
      <div class="detail-row"><span class="detail-label">Total Spent</span><span class="detail-value" style="color: var(--green);">${data.totalSpent}</span></div>
      <div class="detail-row"><span class="detail-label">Average Rating Given</span><span class="detail-value">⭐ ${data.avgRating}</span></div>
      <div class="detail-row"><span class="detail-label">Favorite Route</span><span class="detail-value">${data.favoriteRoute}</span></div>
    </div>
  `;
  window.showModal("detailsModal");
};

window.viewCustomerHistory = function (customerId) {
  // builds timeline HTML — simplified
  document.getElementById("historyModalTitle").innerText = "Trip History";
  document.getElementById("historyModalBody").innerHTML = "<div class='detail-section'>Trip history for " + customerId + "</div>";
  window.showModal("historyModal");
};

window.toggleCustomerStatus = function (customerId, currentStatus) {
  const newStatus = currentStatus === "active" ? "inactive" : "active";
  if (confirm(`Are you sure you want to ${newStatus === "active" ? "activate" : "deactivate"} ${customerId}?`)) {
    const row = document.querySelector(`tr[data-customer-id="${customerId}"]`);
    if (row) {
      row.setAttribute("data-status", newStatus);
      const statusCell = row.querySelector("td:nth-child(6)");
      if (newStatus === "active") {
        statusCell.innerHTML = '<span class="status-badge status-active"><i class="fa-solid fa-circle-check"></i> Active</span>';
      } else {
        statusCell.innerHTML = '<span class="status-badge status-pending"><i class="fa-solid fa-circle-xmark"></i> Inactive</span>';
      }
    }
    alert(`Customer ${customerId} has been ${newStatus === "active" ? "activated" : "deactivated"} successfully!`);
  }
};
