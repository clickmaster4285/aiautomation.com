// Inline renderer for solution copy: **bold** → <strong>, [text](/path) → <Link>.
// Anything else renders as plain text, so literal "**" never reaches the page.
import Link from 'next/link';
import { isNoindexHref } from '@/lib/solution-indexing';

// **bold**, ==keyword highlight== (lib/inline-links-core emphasizeKeyword) and [anchor](/path) links.
const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|\[[^\]]+\]\((?:\/[^)\s]*|https?:\/\/[^)\s]+)\))/g;

export function RichText({ text, linkClassName }: { text?: string | null; linkClassName?: string }) {
  if (!text) return null;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index!;
    // Plain text goes in as a bare string: strings need no key, and a Fragment per run of text added
    // about 35 bytes each to the page's inline React payload (18 Dec 2026, page-weight ticket T7).
    if (start > last) nodes.push(text.slice(last, start));
    const tok = m[0];
    if (tok.startsWith('==')) {
      // The page's primary keyword: bold, same colour as the surrounding text.
      nodes.push(<strong key={key++} className="font-bold text-inherit">{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith('**')) {
      // Bold text may itself hold a link: **[text](/path):**
      const inner = tok.slice(2, -2).trim();
      nodes.push(<strong key={key++} className="font-semibold text-inherit">{inner.includes('](') ? <RichText text={inner} linkClassName={linkClassName} /> : inner}</strong>);
      // Copy often has "**Title**description" with no space; add one.
      const next = text[start + tok.length];
      if (next && /[A-Za-z0-9]/.test(next)) nodes.push(' ');
    } else {
      const [, label, href] = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      // Links to noindex pages (for-<industry>) keep their words as plain text.
      if (isNoindexHref(href)) nodes.push(label);
      else nodes.push(
        <Link
          key={key++}
          href={href}
          className={
            linkClassName ??
            'ctx-link ctx-link-default'
          }
        >
          {label}
        </Link>
      );
    }
    last = start + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  // Text with no markup (most strings) renders as the string itself, with no wrapper at all.
  if (nodes.length === 1 && typeof nodes[0] === 'string') return nodes[0];
  return <>{nodes}</>;
}

/** Plain-text version (for places that must not contain markup, e.g. aria labels or icon matching). */
export const stripMarkup = (text: string) =>
  text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/==([^=]+)==/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
