import { useState, useEffect } from "react";
import axios from "axios";
import { getAuthHeaders } from "../api/auth";

export default function Destinations() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/destinations/", getAuthHeaders())
      .then(res => setData(res.data));
  }, []);

  const handleEdit = (id) => {
    // Redirect to edit page or open modal
    console.log("Edit destination with ID:", id);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Destinations</h2>
      <div className="row">
        {data.map(item => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card h-100">
              {item.image && (
                <img src={item.image} className="card-img-top" alt={item.title} />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">{item.summary}</p>
                <p className="card-text fw-bold">Price: ₹{item.price_from}</p>
                <button 
                  className="btn btn-primary mt-auto"
                  onClick={() => handleEdit(item.id)}
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
