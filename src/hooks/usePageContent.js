import { useEffect, useState } from "react";

const cache = new Map();

export function usePageContent(slug, fallback = {}) {
  const [content, setContent] = useState(() => cache.get(slug) || fallback);

  useEffect(() => {
    let active = true;
    fetch(`/api/site/page/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((page) => {
        if (!active || !page || !page.content) return;
        const merged = { ...fallback, ...page.content };
        cache.set(slug, merged);
        setContent(merged);
      })
      .catch(() => {
        // Keep fallback content if API is unreachable
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return content;
}
