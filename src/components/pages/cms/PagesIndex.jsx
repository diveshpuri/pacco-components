import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../../admin/api";

export default function PagesIndex() {
  const [pages, setPages] = useState(null);

  useEffect(() => {
    api
      .listPublicPages()
      .then(setPages)
      .catch(() => setPages([]));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Latest updates</h1>
      {!pages ? (
        <p className="text-gray-500">Loading…</p>
      ) : pages.length === 0 ? (
        <p className="text-gray-500">Nothing published yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {pages.map((p) => (
            <Link
              key={p.id}
              to={`/pages/${p.slug}`}
              className="block border rounded-lg overflow-hidden hover:shadow-md transition"
            >
              {p.heroImage && (
                <img src={p.heroImage} alt="" className="h-40 w-full object-cover" />
              )}
              <div className="p-4">
                <h2 className="font-semibold text-blue-900">{p.title}</h2>
                {p.metaDescription && (
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{p.metaDescription}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
