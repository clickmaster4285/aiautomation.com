// components/pillar/PillarTable.tsx
// Grid sections with `columns`: a sharp-cornered bordered table on desktop (eyebrow headers, display
// first column), stacked cards on mobile so nothing scrolls sideways. Cells support **bold** and links.
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { Figure, SectionHeader, linkCls, toneText, type Tone } from './shared';

// Single-markup tables. The classes are named once in globals.css (.pl-table, .pl-tr, .pl-td ...; 18 Dec 2026,
// ticket PF-03/AIA-04): tables with up to 3 columns switch from cards to a table at xl (.pl-bx), 4 columns at
// 2xl (.pl-b2) because they need more room next to the contents bar, and 5+ columns never fit beside it, so
// they stay cards (no breakpoint class). bg-transparent at the breakpoint stays inline: it competes with the
// tone background utility, and utilities win over the components layer. Written out for Tailwind.
const SINGLE = {
  xl: { mode: 'pl-bx', clear: 'xl:bg-transparent' },
  '2xl': { mode: 'pl-b2', clear: '2xl:bg-transparent' },
  cards: { mode: '', clear: '' },
};

export default function PillarTable({
  section,
  marker,
  tone,
  single = false,
}: {
  section: Section;
  marker: string;
  tone: Tone;
  /** Render the content once: stacked cards, then a table from xl (2xl for 4 columns; 5+ stay cards). See ServiceContent.singleTables. */
  single?: boolean;
}) {
  const t = toneText(tone);
  const link = linkCls(t.dark);
  const columns = section.columns || [];
  const rows = (section.items || []).map((item) => [item.title || '', ...(item.columns || [])]);

  if (single) {
    // One <table>. Below the breakpoint the rows display as the same bordered cards as the mobile layout,
    // each cell labelled with its column; from the breakpoint, where the column is wide enough next to the
    // contents bar, it is a normal table. Explicit ARIA roles keep table semantics while display is changed.
    const k = columns.length >= 5 ? SINGLE.cards : columns.length === 4 ? SINGLE['2xl'] : SINGLE.xl;
    return (
      <>
        <SectionHeader section={section} marker={marker} tone={tone} />
        <div className={`reveal border ${t.border}`}>
          <table role="table" className={`pl-table ${k.mode}`}>
            <colgroup>
              {columns.map((_, i) => (
                <col key={i} className={i === 0 ? 'w-[30%]' : undefined} />
              ))}
            </colgroup>
            <thead role="rowgroup" className="pl-thead">
              <tr role="row" className={`border-b ${t.border}`}>
                {columns.map((col) => (
                  <th key={col} role="columnheader" scope="col" className={`pl-colh ${t.muted}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className={`pl-tbody ${k.clear} ${t.gridBg} ${t.divide}`}>
              {rows.map((row, r) => (
                <tr key={r} role="row" className={`group pl-tr ${k.clear} ${t.cell} ${t.hover}`}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} role="rowheader" scope="row" className="pl-th">
                        <span className="flex gap-3">
                          <span className={`pl-num ${t.dark ? 'text-brand' : 'text-brand-strong'}`}>{String(r + 1).padStart(2, '0')}</span>
                          <span className="pl-title">
                            <RichText text={cell} linkClassName={link} />
                          </span>
                        </span>
                      </th>
                    ) : (
                      <td key={c} role="cell" className={`pl-td ${t.body}`}>
                        <span className={`pl-label ${t.muted}`}>{columns[c]}</span>
                        <RichText text={cell} linkClassName={link} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {section.figure && <Figure figure={section.figure} tone={tone} />}
      </>
    );
  }

  return (
    <>
      <SectionHeader section={section} marker={marker} tone={tone} />

      {/* Desktop table */}
      <div className={`reveal hidden border md:block ${t.border}`}>
        <table className="w-full table-fixed text-left">
          <colgroup>
            {columns.map((_, i) => (
              <col key={i} className={i === 0 ? 'w-[30%]' : undefined} />
            ))}
          </colgroup>
          <thead>
            <tr className={`border-b ${t.border}`}>
              {columns.map((col) => (
                <th key={col} scope="col" className={`eyebrow px-6 py-4 text-xs font-normal ${t.muted}`}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${t.divide}`}>
            {rows.map((row, r) => (
              <tr key={r} className={`group align-top transition-colors ${t.hover}`}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row" className="px-6 py-6 font-normal">
                      <span className="flex gap-3">
                        <span className="eyebrow pt-1.5 text-xs text-brand tabular-nums">{String(r + 1).padStart(2, '0')}</span>
                        <span className="display text-lg leading-snug transition-colors group-hover:text-brand">
                          <RichText text={cell} linkClassName={link} />
                        </span>
                      </span>
                    </th>
                  ) : (
                    <td key={c} className={`px-6 py-6 text-[15px] leading-relaxed ${t.body}`}>
                      <RichText text={cell} linkClassName={link} />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className={`reveal grid grid-cols-1 gap-px border md:hidden ${t.border} ${t.gridBg}`}>
        {rows.map((row, r) => (
          <div key={r} className={`p-5 ${t.cell}`}>
            <div className="mb-4 flex gap-3">
              <span className="eyebrow pt-1 text-xs text-brand tabular-nums">{String(r + 1).padStart(2, '0')}</span>
              <h3 className="display text-xl leading-snug">
                <RichText text={row[0]} linkClassName={link} />
              </h3>
            </div>
            <dl className="space-y-3">
              {row.slice(1).map((cell, c) => (
                <div key={c}>
                  <dt className={`eyebrow mb-1 text-[11px] ${t.muted}`}>{columns[c + 1]}</dt>
                  <dd className={`text-sm leading-relaxed ${t.body}`}>
                    <RichText text={cell} linkClassName={link} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {section.figure && <Figure figure={section.figure} tone={tone} />}
    </>
  );
}
