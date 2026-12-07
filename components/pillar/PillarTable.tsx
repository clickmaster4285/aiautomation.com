// components/pillar/PillarTable.tsx
// Grid sections with `columns`: a sharp-cornered bordered table on desktop (eyebrow headers, display
// first column), stacked cards on mobile so nothing scrolls sideways. Cells support **bold** and links.
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { Figure, SectionHeader, linkCls, toneText, type Tone } from './shared';

export default function PillarTable({ section, marker, tone }: { section: Section; marker: string; tone: Tone }) {
  const t = toneText(tone);
  const link = linkCls(t.dark);
  const columns = section.columns || [];
  const rows = (section.items || []).map((item) => [item.title || '', ...(item.columns || [])]);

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
