// A deliberately small allowlist HTML sanitizer for admin-authored page
// content. It is regex-based, not a full HTML parser, so it is a
// reasonable guard against accidental script injection (e.g. pasted
// content carrying a <script> tag or an onclick handler) but it is not a
// hardened defense the way a DOM-based sanitizer (e.g. DOMPurify run
// through jsdom) would be. That wasn't installed here since it pulls in a
// heavier dependency tree; swap this out if this ever needs to resist a
// determined attacker rather than an accidental paste.
const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'span',
  'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'figure', 'figcaption',
]);

export function sanitizeHtml(html) {
  if (!html) return '';
  let out = String(html);

  // Strip dangerous elements entirely, including their content.
  out = out.replace(/<(script|style|iframe|object|embed|form)[^>]*>[\s\S]*?<\/\1>/gi, '');
  out = out.replace(/<(script|style|iframe|object|embed|form)[^>]*\/?>/gi, '');

  // Strip HTML comments (can hide conditional-comment tricks in old IE, harmless here but tidy).
  out = out.replace(/<!--[\s\S]*?-->/g, '');

  out = out.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (match, rawTag, rawAttrs) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return '';
    const closing = match.startsWith('</');
    if (closing) return `</${tag}>`;

    let attrs = '';
    if (tag === 'a') {
      const href = /\shref\s*=\s*"([^"]*)"/i.exec(rawAttrs) || /\shref\s*=\s*'([^']*)'/i.exec(rawAttrs);
      if (href && /^(https?:|\/|#|mailto:)/i.test(href[1])) {
        attrs += ` href="${href[1].replace(/"/g, '&quot;')}" rel="noopener noreferrer" target="_blank"`;
      }
    }
    if (tag === 'img') {
      const src = /\ssrc\s*=\s*"([^"]*)"/i.exec(rawAttrs) || /\ssrc\s*=\s*'([^']*)'/i.exec(rawAttrs);
      const alt = /\salt\s*=\s*"([^"]*)"/i.exec(rawAttrs) || /\salt\s*=\s*'([^']*)'/i.exec(rawAttrs);
      if (src && /^(https?:|\/)/i.test(src[1])) {
        attrs += ` src="${src[1].replace(/"/g, '&quot;')}"`;
      }
      attrs += ` alt="${alt ? alt[1].replace(/"/g, '&quot;') : ''}" loading="lazy"`;
    }
    return `<${tag}${attrs}>`;
  });

  return out.trim();
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function isValidSlug(slug) {
  return typeof slug === 'string' && slug.length >= 2 && slug.length <= 80 && SLUG_RE.test(slug);
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}
