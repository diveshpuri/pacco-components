import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "./AuthContext";
import { api } from "./api";

export default function AdminLayout({ children }) {
  const { user, setUser } = useAdminAuth();
  const navigate = useNavigate();

  const signOut = async () => {
    await api.logout().catch(() => {});
    setUser(null);
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-5">
          <Link to="/admin" className="font-bold">
            PACCO Admin
          </Link>
          <Link to="/admin" className="text-sm hover:underline">
            Pages
          </Link>
          <Link to="/admin/users" className="text-sm hover:underline">
            Users
          </Link>
        </div>
        <div className="flex items-center gap-4 text-sm">
          {user && <span className="hidden sm:inline">Signed in as {user.username}</span>}
          <button
            onClick={signOut}
            className="bg-blue-700 px-3 py-1.5 rounded hover:bg-blue-600"
          >
            Sign out
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-4 sm:p-6">{children}</main>
    </div>
  );
}
