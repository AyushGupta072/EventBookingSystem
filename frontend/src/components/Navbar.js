import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-left">
          <div className="nav-logo-badge">EV</div>
          <div className="nav-brand-text">
            <span className="nav-brand-title">Eventify</span>
            <span className="nav-brand-sub">Smart ticket booking</span>
          </div>
        </div>

        <nav className="nav-links">
          <Link
            to="/events"
            className="nav-link"
            style={
              isActive("/events")
                ? { background: "rgba(15,23,42,0.85)", color: "#e5e7eb" }
                : {}
            }
          >
            Events
          </Link>

          {token && (
            <Link
              to="/bookings"
              className="nav-link"
              style={
                isActive("/bookings")
                  ? { background: "rgba(15,23,42,0.85)", color: "#e5e7eb" }
                  : {}
              }
            >
              My Bookings
            </Link>
          )}

          {role === "ADMIN" && (
            <Link
              to="/admin"
              className="nav-link"
              style={
                isActive("/admin")
                  ? { background: "rgba(15,23,42,0.85)", color: "#e5e7eb" }
                  : {}
              }
            >
              Admin
            </Link>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="nav-link"
                style={
                  isActive("/login")
                    ? { background: "rgba(15,23,42,0.85)", color: "#e5e7eb" }
                    : {}
                }
              >
                Login
              </Link>
              <Link to="/register" className="nav-link-primary">
                Sign up
              </Link>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
