import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import { api } from "./api";
import { useAdminAuth } from "./AuthContext";

export default function UsersPanel() {
  const { user } = useAdminAuth();
  const [users, setUsers] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  const load = () => api.listUsers().then(setUsers).catch((err) => setError(err.message));
  useEffect(() => {
    load();
  }, []);

  const createUser = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError("");
    try {
      await api.createUser(username, password);
      setUsername("");
      setPassword("");
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Remove this admin account?")) return;
    try {
      await api.deleteUser(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Admin users</h1>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white border rounded-lg divide-y mb-6">
        {!users ? (
          <p className="p-4 text-gray-500">Loading…</p>
        ) : (
          users.map((u) => (
            <div key={u.id} className="flex items-center justify-between px-4 py-3">
              <span>
                {u.username}
                {user && u.username === user.username && (
                  <span className="text-xs text-gray-400 ml-2">(you)</span>
                )}
              </span>
              <button onClick={() => remove(u.id)} className="text-red-600 text-sm hover:underline">
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <form onSubmit={createUser} className="bg-white border rounded-lg p-6 max-w-sm space-y-3">
        <h2 className="font-semibold">Add an admin</h2>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          className="w-full border rounded px-3 py-2"
          placeholder="Password (8+ characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <button
          disabled={creating}
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 disabled:opacity-60"
        >
          {creating ? "Adding…" : "Add user"}
        </button>
      </form>
    </AdminLayout>
  );
}
