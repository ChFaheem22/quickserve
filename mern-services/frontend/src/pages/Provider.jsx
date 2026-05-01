import { useEffect, useState } from "react";
import api from "../api";

const CATS = ["Electronics", "Plumber", "Electrician", "AC Repair", "Cleaning", "Carpenter", "Other"];

export default function Provider() {
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", category: "Plumber", price: 0 });
  const [editing, setEditing] = useState(null);

  const load = () => {
    api.get("/services/mine/list").then((r) => setServices(r.data));
    api.get("/bookings/provider").then((r) => setBookings(r.data));
  };
  
  useEffect(load, []);

  const save = async (e) => {
    e.preventDefault();
    if (editing) await api.put(`/services/${editing}`, form);
    else await api.post("/services", form);
    setForm({ title: "", description: "", category: "Plumber", price: 0 });
    setEditing(null);
    load();
  };

  const edit = (s) => { 
    setEditing(s._id); 
    setForm({ title: s.title, description: s.description, category: s.category, price: s.price }); 
  };
  
  const del = async (id) => { 
    if (window.confirm("Are you sure you want to delete this service?")) { 
      await api.delete(`/services/${id}`); 
      load(); 
    } 
  };
  
  const updateStatus = async (id, status) => { 
    await api.put(`/bookings/${id}/status`, { status }); 
    load(); 
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Provider Dashboard</h2>
        <p>Manage your services and customer bookings</p>
      </div>

      <div className="dashboard-grid">
        {/* --- Form Section --- */}
        <div className="dashboard-sidebar">
          <form className="dashboard-card" onSubmit={save}>
            <h3 className="card-heading">{editing ? "Edit Service" : "Add New Service"}</h3>
            
            <div className="form-group">
              <label className="form-label">Title</label>
              <input 
                className="form-input" 
                value={form.title} 
                onChange={(e) => setForm({ ...form, title: e.target.value })} 
                required 
                placeholder="e.g., Expert Plumbing"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                className="form-input" 
                value={form.description} 
                onChange={(e) => setForm({ ...form, description: e.target.value })} 
                rows="3"
                placeholder="Describe what you offer..."
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Category</label>
              <select 
                className="form-input" 
                value={form.category} 
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input 
                className="form-input" 
                type="number" 
                value={form.price} 
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} 
              />
            </div>
            
            <div className="form-actions">
              <button className="btn-primary" type="submit">
                {editing ? "Update Service" : "Add Service"}
              </button>
              {editing && (
                <button 
                  type="button" 
                  className="btn-secondary" 
                  onClick={() => {
                    setEditing(null);
                    setForm({ title: "", description: "", category: "Plumber", price: 0 });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* --- Tables Section --- */}
        <div className="dashboard-main">
          <div className="dashboard-card">
            <h3 className="card-heading">My Services</h3>
            <div className="table-responsive">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s._id}>
                      <td className="font-medium">{s.title}</td>
                      <td><span className="category-pill">{s.category}</span></td>
                      <td>₹{s.price}</td>
                      <td className="text-right actions-cell">
                        <button className="action-btn edit-btn" onClick={() => edit(s)}>Edit</button>
                        <button className="action-btn delete-btn" onClick={() => del(s._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                  {services.length === 0 && (
                    <tr><td colSpan="4" className="empty-row">No services created yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="dashboard-card">
            <h3 className="card-heading">Customer Bookings</h3>
            <div className="table-responsive">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id}>
                      <td className="font-medium">{b.service?.title}</td>
                      <td>{b.user?.name}</td>
                      <td>{new Date(b.date).toLocaleDateString()}</td>
                      <td className="contact-cell">
                        <div>{b.phone}</div>
                        <div className="text-small text-muted">{b.address}</div>
                      </td>
                      <td><span className={`status-badge ${b.status}`}>{b.status}</span></td>
                      <td>
                        <select 
                          className="status-select" 
                          value={b.status} 
                          onChange={(e) => updateStatus(b._id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="accepted">Accepted</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {bookings.length === 0 && (
                    <tr><td colSpan="6" className="empty-row">No bookings received yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}