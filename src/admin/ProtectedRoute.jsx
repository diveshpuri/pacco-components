import React from "react";
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "./AuthContext";

// This only hides the admin UI from a logged-out browser. The real
// security boundary is the server: every mutating /api/pages, /api/users
// and /api/uploads route checks the session cookie itself (see
// server/auth.js, requireAuth), regardless of what the client shows.
export default function ProtectedRoute({ children }) {
  const { user } = useAdminAuth();

  if (user === undefined) {
    return <div className="py-24 text-center text-gray-500">Checking sign-in…</div>;
  }
  if (user === null) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
