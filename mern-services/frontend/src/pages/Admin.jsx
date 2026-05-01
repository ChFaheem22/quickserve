import { useEffect, useState } from "react";
import api from "../api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);

  const load = () => {
    api.get("/admin/users").then((r) => setUsers(r.data));
    api.get("/admin/services").then((r) => setServices(r.data));
    api.get("/admin/bookings").then((r) => setBookings(r.data));
  };
  
  useEffect(load, []);

  const changeRole = async (id, role) => { 
    await api.put(`/admin/users/${id}/role`, { role }); 
    load(); 
  };
  
  const delUser = async (id) => { 
    if (window.confirm("Are you sure you want to delete this user?")) { 
      await api.delete(`/admin/users/${id}`); 
      load(); 
    } 
  };
  
  const delService = async (id) => { 
    if (window.confirm("Are you sure you want to delete this service?")) { 
      await api.delete(`/admin/services/${id}`); 
      load(); 
    } 
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Admin Panel</h2>
        <p>System overview and management</p>
      </div>

      {/* --- Users Section --- */}
      <div className="dashboard-card">
        <h3 className="card-heading">Users ({users.length})</h3>
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="font-medium">{u.name}</td>
                  <td className="text-muted">{u.email}</td>
                  <td>
                    <select 
                      className="status-select" 
                      value={u.role} 
                      onChange={(e) => changeRole(u._id, e.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="provider">Provider</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="text-right actions-cell">
                    <button className="action-btn delete-btn" onClick={() => delUser(u._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && <tr><td colSpan="4" className="empty-row">No users found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Services Section --- */}
      <div className="dashboard-card">
        <h3 className="card-heading">Services ({services.length})</h3>
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Provider</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s._id}>
                  <td className="font-medium">{s.title}</td>
                  <td><span className="category-pill">{s.category}</span></td>
                  <td>₹ {s.price}</td>
                  <td>{s.provider?.name || "N/A"}</td>
                  <td className="text-right actions-cell">
                    <button className="action-btn delete-btn" onClick={() => delService(s._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {services.length === 0 && <tr><td colSpan="5" className="empty-row">No services found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Bookings Section --- */}
      <div className="dashboard-card">
        <h3 className="card-heading">All Bookings ({bookings.length})</h3>
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Customer</th>
                <th>Provider</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td className="font-medium">{b.service?.title || "N/A"}</td>
                  <td>{b.user?.name || "N/A"}</td>
                  <td>{b.service?.provider?.name || "N/A"}</td>
                  <td>{b.date ? new Date(b.date).toLocaleDateString() : "N/A"}</td>
                  <td>
                    <span className={`status-badge ${b.status}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && <tr><td colSpan="5" className="empty-row">No bookings found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}