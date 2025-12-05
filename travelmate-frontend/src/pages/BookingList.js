import { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeaders } from "../api/auth";

export default function BookingList() {
  const BASE_URL = "http://127.0.0.1:8000/api/bookings/";
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({
    destination: "",
    start_date: "",
    end_date: "",
  });

  const loadBookings = () => {
    axios.get(BASE_URL, getAuthHeaders()).then((res) => {
      setBookings(res.data);
    });
  };

  const createBooking = (e) => {
    e.preventDefault();
    axios.post(BASE_URL, form, getAuthHeaders()).then(() => {
      loadBookings();
      setForm({ destination: "", start_date: "", end_date: "" });
    });
  };

  const deleteBooking = (id) => {
    axios.delete(`${BASE_URL}${id}/`, getAuthHeaders()).then(loadBookings);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Bookings</h2>

      {/* Booking Form */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Create Booking</h5>
          <form className="row g-3" onSubmit={createBooking}>
            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder="Destination ID"
                value={form.destination}
                onChange={(e) =>
                  setForm({ ...form, destination: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
                value={form.start_date}
                onChange={(e) =>
                  setForm({ ...form, start_date: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
                value={form.end_date}
                onChange={(e) =>
                  setForm({ ...form, end_date: e.target.value })
                }
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">
                Book
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Booking List */}
      <div className="row">
        {bookings.map((b) => (
          <div key={b.id} className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Destination ID: {b.destination}</h5>
                <p className="card-text">
                  <strong>From:</strong> {b.start_date} <br />
                  <strong>To:</strong> {b.end_date} <br />
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      b.status === "Cancelled"
                        ? "text-danger"
                        : "text-success"
                    }
                  >
                    {b.status}
                  </span>
                </p>
                <button
                  className="btn btn-danger mt-auto"
                  onClick={() => deleteBooking(b.id)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
