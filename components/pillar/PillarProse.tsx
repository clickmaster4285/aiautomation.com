// components/pillar/PillarProse.tsx
// Text section in the homepage / industry layout. Each content string becomes a block:
//   first paragraph            → editorial split: large lead on the left, the rest of the block on the right
//   other paragraphs           → reading column from the left edge
//   a lone line ending in ":"  → full-width intro line for the list that follows
//   "• **Term:** text" lines   → bordered card grid (term as the card title), as on the industry pages
//   "• text" lines (no terms)  → checklist in the reading column
// Blocks slide in on scroll (.reveal) and cards respond to hover (.pillar-card), see globals.css.
//   "1. **Term:** text" lines  → numbered card grid with large brand numerals
// Inline **bold** and [links](/path) go through RichText with the quieter pillar link style.
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { Figure, SectionHeader, linkCls, toneText, type Tone } from './shared';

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

/** "**Term:** rest" → term + rest, so list items can show the term as a card title. */
function splitTerm(item: string): { term?: string; rest: string } {
  const m = item.match(/^\*\*([^*]+?):?\*\*:?\s*([\s\S]*)$/);
  if (!m) return { rest: item };
  // The term now reads as its own heading, so the text after it starts a sentence.
  const rest = m[2].replace(/^([a-z])/, (c) => c.toUpperCase());
  return { term: m[1].replace(/[.:]+$/, ''), rest };
}

/** Grid columns for n cards; five sit 3 + 2 on a six-column grid so none is left alone. */
function cardGrid(n: number) {
  // Two columns until 2xl (the contents bar takes the right gutter from xl); an odd last card spans the row.
  const lastFull = (i: number) => (n % 2 === 1 && i === n - 1 ? 'sm:col-span-2' : '');
  if (n === 5)
    return {
      grid: 'sm:grid-cols-2 2xl:grid-cols-6',
      span: (i: number) => `${lastFull(i)} ${i < 3 ? '2xl:col-span-2' : '2xl:col-span-3'}`,
    };
  if (n === 4 || n === 2) return { grid: 'sm:grid-cols-2', span: () => '' };
  return { grid: 'sm:grid-cols-2 2xl:grid-cols-3', span: (i: number) => `${lastFull(i)} 2xl:col-span-1` };
}

export default function PillarProse({ section, marker, tone }: { section: Section; marker: string; tone: Tone }) {
  const t = toneText(tone);
  const link = linkCls(t.dark);
  // Consecutive paragraph blocks are merged, so the lead on the left has its follow-on text on the right.
  // A lone "Intro:" line stays separate because it introduces the list after it.
  const isIntro = (b: Block) => b.kind === 'p' && b.lines.length === 1 && /:$/.test(b.lines[0]) && b.lines[0].length < 120;
  const blocks = toBlocks(section.content).reduce<Block[]>((acc, b) => {
    const prev = acc[acc.length - 1];
    if (prev?.kind === 'p' && b.kind === 'p' && !isIntro(prev) && !isIntro(b)) prev.lines.push(...b.lines);
    else acc.push(b.kind === 'p' ? { kind: 'p', lines: [...b.lines] } : b);
    return acc;
  }, []);
  const leadBlock = blocks.findIndex((b) => b.kind === 'p');
  const body = `text-base leading-relaxed md:text-[17px] ${t.body}`;
  // Paragraphs and checklists after the lead start at the left edge: in a right-hand column they left
  // half the section empty, especially after a full-width card grid.
  const column = 'max-w-4xl';

  return (
    <>
      <SectionHeader section={section} marker={marker} tone={tone} />

      <div className="space-y-12 md:space-y-14">
        {blocks.map((b, i) => {
          if (b.kind === 'p') {
            // Short intro to the list below ("What moves the cost:").
            if (isIntro(b)) {
              return (
                <p key={i} className={`eyebrow text-xs md:text-sm ${t.muted}`}>
                  {b.lines[0].replace(/:$/, '')}
                </p>
              );
            }
            if (i === leadBlock) {
              const [lead, ...rest] = b.lines;
              return (
                <div key={i} className={`reveal grid gap-6 2xl:grid-cols-12 2xl:gap-10 ${rest.length ? '' : '2xl:[&>p]:col-span-8'}`}>
                  <p
                    className={`text-lg font-medium leading-relaxed md:text-xl md:leading-[1.6] 2xl:col-span-5 ${t.dark ? 'text-white' : 'text-ink'}`}
                  >
                    <RichText text={lead} linkClassName={link} />
                  </p>
                  {rest.length > 0 && (
                    <div className={`max-w-3xl space-y-5 2xl:col-span-7 ${body}`}>
                      {rest.map((line, j) => (
                        <p key={j}>
                          <RichText text={line} linkClassName={link} />
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <div key={i} className={`reveal space-y-5 ${column} ${body}`}>
                {b.lines.map((line, j) => (
                  <p key={j}>
                    <RichText text={line} linkClassName={link} />
                  </p>
                ))}
              </div>
            );
          }

          const items = b.items.map(splitTerm);
          const termed = items.every((it) => it.term);

          // Plain bullets: a checklist in the reading column.
          if (b.kind === 'ul' && !termed) {
            return (
              <ul key={i} className={`reveal divide-y border-y ${column} ${t.divide} ${t.border}`}>
                {items.map((it, j) => (
                  <li key={j} className={`group flex gap-4 py-4 transition-colors ${body} ${t.dark ? 'hover:text-white' : 'hover:text-ink'}`}>
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brand transition-transform duration-300 group-hover:scale-150"
                      aria-hidden="true"
                    />
                    <span>
                      <RichText text={it.rest} linkClassName={link} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          }

          // Term lists and numbered lists: bordered card grid.
          const { grid, span } = cardGrid(items.length);
          const List = b.kind === 'ol' ? 'ol' : 'ul';
          return (
            <List key={i} className={`reveal grid grid-cols-1 gap-px border ${grid} ${t.border} ${t.gridBg}`}>
              {items.map((it, j) => (
                <li key={j} className={`pillar-card group flex flex-col p-6 md:p-8 ${t.cell} ${span(j)}`}>
                  {b.kind === 'ol' ? (
                    <span className="display-italic mb-6 inline-block origin-left text-4xl leading-none text-brand tabular-nums transition-transform duration-300 group-hover:scale-110 md:text-5xl">
                      {String(j + 1).padStart(2, '0')}
                    </span>
                  ) : (
                    <span className="mb-6 flex items-center justify-between">
                      <span className="h-2 w-8 bg-brand transition-[width] duration-500 ease-out group-hover:w-16" aria-hidden="true" />
                      <span className={`eyebrow text-xs transition-colors group-hover:text-brand ${t.muted}`}>
                        {String(j + 1).padStart(2, '0')}
                      </span>
                    </span>
                  )}
                  {it.term && (
                    <h3 className="display mb-3 text-xl leading-snug transition-colors group-hover:text-brand md:text-2xl">{it.term}</h3>
                  )}
                  <p className={`text-[15px] leading-relaxed ${t.muted}`}>
                    <RichText text={it.rest} linkClassName={link} />
                  </p>
                </li>
              ))}
            </List>
          );
        })}
      </div>

      {section.figure && <Figure figure={section.figure} tone={tone} />}
    </>
  );
}
