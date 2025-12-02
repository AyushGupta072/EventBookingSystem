import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="card">
      <h1 className="heading">Welcome to Eventify 🎟️</h1>
      <p className="muted">
        Discover and book tickets for movies, concerts, and live events with a
        simple, modern booking experience.
      </p>
      <div style={{ marginTop: "1rem" }}>
        <Link to="/events" className="btn">
          Browse Events
        </Link>
      </div>
    </div>
  );
}

export default Home;
