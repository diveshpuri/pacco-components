import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import RichTextEditor from "./RichTextEditor";
import { api } from "./api";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export default function PageEditor() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [heroImage, setHeroImage] = useState("");
  const [bodyHtml, setBodyHtml] = useState("");
  const [gallery, setGallery] = useState([]);
  const [status, setStatus] = useState("draft");

  useEffect(() => {
    if (isNew) return;
    api
      .getPage(id)
      .then((p) => {
        setTitle(p.title);
        setSlug(p.slug);
        setSlugEdited(true);
        setMetaDescription(p.metaDescription || "");
        setHeroImage(p.heroImage || "");
        setBodyHtml(p.bodyHtml || "");
        setGallery(p.gallery || []);
        setStatus(p.status);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const onTitleChange = (v) => {
    setTitle(v);
    if (!slugEdited) setSlug(slugify(v));
  };

  const uploadOne = async (file) => {
    const { files } = await api.uploadFiles([file]);
    return files[0].url;
  };

  const onHeroChange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      setHeroImage(await uploadOne(file));
    } catch (err) {
      setError(err.message);
    }
  };

  const onGalleryChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    try {
      const { files: uploaded } = await api.uploadFiles(files);
      setGallery((g) => [...g, ...uploaded.map((f) => f.url)]);
    } catch (err) {
      setError(err.message);
    }
  };

  const removeGalleryImage = (url) => setGallery((g) => g.filter((u) => u !== url));

  const save = async (nextStatus) => {
    setSaving(true);
    setError("");
    const payload = {
      title,
      slug,
      metaDescription,
      heroImage,
      bodyHtml,
      gallery,
      status: nextStatus || status,
    };
    try {
      const saved = isNew ? await api.createPage(payload) : await api.updatePage(id, payload);
      setStatus(saved.status);
      if (isNew) navigate(`/admin/pages/${saved.id}/edit`, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete this page? This cannot be undone.")) return;
    try {
      await api.deletePage(id);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <p className="text-gray-500">Loading…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-900">{isNew ? "New page" : "Edit page"}</h1>
        <Link to="/admin" className="text-sm text-blue-700 hover:underline">
          Back to pages
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-5 bg-white border rounded-lg p-6">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">URL slug</label>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500 shrink-0">/pages/</span>
            <input
              className="flex-1 border rounded px-3 py-2"
              value={slug}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(slugify(e.target.value));
              }}
            />
          </div>
          {!isNew && status === "published" && (
            <p className="text-xs text-gray-500 mt-1">
              Live at{" "}
              <Link className="text-blue-700 hover:underline" to={`/pages/${slug}`}>
                /pages/{slug}
              </Link>
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Meta description <span className="text-gray-400 font-normal">(for search engines)</span>
          </label>
          <textarea
            className="w-full border rounded px-3 py-2"
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Hero image</label>
          {heroImage && (
            <img src={heroImage} alt="" className="h-32 rounded border mb-2 object-cover" />
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={onHeroChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Page content</label>
          <RichTextEditor value={bodyHtml} onChange={setBodyHtml} onUploadImage={uploadOne} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photo gallery</label>
          {gallery.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-2">
              {gallery.map((url) => (
                <div key={url} className="relative">
                  <img src={url} alt="" className="h-20 w-20 object-cover rounded border" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(url)}
                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs leading-5"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            multiple
            onChange={onGalleryChange}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t">
          <button
            disabled={saving}
            onClick={() => save("draft")}
            className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-60"
          >
            Save draft
          </button>
          <button
            disabled={saving}
            onClick={() => save("published")}
            className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 disabled:opacity-60"
          >
            {status === "published" ? "Save & keep published" : "Publish"}
          </button>
          {!isNew && (
            <button
              onClick={remove}
              className="sm:ml-auto px-4 py-2 text-red-600 border border-red-200 rounded hover:bg-red-50"
            >
              Delete page
            </button>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
