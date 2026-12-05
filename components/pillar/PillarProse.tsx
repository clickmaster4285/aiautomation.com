// components/pillar/PillarProse.tsx
// Text section in the homepage layout: label row and display heading, then a left-aligned body column
// (max-w-3xl, leaving the right gutter to the contents bar). Each content string becomes a block:
//   lines starting "• "  → bordered checklist rows ("**Term:** text" shows the term in bold)
//   lines starting "1. " → numbered rows with large brand numerals
//   anything else        → paragraphs (the first one is set as a larger lead)
// Inline **bold** and [links](/path) go through RichText.
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { Figure, SectionHeader, toneText, type Tone } from './shared';

type Block =
  | { kind: 'p'; lines: string[] }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] };

function toBlocks(content: Section['content']): Block[] {
  const strings = (Array.isArray(content) ? content : content ? [content] : []).filter((s) => s.trim());
  return strings.map((s) => {
    const lines = s.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.every((l) => /^[•\-–]\s+/.test(l))) return { kind: 'ul', items: lines.map((l) => l.replace(/^[•\-–]\s+/, '')) };
    if (lines.every((l) => /^\d+\.\s+/.test(l))) return { kind: 'ol', items: lines.map((l) => l.replace(/^\d+\.\s+/, '')) };
    return { kind: 'p', lines };
  });
}

/** "**Term:** rest" → term + rest, so list rows can show the term as a small heading. */
function splitTerm(item: string): { term?: string; rest: string } {
  const m = item.match(/^\*\*([^*]+?):?\*\*:?\s*([\s\S]*)$/);
  if (!m) return { rest: item };
  // The term now reads as its own heading, so the text after it starts a sentence.
  const rest = m[2].replace(/^([a-z])/, (c) => c.toUpperCase());
  return { term: m[1].replace(/[.:]+$/, ''), rest };
}

export default function PillarProse({ section, marker, tone }: { section: Section; marker: string; tone: Tone }) {
  const t = toneText(tone);
  const blocks = toBlocks(section.content);
  // The first paragraph line on the page section is set as a larger lead.
  const leadBlock = blocks.findIndex((b) => b.kind === 'p');

  return (
    <>
      <div>
        <SectionHeader section={section} marker={marker} tone={tone} />

        <div className="max-w-3xl space-y-8">
          {blocks.map((b, i) => {
            if (b.kind === 'p') {
              return (
                <div key={i} className="space-y-4">
                  {b.lines.map((line, j) => {
                    const lead = i === leadBlock && j === 0;
                    return (
                      <p
                        key={j}
                        className={
                          lead
                            ? `text-lg leading-relaxed md:text-xl ${t.dark ? 'text-white/90' : 'text-ink'}`
                            : `text-base leading-relaxed md:text-lg ${t.body}`
                        }
                      >
                        <RichText text={line} />
                      </p>
                    );
                  })}
                </div>
              );
            }
            if (b.kind === 'ul') {
              return (
                <ul key={i} className={`divide-y border-y ${t.divide} ${t.border}`}>
                  {b.items.map((item, j) => {
                    const { term, rest } = splitTerm(item);
                    return (
                      <li key={j} className="flex gap-4 py-4 md:py-5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
                        <div className="text-base leading-relaxed md:text-lg">
                          {term && <span className="display mr-2 text-lg md:text-xl">{term}.</span>}
                          <span className={t.body}>
                            <RichText text={rest} />
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              );
            }
            return (
              <ol key={i} className={`divide-y border-y ${t.divide} ${t.border}`}>
                {b.items.map((item, j) => {
                  const { term, rest } = splitTerm(item);
                  return (
                    <li key={j} className="grid grid-cols-[3rem_1fr] gap-4 py-5 md:grid-cols-[4rem_1fr] md:py-6">
                      <span className="display-italic text-3xl leading-none text-brand tabular-nums md:text-4xl">
                        {String(j + 1).padStart(2, '0')}
                      </span>
                      <div>
                        {term && <h3 className="display mb-1 text-xl md:text-2xl">{term}</h3>}
                        <p className={`text-base leading-relaxed md:text-lg ${t.body}`}>
                          <RichText text={rest} />
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            );
          })}
        </div>
      </div>
      {section.figure && <Figure figure={section.figure} tone={tone} />}
    </>
  );
}
