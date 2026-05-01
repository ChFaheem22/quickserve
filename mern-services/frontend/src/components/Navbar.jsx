import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Navbar.css"; // Importing the CSS file

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  
  return (
    <nav className="navbar">
      <div className="navbar-brand-container">
        <Link to="/" className="navbar-brand">QuickServe</Link>
      </div>
      
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        
        {user && <Link to="/my-bookings" className="nav-link">My Bookings</Link>}
        
        {user && (user.role === "provider" || user.role === "admin") && (
          <Link to="/provider" className="nav-link">Provider</Link>
        )}
        
        {user && user.role === "admin" && <Link to="/admin" className="nav-link">Admin</Link>}
        
        {!user && <Link to="/login" className="nav-link">Login</Link>}
        
        {!user && <Link to="/register" className="nav-btn nav-btn-primary">Register</Link>}
        
        {user && (
          <button 
            className="nav-btn nav-btn-danger"
            onClick={() => { logout(); nav("/"); }}
          >
            Logout ({user.name})
          </button>
        )}
      </div>
    </nav>
  );
}