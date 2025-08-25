import React, { useState } from "react";
import "../styles/OwnerLogin.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const OwnerLogin = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleOwnerLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.email || !form.password) {
      setError("Username, Email, and Password are required.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8081/api/users/login", {
        username: form.username,
        email: form.email,
        password: form.password,
      });

      // Check if role is OWNER
      if (res.data.role !== "OWNER") {
        setError("Access denied. This login is for owners only.");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("ownerId", res.data.ownerId);
      localStorage.setItem("ownerName", res.data.username);
      localStorage.setItem("ownerEmail", res.data.email);

      alert(`Welcome ${res.data.username || "Owner"}!`);
      navigate("/owner");
    } catch (err) {
      console.error(err);
      setError("Login failed. Please check credentials.");
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-form-wrapper">
        <h2 className="admin-login-title">Owner Login</h2>

        <form className="admin-login-form" onSubmit={handleOwnerLogin}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="admin-login-input"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="admin-login-input"
            required
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="password-input"
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide Password" : "Show Password"}
            >
              {showPassword ? "👁" : "👁‍🗨"}
            </span>
          </div>

          {error && <p className="admin-login-error">{error}</p>}

          <button type="submit" className="admin-login-button">
            Login
          </button>
        </form>

        <p className="register-link-text">
          Don’t have an account?
          <Link
            to="/owner-auth"
            style={{
              color: "#0A2342",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default OwnerLogin;
