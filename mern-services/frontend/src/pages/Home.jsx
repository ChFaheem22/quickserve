import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "../styles.css"; // Ensure your CSS file is imported

const CATEGORIES = ["All", "Electronics", "Plumber", "Electrician", "AC Repair", "Cleaning", "Carpenter", "Other"];

export default function Home() {
  const [services, setServices] = useState([]);
  const [cat, setCat] = useState("All");

  useEffect(() => {
    const url = cat === "All" ? "/services" : `/services?category=${encodeURIComponent(cat)}`;
    api.get(url).then((r) => setServices(r.data));
  }, [cat]);

  return (
    <div className="home-container">
      {/* --- Hero Section --- */}
      <div className="hero-section">
        <h1 className="hero-title">Find trusted local services</h1>
        <p className="hero-subtitle">Electronics, plumbing, electrical, AC repair, cleaning and more.</p>
      </div>

      {/* --- Categories Filter --- */}
      <div className="category-filters">
        {CATEGORIES.map((c) => (
          <button 
            key={c} 
            className={`filter-btn ${cat === c ? "filter-btn-active" : ""}`} 
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* --- Services Grid --- */}
      <div className="services-grid">
        {services.map((s) => (
          <div key={s._id} className="service-card">
            <div className="card-header">
              <h3 className="card-title">{s.title}</h3>
              <span className="card-category">{s.category}</span>
            </div>
            
            <p className="card-description">{s.description}</p>
            
            <div className="card-footer">
              <div className="price-provider-info">
                <p className="card-price">₹ {s.price}</p>
                <p className="card-provider">By {s.provider?.name}</p>
              </div>
              <Link to={`/services/${s._id}`} className="card-btn">
                Book Now
              </Link>
            </div>
          </div>
        ))}
        
        {/* --- Empty State --- */}
        {services.length === 0 && (
          <div className="empty-state">
            <p>No services found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}