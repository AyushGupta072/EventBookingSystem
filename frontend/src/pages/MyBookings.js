import { useEffect, useState } from "react";
import api from "../api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const res = await api.get("/bookings/my");
        setBookings(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load bookings");
      }
    };
    loadBookings();
  }, []);

  return (
    <div>
      <h2 className="heading">My Bookings</h2>
      {bookings.length === 0 && (
        <p className="muted">No bookings found yet.</p>
      )}
      {bookings.map((b) => (
        <div className="card" key={b._id}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <h3>{b.event?.title}</h3>
              <p className="muted">Booking ID: {b._id}</p>
            </div>
            <span className="badge">{b.paymentStatus}</span>
          </div>
          <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
            Seats: <strong>{b.seats.join(", ")}</strong>
          </p>
          <p style={{ fontSize: "0.9rem" }}>
            Amount Paid: <strong>₹{b.totalAmount}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}

export default MyBookings;
