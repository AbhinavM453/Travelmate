import axios from "axios";
import { useState, useEffect } from "react";
import { getAuthHeaders } from "../api/auth";

export default function Reviews() {
  const BASE_URL = "http://127.0.0.1:8000/api/reviews/";
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    destination: "",
    rating: "",
    comment: "",
  });

  const loadReviews = () => {
    axios.get(BASE_URL, getAuthHeaders()).then((res) => {
      setReviews(res.data);
    });
  };

  const createReview = (e) => {
    e.preventDefault();
    axios.post(BASE_URL, form, getAuthHeaders()).then(() => {
      loadReviews();
      setForm({ destination: "", rating: "", comment: "" });
    });
  };

  const deleteReview = (id) => {
    axios.delete(`${BASE_URL}${id}/`, getAuthHeaders()).then(loadReviews);
  };

  useEffect(() => {
    loadReviews();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Reviews</h2>

      {/* Review Form */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Add a Review</h5>
          <form className="row g-3" onSubmit={createReview}>
            <div className="col-md-3">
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
            <div className="col-md-2">
              <input
                type="number"
                min="1"
                max="5"
                className="form-control"
                placeholder="Rating (1-5)"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                required
              />
            </div>
            <div className="col-md-5">
              <textarea
                className="form-control"
                placeholder="Comment"
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                Add Review
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Reviews List */}
      <div className="row">
        {reviews.map((r) => (
          <div key={r.id} className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Destination ID: {r.destination}</h5>
                <p className="card-text">
                  <strong>Rating:</strong>{" "}
                  <span className="text-warning">{r.rating} ⭐</span>
                </p>
                <p className="card-text">{r.comment}</p>
                <button
                  className="btn btn-danger mt-auto"
                  onClick={() => deleteReview(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
