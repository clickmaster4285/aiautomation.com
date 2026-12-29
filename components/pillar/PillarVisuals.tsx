// components/pillar/PillarVisuals.tsx
// HTML demonstrations for pillar service pages (Section.visuals): a before/after comparison, a run log, a
// reporting dashboard, an AI drafting-tool screen and a roadmap. All data is synthetic and every frame says
// so in its label. They are plain server-rendered HTML (no images, no client JavaScript), so they stay sharp,
// are read by screen readers and search engines as text, and add nothing to the JS bundle.
// Status is always written out, never shown by colour alone.
import type { PillarVisual, RunStatus } from '@/content/type';
import { toneText, type Tone } from './shared';

const STATUS: Record<RunStatus, { text: string; cls: string; mark: string }> = {
  done: { text: 'Done', cls: 'border-ink/20 text-ink/70', mark: '✓' },
  review: { text: 'Flagged for review', cls: 'border-brand bg-[#fef5f5] text-brand-strong', mark: '!' },
  waiting: { text: 'Waiting for a person', cls: 'border-dashed border-ink/40 text-ink/75', mark: '…' },
  stopped: { text: 'Stopped, passed to a person', cls: 'border-brand bg-brand-strong text-white', mark: '■' },
  skipped: { text: 'Not started', cls: 'border-border text-muted-foreground', mark: '–' },
};

function Chip({ status }: { status: RunStatus }) {
  const s = STATUS[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 text-[11px] font-medium ${s.cls}`}>
      <span aria-hidden="true">{s.mark}</span>
      {s.text}
    </span>
  );
}

/** Light "application window" surface, used on paper and ink sections alike. */
function Frame({
  title,
  meta,
  note,
  tone,
  label = 'Demonstration · synthetic data',
  children,
}: {
  title: string;
  meta?: string[];
  note?: string;
  tone: Tone;
  label?: string;
  children: React.ReactNode;
}) {
  const t = toneText(tone);
  return (
    <figure className="reveal mt-12 md:mt-16">
      <div className={`overflow-hidden border bg-white text-ink ${t.dark ? 'border-white/20' : 'border-border'}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border bg-muted px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            </span>
            <p className="text-sm font-medium leading-snug">{title}</p>
          </div>
          <span className="eyebrow border border-brand px-2 py-0.5 text-[10px] text-brand-strong">{label}</span>
        </div>
        {meta && meta.length > 0 && (
          <ul className="flex flex-wrap gap-x-5 gap-y-1 border-b border-border px-4 py-2 text-xs text-muted-foreground">
            {meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        <div className="p-4 md:p-6">{children}</div>
      </div>
      {note && <figcaption className={`mt-3 max-w-4xl text-[13px] leading-relaxed ${t.muted}`}>{note}</figcaption>}
    </figure>
  );
}

function BeforeAfter({ v, tone }: { v: Extract<PillarVisual, { kind: 'before-after' }>; tone: Tone }) {
  return (
    <Frame title={v.title} note={v.note} tone={tone} label="Illustrative comparison">
      <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {[
          { col: v.before, after: false },
          { col: v.after, after: true },
        ].map(({ col, after }) => (
          <div key={col.title} className={`p-5 ${after ? 'bg-white' : 'bg-muted'}`}>
            <p className={`eyebrow mb-4 text-[11px] ${after ? 'text-brand-strong' : 'text-muted-foreground'}`}>{col.title}</p>
            <ol className="space-y-3">
              {col.items.map((it, i) => (
                <li key={it} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-[11px] font-medium ${
                      after ? 'bg-ink text-white' : 'border border-ink/25 text-ink/60'
                    }`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function RunLog({ v, tone }: { v: Extract<PillarVisual, { kind: 'run-log' }>; tone: Tone }) {
  return (
    <Frame title={v.title} meta={v.meta} note={v.note} tone={tone}>
      <ol className="divide-y divide-border border-y border-border">
        {v.steps.map((s, i) => (
          <li key={i} className="grid grid-cols-[2rem_1fr] gap-x-3 gap-y-2 py-3.5 sm:grid-cols-[2rem_1fr_auto]">
            <span className="pt-0.5 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
                {s.label}
                <span className="border border-border bg-muted px-1.5 py-px text-[10px] font-normal uppercase tracking-wide text-muted-foreground">
                  {s.actor}
                </span>
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/70">{s.detail}</p>
            </div>
            <div className="col-start-2 sm:col-start-3 sm:row-start-1 sm:pt-0.5">
              <Chip status={s.status} />
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

function Dashboard({ v, tone }: { v: Extract<PillarVisual, { kind: 'dashboard' }>; tone: Tone }) {
  const max = Math.max(...v.bars.rows.map((r) => r.value), 1);
  return (
    <Frame title={v.title} meta={[v.period]} note={v.note} tone={tone}>
      <ul className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 2xl:grid-cols-4">
        {v.kpis.map((k) => (
          <li key={k.label} className="bg-white p-4">
            <p className="text-xs text-muted-foreground">{k.label}</p>
            <p className="mt-1 font-mono text-2xl tracking-tight text-ink">{k.value}</p>
            <p className="mt-1 text-xs text-ink/70">{k.change}</p>
            {k.flag && (
              <p className="mt-2 inline-flex border border-brand bg-brand/5 px-1.5 py-px text-[11px] font-medium text-brand-strong">
                ! {k.flag}
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-5 grid grid-cols-1 gap-5 2xl:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <div className="border border-border p-4">
            <p className="mb-3 text-xs font-medium text-ink">{v.bars.title}</p>
            <ul className="space-y-2.5">
              {v.bars.rows.map((r) => (
                <li key={r.label} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-xs text-ink/75">
                  <span className="truncate">{r.label}</span>
                  <span className="h-2.5 bg-muted" aria-hidden="true">
                    <span className="block h-full bg-ink" style={{ width: `${(r.value / max) * 100}%` }} />
                  </span>
                  <span className="font-mono text-ink">{r.display}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-border p-4">
            <p className="mb-3 text-xs font-medium text-ink">Data checks before the report is filled</p>
            <ul className="space-y-2">
              {v.checks.map((c) => (
                <li key={c.label} className="flex flex-col items-start gap-1.5 text-[13px] text-ink/75 sm:flex-row sm:justify-between sm:gap-3">
                  <span className="min-w-0 flex-1">{c.label}</span>
                  <Chip status={c.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col border border-border bg-muted p-4">
          <p className="text-xs font-medium text-ink">{v.summary.title}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">{v.summary.text}</p>
          <p className="mt-4 inline-flex self-start border border-dashed border-ink/40 px-2 py-0.5 text-[11px] font-medium text-ink/75">
            {v.summary.status}
          </p>
        </div>
      </div>
    </Frame>
  );
}

function Assistant({ v, tone }: { v: Extract<PillarVisual, { kind: 'assistant' }>; tone: Tone }) {
  return (
    <Frame title={v.title} meta={v.context} note={v.note} tone={tone}>
      <div className="grid grid-cols-1 gap-5 2xl:grid-cols-[1fr_1.5fr]">
        <div className="space-y-5">
          <div className="border border-border p-4">
            <p className="mb-3 text-xs font-medium text-ink">Requirements extracted from the tender</p>
            <ul className="space-y-2">
              {v.requirements.map((r) => (
                <li key={r.label} className="flex flex-col items-start gap-1.5 text-[13px] text-ink/75 sm:flex-row sm:justify-between sm:gap-3">
                  <span className="min-w-0 flex-1">{r.label}</span>
                  <Chip status={r.status} />
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-border p-4">
            <p className="mb-3 text-xs font-medium text-ink">Sources the draft may use</p>
            <ul className="space-y-1.5 text-[13px] text-ink/75">
              {v.sources.map((s) => (
                <li key={s.ref} className="flex gap-2">
                  <span className="font-mono text-brand-strong">[{s.ref}]</span>
                  <span>{s.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-5">
          <div className="border border-border bg-muted p-4">
            <p className="text-xs font-medium text-ink">AI draft · {v.draft.heading}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{v.draft.text}</p>
          </div>
          <div className="border border-border p-4">
            <p className="mb-3 text-xs font-medium text-ink">Rule checks run by the software, not the AI</p>
            <ul className="space-y-2">
              {v.checks.map((c) => (
                <li key={c.label} className="flex flex-col items-start gap-1.5 text-[13px] text-ink/75 sm:flex-row sm:justify-between sm:gap-3">
                  <span className="min-w-0 flex-1">{c.label}</span>
                  <Chip status={c.status} />
                </li>
              ))}
            </ul>
          </div>
          <p className="inline-flex border border-dashed border-ink/40 px-2 py-0.5 text-[11px] font-medium text-ink/75">
            {v.status}
          </p>
        </div>
      </div>
    </Frame>
  );
}

function Roadmap({ v, tone }: { v: Extract<PillarVisual, { kind: 'roadmap' }>; tone: Tone }) {
  return (
    <Frame title={v.title} note={v.note} tone={tone} label="Illustrative deliverable">
      <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-4">
        {v.lanes.map((lane) => (
          <div key={lane.title} className="bg-white p-4">
            <p className="eyebrow text-[10px] text-brand-strong">{lane.tag}</p>
            <p className="mt-1 text-sm font-medium text-ink">{lane.title}</p>
            <ul className="mt-4 space-y-3">
              {lane.items.map((it) => (
                <li key={it.title} className="border border-border bg-muted p-3">
                  <p className="text-[13px] font-medium text-ink">{it.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/70">{it.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export default function PillarVisuals({ visuals, tone }: { visuals: PillarVisual[]; tone: Tone }) {
  return (
    <>
      {visuals.map((v, i) => {
        switch (v.kind) {
          case 'before-after':
            return <BeforeAfter key={i} v={v} tone={tone} />;
          case 'run-log':
            return <RunLog key={i} v={v} tone={tone} />;
          case 'dashboard':
            return <Dashboard key={i} v={v} tone={tone} />;
          case 'assistant':
            return <Assistant key={i} v={v} tone={tone} />;
          case 'roadmap':
            return <Roadmap key={i} v={v} tone={tone} />;
        }
      })}
    </>
  );
}
