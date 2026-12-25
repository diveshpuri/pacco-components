import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import { api } from "./api";

export default function PagesList() {
  const [pages, setPages] = useState(null);
  const [error, setError] = useState("");

  const load = () => api.listPages().then(setPages).catch((err) => setError(err.message));
  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this page? This cannot be undone.")) return;
    try {
      await api.deletePage(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Pages</h1>
        <Link
          to="/admin/pages/new"
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          + New page
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      {!pages ? (
        <p className="text-gray-500">Loading…</p>
      ) : pages.length === 0 ? (
        <p className="text-gray-500">No pages yet. Create your first one.</p>
      ) : (
        <div className="bg-white border rounded-lg divide-y">
          {pages.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-4 py-3 gap-3">
              <div className="min-w-0">
                <p className="font-medium truncate">{p.title}</p>
                <p className="text-xs text-gray-500 truncate">/pages/{p.slug}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    p.status === "published"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {p.status}
                </span>
                <Link to={`/admin/pages/${p.id}/edit`} className="text-blue-700 text-sm hover:underline">
                  Edit
                </Link>
                <button onClick={() => remove(p.id)} className="text-red-600 text-sm hover:underline">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
