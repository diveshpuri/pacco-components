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

  // Build real parent -> children tree from pages.
  const mainPages = (pages || [])
    .filter((p) => p.isSystem)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const childrenByParent = {};
  const standalone = [];
  for (const p of pages || []) {
    if (p.isSystem) continue;
    if (p.parentId) {
      if (!childrenByParent[p.parentId]) childrenByParent[p.parentId] = [];
      childrenByParent[p.parentId].push(p);
    } else {
      standalone.push(p);
    }
  }

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Pages</h1>
          <p className="text-sm text-gray-500 mt-1">
            Edit any main page using structured fields, or create new child pages under the site hierarchy.
          </p>
        </div>
        <Link
          to="/admin/pages/new"
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 text-sm font-medium"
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
      ) : (
        <div className="space-y-4">
          {mainPages.map((p) => {
            const children = childrenByParent[p.id] || [];
            return (
              <div key={p.id} className="bg-white border rounded-lg overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-gray-50 border-b">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-semibold text-blue-900">{p.title}</h2>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        Main page
                      </span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full ${
                          p.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{p.routePath}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to={p.routePath}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-gray-600 hover:text-blue-700 hover:underline"
                    >
                      View live ↗
                    </Link>
                    <Link
                      to={`/admin/pages/new?parentId=${p.id}&section=${encodeURIComponent(p.section)}`}
                      className="text-xs font-medium text-blue-700 border border-blue-200 bg-white px-2.5 py-1 rounded hover:bg-blue-50"
                    >
                      + Add sub-page
                    </Link>
                    <Link
                      to={`/admin/pages/${p.id}/edit`}
                      className="text-sm font-medium text-blue-700 hover:underline"
                    >
                      Edit
                    </Link>
                  </div>
                </div>

                {children.length > 0 && (
                  <div className="divide-y">
                    {children.map((child) => (
                      <div
                        key={child.id}
                        className="flex items-center justify-between pl-8 pr-4 py-2.5 gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-gray-300">↳</span>
                            <p className="font-medium text-sm truncate">{child.title}</p>
                            {child.showInNav && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                In menu
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 pl-5 truncate">{child.routePath}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              child.status === "published"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {child.status}
                          </span>
                          <Link
                            to={`/admin/pages/${child.id}/edit`}
                            className="text-blue-700 text-sm hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => remove(child.id)}
                            className="text-red-600 text-sm hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {standalone.length > 0 && (
            <div className="bg-white border rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b">
                <h2 className="font-semibold text-blue-900">Other Pages</h2>
              </div>
              <div className="divide-y">
                {standalone.map((p) => (
                  <div key={p.id} className="flex items-center justify-between px-4 py-3 gap-3">
                    <div className="min-w-0">
                      <p className="font-medium truncate">{p.title}</p>
                      <p className="text-xs text-gray-500 truncate">{p.routePath}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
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
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
