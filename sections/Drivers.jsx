import React, { useEffect } from "react";
import Chart from "chart.js/auto";
export default function Drivers() {
  useEffect(() => {
    const tabAll = document.querySelector(".tab");
    // wire up search
    const driverSearch = document.getElementById("driverSearch");
    if (driverSearch) {
      driverSearch.addEventListener("input", function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll("#driversTable tbody tr");
        rows.forEach((row) => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(searchTerm) ? "" : "none";
        });
      });
    }

    // Leaderboard charts
    const leaderboardCtx = document.getElementById("leaderboardChart");
    if (leaderboardCtx && !window.charts.leaderboard) {
      window.charts.leaderboard = new Chart(leaderboardCtx.getContext("2d"), {
        type: "bar",
        data: {
          labels: ["John", "Sarah", "Rajesh", "Mike", "David"],
          datasets: [{ label: "Trips", data: [1156, 892, 1089, 892, 654] }],
        },
        options: { maintainAspectRatio: false },
      });
    }

    const ratingsCtx = document.getElementById("ratingsChart");
    if (ratingsCtx && !window.charts.ratings) {
      window.charts.ratings = new Chart(ratingsCtx.getContext("2d"), {
        type: "pie",
        data: {
          labels: ["5★", "4★", "3★"],
          datasets: [{ data: [70, 25, 5] }],
        },
        options: { maintainAspectRatio: false },
      });
    }
  }, []);

  return (
    <div id="drivers" className="section">
      <div className="page-header">
        <h1 className="page-title">Driver Management</h1>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => window.showAddDriverForm()}>
            <i className="fa-solid fa-plus"></i> Add New Driver
          </button>
          <button className="btn btn-secondary" onClick={() => filterDrivers("active")}>
            <i className="fa-solid fa-circle-check"></i> Active
          </button>
          <button className="btn btn-secondary" onClick={() => filterDrivers("inactive")}>
            <i className="fa-solid fa-circle-xmark"></i> Inactive
          </button>
        </div>
      </div>

      <div className="tabs">
        <div className="tab active" onClick={() => switchDriverTab("all")}>
          <i className="fa-solid fa-list"></i> All Drivers
        </div>
        <div className="tab" onClick={() => switchDriverTab("leaderboard")}>
          <i className="fa-solid fa-trophy"></i> Leaderboard
        </div>
      </div>

      <div id="allDriversTab" className="tab-content active">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Driver List</h2>
            <div className="search-bar" style={{ position: "relative" }}>
              <input type="text" placeholder="Search drivers..." id="driverSearch" style={{ background: "var(--gray-light)", color: "var(--dark-blue)", width: 300 }} />
              <i className="fa-solid fa-magnifying-glass" style={{ color: "var(--gray-dark)" }}></i>
            </div>
          </div>

          <div className="table-container">
            <table id="driversTable">
              <thead>
                <tr>
                  <th>Driver ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Vehicle</th>
                  <th>Total Rides</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr data-driver-id="DRV-2584" data-status="active">
                  <td>#DRV-2584</td>
                  <td>
                    <strong>John Driver</strong>
                  </td>
                  <td>+91 98765 12345</td>
                  <td>Honda City - KA01AB1234</td>
                  <td>1,247</td>
                  <td>⭐ 4.8</td>
                  <td>
                    <span className="status-badge status-active">
                      <i className="fa-solid fa-circle-check"></i> Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icons">
                      <i className="fa-solid fa-eye action-icon" onClick={() => viewDriverDetails("DRV-2584")} title="View Details"></i>
                      <i className="fa-solid fa-history action-icon" onClick={() => viewDriverHistory("DRV-2584")} title="View History"></i>
                      <i className="fa-solid fa-pen-to-square action-icon" onClick={() => editDriver("DRV-2584")} title="Edit"></i>
                      <i className="fa-solid fa-ban action-icon" onClick={() => toggleDriverStatus("DRV-2584", "active")} title="Deactivate"></i>
                    </div>
                  </td>
                </tr>

                <tr data-driver-id="DRV-2585" data-status="active">
                  <td>#DRV-2585</td>
                  <td>
                    <strong>Sarah Johnson</strong>
                  </td>
                  <td>+91 98765 12346</td>
                  <td>Maruti Swift - KA02CD5678</td>
                  <td>1,156</td>
                  <td>⭐ 4.9</td>
                  <td>
                    <span className="status-badge status-active">
                      <i className="fa-solid fa-circle-check"></i> Active
                    </span>
                  </td>
                  <td>
                    <div className="action-icons">
                      <i className="fa-solid fa-eye action-icon" onClick={() => viewDriverDetails("DRV-2585")} title="View Details"></i>
                      <i className="fa-solid fa-history action-icon" onClick={() => viewDriverHistory("DRV-2585")} title="View History"></i>
                      <i className="fa-solid fa-pen-to-square action-icon" onClick={() => editDriver("DRV-2585")} title="Edit"></i>
                      <i className="fa-solid fa-ban action-icon" onClick={() => toggleDriverStatus("DRV-2585", "active")} title="Deactivate"></i>
                    </div>
                  </td>
                </tr>

                <tr data-driver-id="DRV-2586" data-status="inactive">
                  <td>#DRV-2586</td>
                  <td>
                    <strong>Rajesh Kumar</strong>
                  </td>
                  <td>+91 98765 12347</td>
                  <td>Hyundai Verna - KA03EF9012</td>
                  <td>1,089</td>
                  <td>⭐ 4.7</td>
                  <td>
                    <span className="status-badge status-pending">
                      <i className="fa-solid fa-circle-xmark"></i> Inactive
                    </span>
                  </td>
                  <td>
                    <div className="action-icons">
                      <i className="fa-solid fa-eye action-icon" onClick={() => viewDriverDetails("DRV-2586")} title="View Details"></i>
                      <i className="fa-solid fa-history action-icon" onClick={() => viewDriverHistory("DRV-2586")} title="View History"></i>
                      <i className="fa-solid fa-pen-to-square action-icon" onClick={() => editDriver("DRV-2586")} title="Edit"></i>
                      <i className="fa-solid fa-circle-check action-icon" style={{ color: "var(--green)" }} onClick={() => toggleDriverStatus("DRV-2586", "inactive")} title="Activate"></i>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="leaderboardTab" className="tab-content">
        <div className="leaderboard-card">
          <div className="leaderboard-header">
            <h2>
              <i className="fa-solid fa-trophy" style={{ color: "#FFD700" }}></i> Driver Leaderboard
            </h2>
            <p>Top performers based on total trips completed this month</p>
          </div>

          <div className="leaderboard-item">
            <div className="leaderboard-rank gold">1</div>
            <div className="medal-icon">🥇</div>
            <div className="leaderboard-avatar" style={{ background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" }}>
              JD
            </div>
            <div className="leaderboard-info">
              <div className="leaderboard-name">John Driver</div>
              <div className="leaderboard-stats">
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-route"></i>
                  <span>1,156 trips</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-star"></i>
                  <span>4.9 rating</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-indian-rupee-sign"></i>
                  <span>₹3.5L earned</span>
                </div>
              </div>
            </div>
            <div className="leaderboard-badge" style={{ background: "linear-gradient(135deg, #C0C0C0 0%, #808080 100%)" }}>
              1,156
            </div>
          </div>
           <div className="leaderboard-item">
            <div className="leaderboard-rank gold">2</div>
            <div className="medal-icon">🥇</div>
            <div className="leaderboard-avatar" style={{ background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" }}>
              JD
            </div>
            <div className="leaderboard-info">
              <div className="leaderboard-name">John Driver</div>
              <div className="leaderboard-stats">
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-route"></i>
                  <span>1,156 trips</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-star"></i>
                  <span>4.9 rating</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-indian-rupee-sign"></i>
                  <span>₹3.5L earned</span>
                </div>
              </div>
            </div>
            <div className="leaderboard-badge" style={{ background: "linear-gradient(135deg, #C0C0C0 0%, #808080 100%)" }}>
              1,156
            </div>
          </div>
           <div className="leaderboard-item">
            <div className="leaderboard-rank gold">3</div>
            <div className="medal-icon"></div>
            <div className="leaderboard-avatar" style={{ background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" }}>
              JD
            </div>
            <div className="leaderboard-info">
              <div className="leaderboard-name">John Driver</div>
              <div className="leaderboard-stats">
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-route"></i>
                  <span>1,156 trips</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-star"></i>
                  <span>4.9 rating</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-indian-rupee-sign"></i>
                  <span>₹3.5L earned</span>
                </div>
              </div>
            </div>
            <div className="leaderboard-badge" style={{ background: "linear-gradient(135deg, #C0C0C0 0%, #808080 100%)" }}>
              1,156
            </div>
          </div>
           <div className="leaderboard-item">
            <div className="leaderboard-rank gold">4</div>
            <div className="medal-icon"></div>
            <div className="leaderboard-avatar" style={{ background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" }}>
              JD
            </div>
            <div className="leaderboard-info">
              <div className="leaderboard-name">John Driver</div>
              <div className="leaderboard-stats">
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-route"></i>
                  <span>1,156 trips</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-star"></i>
                  <span>4.9 rating</span>
                </div>
                <div className="leaderboard-stat">
                  <i className="fa-solid fa-indian-rupee-sign"></i>
                  <span>₹3.5L earned</span>
                </div>
              </div>
            </div>
            <div className="leaderboard-badge" style={{ background: "linear-gradient(135deg, #C0C0C0 0%, #808080 100%)" }}>
              1,156
            </div>
          </div>
          

          {/* more leaderboard items omitted for brevity */}
        </div>

        <div className="leaderboard-chart">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Performance Comparison</h2>
            </div>
            <div className="chart-container">
              <canvas id="leaderboardChart"></canvas>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Rating Distribution</h2>
            </div>
            <div className="chart-container">
              <canvas id="ratingsChart"></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* global functions from original */
window.switchDriverTab = function (tab) {
  document.getElementById("allDriversTab").classList.toggle("active", tab === "all");
  document.getElementById("leaderboardTab").classList.toggle("active", tab === "leaderboard");
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  const tabEls = [...document.querySelectorAll(".tab")];
  if (tab === "all") tabEls[0].classList.add("active");
  else tabEls[1].classList.add("active");
};

window.filterDrivers = function (status) {
  const rows = document.querySelectorAll("#driversTable tbody tr");
  rows.forEach((row) => {
    const rowStatus = row.getAttribute("data-status");
    row.style.display = status === "all" || rowStatus === status ? "" : "none";
  });
};

window.viewDriverDetails = function (driverId) {
  // uses mockData from original file — simplified
  const mockData = {
  "DRV-2584": {
    name: "John Driver",
    phone: "+91 98765 12345",
    email: "john.driver@example.com",
    license: "KA-01-2023-0012345",
    vehicle: "Honda City",
    vehicleNumber: "KA01AB1234",
    rating: "4.8",
    totalTrips: "1,247",
    totalEarnings: "₹3,80,000",
    joinDate: "Jan 15, 2024",
  },
};

  const data = mockData[driverId] || mockData["DRV-2584"];
  document.getElementById("detailsModalTitle").innerHTML = `<i class="fa-solid fa-car"></i> Driver Details - ${driverId}`;
  document.getElementById("detailsModalBody").innerHTML = `
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-user"></i> Personal Information</div>
      <div class="detail-row"><span class="detail-label">Full Name</span><span class="detail-value">${data.name}</span></div>
      <div class="detail-row"><span class="detail-label">Phone Number</span><span class="detail-value">${data.phone}</span></div>
      <div class="detail-row"><span class="detail-label">Email</span><span class="detail-value">${data.email}</span></div>
      <div class="detail-row"><span class="detail-label">License Number</span><span class="detail-value">${data.license}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-car-side"></i> Vehicle Information</div>
      <div class="detail-row"><span class="detail-label">Vehicle Model</span><span class="detail-value">${data.vehicle}</span></div>
      <div class="detail-row"><span class="detail-label">Vehicle Number</span><span class="detail-value">${data.vehicleNumber}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-title"><i class="fa-solid fa-chart-line"></i> Performance Metrics</div>
      <div class="detail-row"><span class="detail-label">Rating</span><span class="detail-value">⭐ ${data.rating}</span></div>
      <div class="detail-row"><span class="detail-label">Total Trips</span><span class="detail-value">${data.totalTrips}</span></div>
      <div class="detail-row"><span class="detail-label">Total Earnings</span><span class="detail-value" style="color: var(--green);">${data.totalEarnings}</span></div>
    </div>
  `;
  window.showModal("detailsModal");
};

window.viewDriverHistory = function (driverId) {
  document.getElementById("historyModalTitle").innerText = "Driver History";
  document.getElementById("historyModalBody").innerHTML = "<div class='detail-section'>Driver history for " + driverId + "</div>";
  window.showModal("historyModal");
};

window.editDriver = function (driverId) {
  alert(`Opening edit form for driver ${driverId}...`);
};

window.showAddDriverForm = function () {
  // we will populate addDriverModalBody with the form HTML (from original)
  const body = document.getElementById("addDriverModalBody");
  if (!body) return;
  body.innerHTML = `
    <div style="padding:1.5rem;">
      <h3>Add New Driver</h3>
      <form id="addDriverForm">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input type="text" class="form-input" required placeholder="John Doe" />
          </div>
          <div class="form-group">
            <label class="form-label">Phone *</label>
            <input type="text" class="form-input" required placeholder="+91 98765 12345"/>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">License Number *</label>
            <input type="text" class="form-input" required placeholder="KA-01-2023-0012345"/>
          </div>
          <div class="form-group">
            <label class="form-label">License Expiry *</label>
            <input type="date" class="form-input" required />
          </div>
        </div>
        <div style="display:flex; gap:1rem; margin-top:1rem;">
          <button type="submit" class="btn btn-primary" style="flex:1;"><i class="fa-solid fa-check"></i> Add Driver</button>
          <button type="button" class="btn btn-secondary" style="flex:1;" onclick="closeModal('addDriverModal')"><i class="fa-solid fa-xmark"></i> Cancel</button>
        </div>
      </form>
    </div>
  `;

  // add submit handler (preserve original behaviour)
  setTimeout(() => {
    const form = document.getElementById("addDriverForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Driver added successfully! Driver ID: #DRV-" + Math.floor(Math.random() * 10000));
        window.closeModal("addDriverModal");
        form.reset();
      });
    }
  }, 100);

  window.showModal("addDriverModal");
};

window.toggleDriverStatus = function (driverId, currentStatus) {
  const newStatus = currentStatus === "active" ? "inactive" : "active";
  const action = newStatus === "active" ? "activate" : "deactivate";
  if (confirm(`Are you sure you want to ${action} driver ${driverId}?`)) {
    const row = document.querySelector(`tr[data-driver-id="${driverId}"]`);
    if (row) {
      row.setAttribute("data-status", newStatus);
      const statusCell = row.querySelector("td:nth-child(7)");
      if (newStatus === "active") {
        statusCell.innerHTML = '<span class="status-badge status-active"><i class="fa-solid fa-circle-check"></i> Active</span>';
      } else {
        statusCell.innerHTML = '<span class="status-badge status-pending"><i class="fa-solid fa-circle-xmark"></i> Inactive</span>';
      }
      const actionCell = row.querySelector("td:last-child .action-icons");
      const lastIcon = actionCell.querySelector("i:last-child");
      if (newStatus === "active") {
        lastIcon.className = "fa-solid fa-ban action-icon";
        lastIcon.title = "Deactivate";
        lastIcon.onclick = function () {
          window.toggleDriverStatus(driverId, "active");
        };
      } else {
        lastIcon.className = "fa-solid fa-circle-check action-icon";
        lastIcon.style.color = "var(--green)";
        lastIcon.title = "Activate";
        lastIcon.onclick = function () {
          window.toggleDriverStatus(driverId, "inactive");
        };
      }
    }
    alert(`Driver ${driverId} has been ${action}d successfully!`);
  }
};
