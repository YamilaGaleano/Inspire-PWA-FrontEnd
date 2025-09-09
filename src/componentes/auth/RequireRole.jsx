// src/componentes/auth/RequireRole.jsx
import { Navigate, useLocation } from "react-router-dom";

export default function RequireRole({ allow = [], children }) {
  const role = (sessionStorage.getItem("rol") || "").toLowerCase(); // "admin" | "collaborator" | ""
  const loc = useLocation();

  if (!role) return <Navigate to="/Login" replace state={{ from: loc }} />;
  return allow.includes(role) ? children : <Navigate to="/Admin/inicio" replace />;
}
