import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

const seatRows = ["A", "B", "C", "D", "E"];
const seatsPerRow = 8;

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await api.get(`/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load event");
      }
    };
    loadEvent();
  }, [id]);

  if (!event) {
    return <div className="card">Loading event...</div>;
  }

  const isSeatBooked = (code) =>
    event.bookedSeats && event.bookedSeats.includes(code);

  const isSeatSelected = (code) => selectedSeats.includes(code);

  const toggleSeat = (code) => {
    if (isSeatBooked(code)) return;
    setSelectedSeats((prev) =>
      prev.includes(code) ? prev.filter((s) => s !== code) : [...prev, code]
    );
  };

  const totalAmount = selectedSeats.length * event.basePrice;

  const handleBook = async () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/bookings", {
        eventId: event._id,
        seats: selectedSeats,
      });
      alert(
        `Booking confirmed! Booking ID: ${res.data._id}\nSeats: ${selectedSeats.join(
          ", "
        )}`
      );
      setSelectedSeats([]);
      const updated = await api.get(`/events/${id}`);
      setEvent(updated.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="heading">{event.title}</h2>
      <p className="muted">{event.description}</p>
      <p style={{ marginTop: "0.5rem" }}>
        <span className="tag">{event.category}</span>
        <span className="tag">{event.city}</span>
      </p>
      <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
        Venue: <strong>{event.venueName}</strong> – {event.address}
      </p>
      <p style={{ fontSize: "0.9rem" }}>
        Base Price: <strong>₹{event.basePrice}</strong> per seat
      </p>

      <h3 style={{ marginTop: "1rem", fontSize: "1rem" }}>Select Seats</h3>
      <p className="muted" style={{ marginBottom: "0.5rem" }}>
        Grey = booked, Blue = selected, White = available.
      </p>

      <div className="seat-grid">
        {seatRows.map((row) =>
          Array.from({ length: seatsPerRow }).map((_, idx) => {
            const code = `${row}${idx + 1}`;
            const booked = isSeatBooked(code);
            const selected = isSeatSelected(code);
            return (
              <div
                key={code}
                className={`seat ${booked ? "booked" : ""} ${
                  selected ? "selected" : ""
                }`}
                onClick={() => toggleSeat(code)}
              >
                {code}
              </div>
            );
          })
        )}
      </div>

      <div style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
        <p>
          Selected Seats:{" "}
          {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
        </p>
        <p>
          Total Amount: <strong>₹{totalAmount}</strong>
        </p>
      </div>

      <button
        className="btn"
        style={{ marginTop: "0.75rem" }}
        onClick={handleBook}
        disabled={loading}
      >
        {loading ? "Booking..." : "Confirm Booking"}
      </button>
    </div>
  );
}

export default EventDetails;
