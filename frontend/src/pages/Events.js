import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await api.get("/events");
        setEvents(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load events");
      }
    };
    loadEvents();
  }, []);

  return (
    <section>
      <div className="section-header">
        <div className="section-eyebrow">Browse</div>
        <h2 className="heading">Upcoming events</h2>
        <p className="muted">
          These events are fetched from your backend API
          (<code>/api/events</code>) and rendered dynamically.
        </p>
      </div>

      <div className="grid">
        {events.length === 0 && (
          <p className="muted">No events found. Login as admin to add one.</p>
        )}

        {events.map((ev) => (
          <article className="event-card" key={ev._id}>
            <h3 className="event-title">{ev.title}</h3>
            <p className="event-desc">{ev.description}</p>

            <div className="event-meta">
              {ev.category && <span className="tag">{ev.category}</span>}
              {ev.city && <span className="tag">{ev.city}</span>}
              {ev.venueName && <span className="tag">{ev.venueName}</span>}
            </div>

            <p className="price-line">
              From <strong>₹{ev.basePrice}</strong>
            </p>

            <Link
              to={`/events/${ev._id}`}
              className="btn"
              style={{ marginTop: "0.75rem" }}
            >
              View & book seats
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Events;
