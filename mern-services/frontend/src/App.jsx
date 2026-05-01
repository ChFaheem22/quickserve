import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ServiceDetails from "./pages/ServiceDetails.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import Provider from "./pages/Provider.jsx";
import Admin from "./pages/Admin.jsx";

import { useAuth } from "./context/AuthContext.jsx";

/* ---------------- PROTECTED ROUTE ---------------- */
function Protected({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  // role check (admin/provider/user)
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
}

/* ---------------- PROVIDER ROUTE (NEW LOGIC) ---------------- */
function ProviderRoute() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;

  if (user.role !== "provider" && user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // 🔥 dynamic redirect based on providerType
  if (user.role === "provider") {
    return <Navigate to={`/provider/${user.providerType}`} />;
  }

  return <Provider />;
}

/* ---------------- MAIN APP ---------------- */
export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services/:id" element={<ServiceDetails />} />

        {/* USER ROUTES */}
        <Route
          path="/my-bookings"
          element={
            <Protected roles={["user", "provider"]}>
              <MyBookings />
            </Protected>
          }
        />

        {/* PROVIDER BASE ROUTE (REDIRECT LOGIC) */}
        <Route
          path="/provider"
          element={
            <Protected roles={["provider", "admin"]}>
              <ProviderRoute />
            </Protected>
          }
        />

        {/* PROVIDER TYPE-BASED ROUTES (NEW 🔥) */}
        <Route
          path="/provider/:type"
          element={
            <Protected roles={["provider", "admin"]}>
              <Provider />
            </Protected>
          }
        />

        {/* ADMIN ROUTE */}
        <Route
          path="/admin"
          element={
            <Protected roles={["admin"]}>
              <Admin />
            </Protected>
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}