import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams, Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import RichTextEditor from "./RichTextEditor";
import StructuredFields from "./StructuredFields";
import LivePreview from "./LivePreview";
import { api } from "./api";
import { SITE_SECTIONS, SECTION_KEYS } from "./siteSections";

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
  const [searchParams] = useSearchParams();
  const isNew = !id;
  const navigate = useNavigate();

  const initialSectionParam = searchParams.get("section");
  const initialSection =
    initialSectionParam && SECTION_KEYS.includes(initialSectionParam)
      ? initialSectionParam
      : "general";
  const initialParentId = searchParams.get("parentId") || "";

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [parentOptions, setParentOptions] = useState([]);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [section, setSection] = useState(initialSection);
  const [parentId, setParentId] = useState(initialParentId);
  const [showInNav, setShowInNav] = useState(false);
  const [isSystem, setIsSystem] = useState(false);
  const [pageType, setPageType] = useState("custom");
  const [routePath, setRoutePath] = useState(null);
  const [metaDescription, setMetaDescription] = useState("");
  const [heroImage, setHeroImage] = useState("");
  const [bodyHtml, setBodyHtml] = useState("");
  const [content, setContent] = useState({});
  const [gallery, setGallery] = useState([]);
  const [status, setStatus] = useState("draft");
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    api
      .listPages()
      .then((all) => setParentOptions(all.filter((p) => p.isSystem)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isNew) return;
    api
      .getPage(id)
      .then((p) => {
        setTitle(p.title);
        setSlug(p.slug);
        setSlugEdited(true);
        setSection(p.section || "general");
        setParentId(p.parentId ? String(p.parentId) : "");
        setShowInNav(Boolean(p.showInNav));
        setIsSystem(Boolean(p.isSystem));
        setPageType(p.pageType || (p.isSystem ? "structured" : "custom"));
        setRoutePath(p.routePath || null);
        setMetaDescription(p.metaDescription || "");
        setHeroImage(p.heroImage || "");
        setBodyHtml(p.bodyHtml || "");
        setContent(p.content || {});
        setGallery(p.gallery || []);
        setStatus(p.status);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const onTitleChange = (v) => {
    setTitle(v);
    if (!slugEdited && !isSystem) setSlug(slugify(v));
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
      section,
      parentId: parentId ? Number(parentId) : null,
      showInNav,
      metaDescription,
      heroImage,
      bodyHtml,
      content,
      gallery,
      status: nextStatus || status,
    };
    try {
      const saved = isNew ? await api.createPage(payload) : await api.updatePage(id, payload);
      setStatus(saved.status);
      setRoutePath(saved.routePath);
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

  const isStructured = isSystem || pageType === "structured";
  const liveUrl = routePath || `/pages/${slug}`;
  const selectedParent = parentOptions.find((p) => String(p.id) === String(parentId));
  const previewPath =
    selectedParent && selectedParent.routePath && selectedParent.routePath !== "/"
      ? `${selectedParent.routePath}/${slug || "your-slug"}`
      : `/pages/${slug || "your-slug"}`;

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">
            {isNew ? "New page" : isStructured ? `Edit ${title}` : "Edit page"}
          </h1>
          {!isNew && status === "published" && (
            <Link
              to={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-700 hover:underline"
            >
              View live at {liveUrl} ↗
            </Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="text-xs font-medium px-3 py-1.5 border rounded bg-white hover:bg-gray-50"
          >
            {showPreview ? "Hide preview" : "Show preview"}
          </button>
          <Link to="/admin" className="text-sm text-blue-700 hover:underline">
            Back to pages
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <div className={showPreview ? "grid lg:grid-cols-2 gap-6 items-start" : ""}>
      <div className="space-y-5 bg-white border rounded-lg p-6">
        {!isSystem && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Parent page</label>
              <select
                className="w-full border rounded px-3 py-2 bg-white text-sm"
                value={parentId}
                onChange={(e) => {
                  const val = e.target.value;
                  setParentId(val);
                  const found = parentOptions.find((p) => String(p.id) === val);
                  if (found) setSection(found.section);
                }}
              >
                <option value="">None (standalone)</option>
                {parentOptions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.routePath})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Section</label>
              <select
                className="w-full border rounded px-3 py-2 bg-white text-sm"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              >
                {SITE_SECTIONS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
          />
        </div>

        {!isSystem && (
          <div className="grid sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium mb-1">URL slug</label>
              <input
                className="w-full border rounded px-3 py-2 text-sm"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(slugify(e.target.value));
                }}
              />
              <p className="text-xs text-gray-500 mt-1">URL: {previewPath}</p>
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700 pb-6 cursor-pointer">
              <input
                type="checkbox"
                checked={showInNav}
                onChange={(e) => setShowInNav(e.target.checked)}
              />
              Show in navigation menu
            </label>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">
            Meta description <span className="text-gray-400 font-normal">(for search engines)</span>
          </label>
          <textarea
            className="w-full border rounded px-3 py-2 text-sm"
            rows={2}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
          />
        </div>

        {isStructured ? (
          <div className="pt-4 border-t">
            <h2 className="text-sm font-semibold text-blue-900 mb-4">Page Sections</h2>
            <StructuredFields slug={slug} content={content} onChange={setContent} />
          </div>
        ) : (
          <>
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
          </>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t">
          <button
            disabled={saving}
            onClick={() => save("draft")}
            className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-60 text-sm"
          >
            Save draft
          </button>
          <button
            disabled={saving}
            onClick={() => save("published")}
            className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 disabled:opacity-60 text-sm"
          >
            {status === "published" ? "Save & keep published" : "Publish"}
          </button>
          {!isNew && !isSystem && (
            <button
              onClick={remove}
              className="sm:ml-auto px-4 py-2 text-red-600 border border-red-200 rounded hover:bg-red-50 text-sm"
            >
              Delete page
            </button>
          )}
        </div>
      </div>
      {showPreview && (
        <LivePreview
          isStructured={isStructured}
          slug={slug}
          title={title}
          heroImage={heroImage}
          bodyHtml={bodyHtml}
          gallery={gallery}
          content={content}
        />
      )}
      </div>
    </AdminLayout>
  );
}
