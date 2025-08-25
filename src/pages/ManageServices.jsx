import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ManageServices({ salonId }) {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Fetch all services for the salon
  useEffect(() => {
    if (!salonId) return;
    const token = localStorage.getItem("token");
    axios
      .get(`http://localhost:8081/api/owner/services/${salonId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, [salonId]);

  // Add new service
  const handleAddService = () => {
    const token = localStorage.getItem("token");
    axios
      .post(
        `http://localhost:8081/api/owner/services/${salonId}`,
        { name, price },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setServices([...services, res.data]);
        setName("");
        setPrice("");
      })
      .catch((err) => console.error(err));
  };

  // Delete service
  const handleDeleteService = (id) => {
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:8081/api/owner/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => setServices(services.filter((s) => s.id !== id)))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>Manage Services</h2>

      {/* Add Service Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Service Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={handleAddService}>Add Service</button>
      </div>

      {/* Services List */}
      <ul>
        {services.map((service) => (
          <li key={service.id}>
            {service.name} - ₹{service.price}{" "}
            <button onClick={() => handleDeleteService(service.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
