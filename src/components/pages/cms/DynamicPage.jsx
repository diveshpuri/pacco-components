import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../../admin/api";

export default function DynamicPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(undefined); // undefined = loading, null = not found

  useEffect(() => {
    setPage(undefined);
    api
      .getPublicPage(slug)
      .then(setPage)
      .catch(() => setPage(null));
  }, [slug]);

  useEffect(() => {
    if (page) document.title = `${page.title} | Monto Motors Ltd.`;
  }, [page]);

  if (page === undefined) {
    return <div className="py-24 text-center text-gray-500">Loading…</div>;
  }

  if (page === null) {
    return (
      <div className="py-24 text-center px-4">
        <h1 className="text-2xl font-bold text-blue-900 mb-2">Page not found</h1>
        <p className="text-gray-500 mb-4">This page may have been unpublished or removed.</p>
        <Link to="/" className="text-blue-700 hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      {page.heroImage && (
        <img
          src={page.heroImage}
          alt={page.title}
          className="w-full h-64 object-cover rounded-lg mb-8"
        />
      )}
      <h1 className="text-3xl font-extrabold text-blue-900 mb-6">{page.title}</h1>
      {/* bodyHtml is sanitized server-side (an allowlist of tags) before it's
          ever stored, so rendering it here is safe for admin-authored content. */}
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
      {page.gallery.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10">
          {page.gallery.map((url) => (
            <img key={url} src={url} alt="" className="h-32 w-full object-cover rounded" />
          ))}
        </div>
      )}
    </article>
  );
}
