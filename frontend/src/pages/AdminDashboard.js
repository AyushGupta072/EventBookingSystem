import { useState } from "react";
import api from "../api";

function AdminDashboard() {
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [venueName, setVenueName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [totalSeats, setTotalSeats] = useState(50);
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/events", {
        title,
        description: "",
        category,
        dateTime,
        city,
        venueName,
        address,
        basePrice: Number(basePrice),
        totalSeats: Number(totalSeats),
      });
      alert(`Event created: ${res.data.title}`);
      setTitle("");
      setCity("");
      setVenueName("");
      setAddress("");
      setCategory("");
      setBasePrice("");
      setDateTime("");
      setTotalSeats(50);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Failed to create event (Admin only)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="heading">Admin Dashboard</h2>
      <p className="muted" style={{ marginBottom: "1rem" }}>
        Create new events. Only admin users can access this in a real app.
      </p>
      <div className="card" style={{ maxWidth: "520px" }}>
        <h3 style={{ marginBottom: "0.75rem" }}>Create New Event</h3>
        <form onSubmit={handleCreate}>
          <label className="label">Title</label>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label className="label">Category</label>
          <input
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <label className="label">City</label>
          <input
            className="input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />

          <label className="label">Venue Name</label>
          <input
            className="input"
            value={venueName}
            onChange={(e) => setVenueName(e.target.value)}
          />

          <label className="label">Address</label>
          <input
            className="input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <label className="label">Base Price (₹)</label>
          <input
            className="input"
            type="number"
            value={basePrice}
            onChange={(e) => setBasePrice(e.target.value)}
            required
          />

          <label className="label">Date & Time</label>
          <input
            className="input"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            required
          />

          <label className="label">Total Seats</label>
          <input
            className="input"
            type="number"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
          />

          <button
            className="btn"
            type="submit"
            disabled={loading}
            style={{ marginTop: "0.5rem" }}
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminDashboard;
