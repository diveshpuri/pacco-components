import React from "react";

export default function LivePreview({ isStructured, slug, title, heroImage, bodyHtml, gallery, content }) {
  const c = content || {};

  const renderStructured = () => {
    if (slug === "home") {
      return (
        <div
          className="relative rounded-lg overflow-hidden bg-slate-900 text-white px-6 py-16 text-center bg-cover bg-center"
          style={c.heroPoster ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${c.heroPoster})` } : undefined}
        >
          <h2 className="text-2xl font-extrabold mb-3">{c.heroHeadline || "Hero headline"}</h2>
          <p className="text-sm text-gray-100 max-w-lg mx-auto mb-5">{c.heroSubtitle}</p>
          <span className="inline-block bg-blue-700 text-white text-sm font-bold px-5 py-2 rounded">
            {c.heroCtaLabel || "Request Quote"}
          </span>
        </div>
      );
    }

    if (slug === "about") {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-blue-900">{c.heading || title}</h2>
          <p className="text-gray-700 font-medium">{c.lead}</p>
          <p className="text-sm text-gray-600 leading-relaxed">{c.body}</p>
        </div>
      );
    }

    if (slug === "contact") {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-blue-600">{c.heading || "Contact Us"}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{c.intro}</p>
          <div className="text-xs text-gray-500 space-y-1 pt-2 border-t">
            {c.email && <p><strong>Email:</strong> {c.email}</p>}
            {c.phone && <p><strong>Phone:</strong> {c.phone}</p>}
            {c.address && <p><strong>Address:</strong> {c.address}</p>}
          </div>
        </div>
      );
    }

    if (slug === "rnd") {
      const highlights = Array.isArray(c.highlights) ? c.highlights : [];
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-blue-900">{c.heading || title}</h2>
          <p className="text-sm text-gray-600">{c.intro}</p>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            {highlights.filter(Boolean).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      );
    }

    if (slug === "manufacturing") {
      const caps = Array.isArray(c.capabilities) ? c.capabilities : [];
      return (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-900">{c.heading || title}</h2>
          <p className="text-sm text-gray-600">{c.intro}</p>
          <div className="space-y-3">
            {caps.map((cap, i) => (
              <div key={i} className="border rounded-lg p-3 bg-gray-50">
                <h3 className="font-semibold text-sm text-gray-900 mb-1">{cap.title || `Capability ${i + 1}`}</h3>
                <ul className="list-disc pl-4 text-xs text-gray-600 space-y-0.5">
                  {(cap.points || []).filter(Boolean).map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Product overview pages
    const items = Array.isArray(c.items) ? c.items : [];
    return (
      <div className="space-y-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900">{c.heading || title}</h2>
        <div className="w-16 h-1 bg-blue-600 mx-auto" />
        <p className="text-sm text-gray-600">{c.intro}</p>
        <div className="grid grid-cols-2 gap-3 pt-2 text-left">
          {items.map((item, i) => (
            <div key={i} className="border rounded-lg p-2.5 bg-white shadow-sm">
              {item.image && (
                <img
                  src={encodeURI(item.image)}
                  alt={item.title}
                  className="w-full h-24 object-contain mb-2"
                />
              )}
              <p className="text-xs font-bold text-center text-gray-900">{item.title || `Card ${i + 1}`}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border rounded-lg overflow-hidden sticky top-4">
      <div className="px-4 py-2 bg-gray-50 border-b flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
          Live Preview
        </span>
        <span className="text-[11px] text-gray-400">Updates as you type</span>
      </div>
      <div className="p-5 max-h-[75vh] overflow-y-auto">
        {isStructured ? (
          renderStructured()
        ) : (
          <article className="space-y-4">
            {heroImage && (
              <img src={heroImage} alt={title} className="w-full h-40 object-cover rounded-lg" />
            )}
            <h2 className="text-2xl font-extrabold text-blue-900">{title || "Untitled page"}</h2>
            <div
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: bodyHtml || "<p class='text-gray-400'>Start writing content…</p>" }}
            />
            {gallery && gallery.length > 0 && (
              <div className="grid grid-cols-3 gap-2 pt-3 border-t">
                {gallery.map((url) => (
                  <img key={url} src={url} alt="" className="h-16 w-full object-cover rounded" />
                ))}
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}
