import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext.jsx";

export default function ServiceDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [s, setS] = useState(null);
  const [form, setForm] = useState({ address: "", phone: "", date: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => { 
    api.get(`/services/${id}`).then((r) => setS(r.data)); 
  }, [id]);

  const book = async (e) => {
    e.preventDefault();
    setMsg(""); 
    setErr("");
    
    if (!user) return nav("/login");
    
    try {
      await api.post("/bookings", { serviceId: id, ...form });
      setMsg("Booking placed successfully! Check 'My Bookings'.");
      setForm({ address: "", phone: "", date: "" });
    } catch (e) { 
      setErr(e.response?.data?.msg || "Failed to place booking"); 
    }
  };

  if (!s) return (
    <div className="details-container">
      <div className="loading-state">Loading service details...</div>
    </div>
  );

  return (
    <div className="details-container">
      <div className="details-grid">
        
        {/* --- Left Column: Service Information --- */}
        <div className="details-info-card">
          <div className="details-header">
            <span className="category-pill">{s.category}</span>
            <h2 className="details-title">{s.title}</h2>
          </div>
          
          <p className="details-description">{s.description}</p>
          
          <div className="details-price-box">
            <span className="price-label">Service Price:</span>
            <span className="price-value">₹ {s.price}</span>
          </div>
          
          <div className="provider-profile">
            <div className="provider-avatar">
              {s.provider?.name ? s.provider.name.charAt(0).toUpperCase() : "P"}
            </div>
            <div className="provider-details">
              <p className="provider-name">{s.provider?.name}</p>
              <p className="provider-email">{s.provider?.email}</p>
            </div>
          </div>
        </div>

        {/* --- Right Column: Booking Form --- */}
        <div className="booking-card">
          <form onSubmit={book}>
            <h3 className="card-heading">Book this Service</h3>
            
            {msg && <div className="alert-success">{msg}</div>}
            {err && <div className="alert-error">{err}</div>}
            
            <div className="form-group">
              <label className="form-label">Full Address</label>
              <input 
                className="form-input"
                value={form.address} 
                onChange={(e) => setForm({ ...form, address: e.target.value })} 
                placeholder="Where should the provider go?"
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input 
                className="form-input"
                type="tel"
                value={form.phone} 
                onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                placeholder="e.g. +91 98765 43210"
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input 
                className="form-input"
                type="date" 
                value={form.date} 
                onChange={(e) => setForm({ ...form, date: e.target.value })} 
                required 
              />
            </div>
            
            <button className="btn-success" type="submit">
              Confirm Booking
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}