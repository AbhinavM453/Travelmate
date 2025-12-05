import { Link } from "react-router-dom";

export default function UserHome() {

  const handleLogout = () => {
    localStorage.removeItem("access");
    window.location.href = "/";
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/userhome">
            Travel Explorer
          </Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/destinations">Destinations</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/bookings">My Bookings</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/reviews">Reviews</Link>
              </li>
            </ul>

            <button className="btn btn-light text-danger fw-bold" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Body Content */}
      <div className="container text-center mt-5">
        <h1 className="fw-bold">Welcome to Travel Explorer 🧳✈️</h1>
        <p className="lead mt-3">Plan your trips, book destinations, and share reviews!</p>
      </div>
    </>
  );
}
