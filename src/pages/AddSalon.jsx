import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AddSalon() {
  const [salon, setSalon] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    contact: "",
    latitude: "",
    longitude: ""
  });
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // Fetch salon if exists
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/salons", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        if (res.data.length > 0) {
          setSalon(res.data[0]); // show existing salon details
        }
      })
      .catch((err) => console.error("Error fetching salon:", err))
      .finally(() => setLoading(false));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8081/api/owner/salons", formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setSalon(res.data))
      .catch((err) => console.error("Error creating salon:", err));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <style>{`
        .salon-container {
          max-width: 500px;
          margin: auto;
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .salon-container h2 {
          text-align: center;
          margin-bottom: 20px;
        }
        .salon-container input {
          width: 100%;
          padding: 8px;
          margin: 8px 0;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .salon-container button {
          background: #007bff;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 5px;
          cursor: pointer;
          width: 100%;
          font-size: 16px;
        }
        .salon-container button:hover {
          background: #0056b3;
        }
        .salon-details {
          text-align: center;
        }
        .salon-details h3 {
          margin-bottom: 10px;
        }
      `}</style>

      <div className="salon-container">
        {!salon ? (
          <>
            <h2>Add Salon</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Salon Name"
                required
              />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                required
              />
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                required
              />
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Contact Number"
                required
              />
              <input
                type="number"
                step="0.0001"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                placeholder="Latitude"
                required
              />
              <input
                type="number"
                step="0.0001"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                placeholder="Longitude"
                required
              />
              <button type="submit">Save Salon</button>
            </form>
          </>
        ) : (
          <div className="salon-details">
            <h3>{salon.name}</h3>
            <p>{salon.address}</p>
            <p>{salon.city}</p>
            <p>📞 {salon.contact}</p>
            <p>🌍 Lat: {salon.latitude}, Lng: {salon.longitude}</p>
          </div>
        )}
      </div>
    </>
  );
}
