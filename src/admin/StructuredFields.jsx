import React from "react";

function Field({ label, value, onChange, multiline = false, placeholder = "" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {multiline ? (
        <textarea
          rows={3}
          className="w-full border rounded px-3 py-2 text-sm"
          value={value || ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="w-full border rounded px-3 py-2 text-sm"
          value={value || ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

export default function StructuredFields({ slug, content, onChange }) {
  const c = content || {};
  const set = (key, val) => onChange({ ...c, [key]: val });

  if (slug === "home") {
    return (
      <div className="space-y-4">
        <Field label="Hero headline" value={c.heroHeadline} onChange={(v) => set("heroHeadline", v)} />
        <Field label="Hero subtitle" value={c.heroSubtitle} onChange={(v) => set("heroSubtitle", v)} multiline />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="CTA button label" value={c.heroCtaLabel} onChange={(v) => set("heroCtaLabel", v)} />
          <Field label="CTA button link" value={c.heroCtaLink} onChange={(v) => set("heroCtaLink", v)} placeholder="/contact" />
        </div>
        <Field label="Hero poster image path" value={c.heroPoster} onChange={(v) => set("heroPoster", v)} />
      </div>
    );
  }

  if (slug === "about") {
    return (
      <div className="space-y-4">
        <Field label="Heading" value={c.heading} onChange={(v) => set("heading", v)} />
        <Field label="Lead paragraph" value={c.lead} onChange={(v) => set("lead", v)} multiline />
        <Field label="Body text" value={c.body} onChange={(v) => set("body", v)} multiline />
      </div>
    );
  }

  if (slug === "contact") {
    return (
      <div className="space-y-4">
        <Field label="Heading" value={c.heading} onChange={(v) => set("heading", v)} />
        <Field label="Intro text" value={c.intro} onChange={(v) => set("intro", v)} multiline />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Contact email" value={c.email} onChange={(v) => set("email", v)} />
          <Field label="Phone" value={c.phone} onChange={(v) => set("phone", v)} />
        </div>
        <Field label="Address" value={c.address} onChange={(v) => set("address", v)} multiline />
      </div>
    );
  }

  if (slug === "rnd") {
    const highlights = Array.isArray(c.highlights) ? c.highlights : [];
    return (
      <div className="space-y-4">
        <Field label="Heading" value={c.heading} onChange={(v) => set("heading", v)} />
        <Field label="Intro text" value={c.intro} onChange={(v) => set("intro", v)} multiline />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">R&amp;D Highlights</label>
          <div className="space-y-2">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  className="flex-1 border rounded px-3 py-2 text-sm"
                  value={item}
                  onChange={(e) => {
                    const next = [...highlights];
                    next[idx] = e.target.value;
                    set("highlights", next);
                  }}
                />
                <button
                  type="button"
                  onClick={() => set("highlights", highlights.filter((_, i) => i !== idx))}
                  className="text-red-600 text-xs px-2 border border-red-200 rounded hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => set("highlights", [...highlights, ""])}
              className="text-xs font-medium text-blue-700 border border-blue-200 px-3 py-1.5 rounded hover:bg-blue-50"
            >
              + Add highlight
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "manufacturing") {
    const caps = Array.isArray(c.capabilities) ? c.capabilities : [];
    const updateCap = (idx, patch) => {
      const next = [...caps];
      next[idx] = { ...next[idx], ...patch };
      set("capabilities", next);
    };
    return (
      <div className="space-y-5">
        <Field label="Heading" value={c.heading} onChange={(v) => set("heading", v)} />
        <Field label="Intro text" value={c.intro} onChange={(v) => set("intro", v)} multiline />
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-blue-900">Manufacturing Capabilities</h3>
            <button
              type="button"
              onClick={() => set("capabilities", [...caps, { title: "", image: "", points: [""] }])}
              className="text-xs font-medium text-blue-700 border border-blue-200 px-3 py-1.5 rounded hover:bg-blue-50"
            >
              + Add capability
            </button>
          </div>
          {caps.map((cap, idx) => (
            <div key={idx} className="border rounded-lg p-4 bg-gray-50 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-gray-500">Capability #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => set("capabilities", caps.filter((_, i) => i !== idx))}
                  className="text-red-600 text-xs hover:underline"
                >
                  Remove
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Title" value={cap.title} onChange={(v) => updateCap(idx, { title: v })} />
                <Field label="Image path" value={cap.image} onChange={(v) => updateCap(idx, { image: v })} />
              </div>
              <Field
                label="Bullet points (one per line)"
                value={(cap.points || []).join("\n")}
                onChange={(v) => updateCap(idx, { points: v.split("\n") })}
                multiline
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Product overview pages: carburetors, carburetor-rebuild-kits, fuel-management
  const items = Array.isArray(c.items) ? c.items : [];
  const updateItem = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    set("items", next);
  };
  return (
    <div className="space-y-5">
      <Field label="Heading" value={c.heading} onChange={(v) => set("heading", v)} />
      <Field label="Intro text" value={c.intro} onChange={(v) => set("intro", v)} multiline />
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-blue-900">Product Cards</h3>
          <button
            type="button"
            onClick={() => set("items", [...items, { title: "", image: "", link: "" }])}
            className="text-xs font-medium text-blue-700 border border-blue-200 px-3 py-1.5 rounded hover:bg-blue-50"
          >
            + Add product card
          </button>
        </div>
        {items.map((item, idx) => (
          <div key={idx} className="border rounded-lg p-4 bg-gray-50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">Card #{idx + 1}</span>
              <button
                type="button"
                onClick={() => set("items", items.filter((_, i) => i !== idx))}
                className="text-red-600 text-xs hover:underline"
              >
                Remove
              </button>
            </div>
            <Field label="Title" value={item.title} onChange={(v) => updateItem(idx, { title: v })} />
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Image path" value={item.image} onChange={(v) => updateItem(idx, { image: v })} />
              <Field label="Link URL" value={item.link} onChange={(v) => updateItem(idx, { link: v })} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
