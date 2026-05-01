import { useEffect, useState } from "react";
import api from "../api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  
  useEffect(() => { 
    api.get("/bookings/mine").then((r) => setBookings(r.data)); 
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>My Bookings</h2>
        <p>Track the status of your requested services</p>
      </div>

      <div className="dashboard-card">
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Provider</th>
                <th>Date</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td className="font-medium">{b.service?.title}</td>
                  <td>{b.service?.provider?.name || "N/A"}</td>
                  {/* Formatting the date to look cleaner */}
                  <td>{b.date ? new Date(b.date).toLocaleDateString() : "N/A"}</td>
                  <td className="text-muted">{b.address}</td>
                  <td>
                    {/* Reusing the beautiful status badges from the Provider table */}
                    <span className={`status-badge ${b.status}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-row">
                    You haven't booked any services yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}