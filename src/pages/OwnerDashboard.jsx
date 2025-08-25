import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export default function OwnerDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f8f9fa;
        }

        .dashboard-container {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          width: 250px;
          background-color: #1f1f1f;
          color: white;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .sidebar h2 {
          margin-bottom: 20px;
          font-size: 20px;
        }

        .sidebar ul {
          list-style: none;
          padding: 0;
        }

        .sidebar li {
          margin-bottom: 15px;
        }

        .sidebar a {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          padding: 8px 10px;
          border-radius: 5px;
          transition: background 0.3s ease;
        }

        .sidebar a:hover {
          background-color: #343a40;
        }

        .logout-button {
          background-color: #dc3545;
          color: white;
          border: none;
          padding: 8px 10px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
          transition: background 0.3s ease;
          margin-top: auto;
        }

        .logout-button:hover {
          background-color: #b02a37;
        }

        .main-content {
          flex: 1;
          padding: 20px;
          background-color: #ffffff;
        }
      `}</style>

      <div className="dashboard-container">
        <div className="sidebar">
          <h2>Owner Dashboard</h2>
          <ul>
            <li>
              <Link to="/add-salon">🏢 Add Salon</Link>
            </li>
            <li>
              <Link to="/services">💈 Manage Services</Link>
            </li>
            <li>
              <Link to="/bookings">📆 View Bookings</Link>
            </li>
          </ul>
          <button onClick={handleLogout} className="logout-button">
            🚪 Logout
          </button>
        </div>

        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </>
  );
}
