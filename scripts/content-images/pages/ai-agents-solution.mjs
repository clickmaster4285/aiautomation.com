// scripts/content-images/pages/ai-agents-solution.mjs (the service page uses ai-agent-development.mjs)
// Diagrams for /solutions/ai-agents (content/Solutions/ai-agents.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

const W = 1920;
const PAD = 80;

/** Two-pass compose: measure the header, build the body, then size the canvas. */
function compose(head, body) {
  const { top } = frame({ ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Workflow vs agent ----------------------------------------------------------
const LANES = [
  {
    label: 'A WORKFLOW: THE PATH IS FIXED',
    steps: [
      ['Trigger', 'A form, email or record change starts it.'],
      ['Step 1', 'The same action every time.'],
      ['Step 2', 'The next action you drew.'],
      ['Branch', 'A rule picks one of the set paths.'],
      ['Done', 'It ends where you decided.'],
    ],
    ai: [],
  },
  {
    label: 'AN AGENT: A LOOP TOWARDS A GOAL',
    steps: [
      ['Goal', 'A task with a clear finish line.'],
      ['Decide', 'The model picks the next step.'],
      ['Use a tool', 'Look up, draft or update, within limits.'],
      ['Check', 'Read the result; repeat if needed.'],
      ['Done or hand over', 'Finished, or passed to a person.'],
    ],
    ai: [1],
  },
];
const anatomy = compose(
  {
    kicker: 'AI agents',
    title: 'Fixed path or a loop: a workflow vs an AI agent',
    subtitle: 'Both connect to your systems. The difference is who decides what happens next.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 220;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const isAi = lane.ai.includes(i);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: isAi ? C.brandSoft : C.paper });
        if (isAi) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, 'AI', tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, 'AI', tagOpts).svg;
        }
        if (i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
      if (li === 1) {
        // loop back from Check to Decide
        const xCheck = PAD + 3 * (colW + gap) + colW / 2;
        const xDecide = PAD + 1 * (colW + gap) + colW / 2;
        const yb = y0 + labelH + bh;
        svg += `<path d="M ${xCheck} ${yb + 4} L ${xCheck} ${yb + 30} L ${xDecide} ${yb + 30} L ${xDecide} ${yb + 12}" fill="none" stroke="${C.muted}" stroke-width="3"/>`;
        svg += arrow(xDecide, yb + 24, xDecide, yb + 6);
        svg += text((xCheck + xDecide) / 2, yb + 24, 'repeat', { size: 20, fill: C.muted, anchor: 'middle' });
      }
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 70;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Guardrails around every agent', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Narrow tools, its own credentials, approval on risky actions, limits, a log of every step and a stop switch.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 70 + lh };
  }
);

// 2. Task fit factors -----------------------------------------------------------
const FIT_ROWS = [
  ['Inputs vary', 'Emails, documents and requests differ every time', 'Every case fits the same form'],
  ['Several tools', 'The task needs look-ups and updates in a few systems', 'One system, one action'],
  ['Clear finish line', 'You can say exactly when the task is done', 'Success is a matter of opinion'],
  ['Checkable result', 'A person or a rule can check the output quickly', 'Errors only show up months later'],
  ['Reversible', 'A wrong step can be spotted and undone', 'A wrong step moves money or cannot be undone'],
  ['Enough volume', 'It happens daily and takes real time', 'A few times a month'],
];
const fit = compose(
  {
    kicker: 'Choosing a task',
    title: 'Six signs a task suits an AI agent',
    subtitle: 'Score each candidate task. Start where most of the middle column is true.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [400, 680, 680],
      columns: ['Sign', 'Suits an agent', 'Better without one'],
      rows: FIT_ROWS,
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from first task to live agent, each with a gate',
    subtitle: 'Goal, tools, permissions and approvals are agreed before building. Timelines are in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Real examples of the task, the systems, the exceptions and today\'s baseline.', foot: 'Gate: first task agreed' },
      { title: 'Strategy & design', subtitle: 'Goal, finish line, tools, permissions, approvals, limits, hand-over.', foot: 'Gate: you approve in writing' },
      { title: 'Development', subtitle: 'Agent, tools and logs built in your accounts with its own credentials.', foot: 'Gate: passes the test set' },
      { title: 'Testing', subtitle: 'Repeated runs on real, messy and hostile cases; every tool call checked.', foot: 'Gate: your team signs off' },
      { title: 'Deployment', subtitle: 'Draft mode first: a person approves each action, then limits widen.', foot: 'Gate: owner, alerts, stop switch' },
      { title: 'Monitoring', subtitle: 'Completed tasks, overrides, hand-overs, cost per task and errors.', foot: 'Ongoing: next task' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 4. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that stall AI agent projects',
    subtitle: 'What happens, and what to do instead.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Buying the label, not the agent', 'A chatbot or a fixed script is sold as an "agent" and cannot do the task.', 'Ask to see it choose tools on your real cases, with the log of each step.'],
        ['Nobody owns its decisions', 'Overrides and errors pile up, and no one changes the rules or the limits.', 'A named owner who reviews the log, approves changes and can stop it.'],
        ['Counting activity, not results', 'Tasks touched look impressive while the cost per finished task climbs.', 'Measure finished tasks, overrides and cost per task against a baseline.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 5. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'AI Agents: Examples and Use Cases', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'What AI agents can do in each department, how they differ from workflows, and how to choose the first task.', 1000, { size: 28, fill: C.muted });
    const chips = ['Sales', 'Support', 'Finance', 'Operations', 'IT'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 520, c, { size: 22, fill: C.secondary, color: C.ink });
      chipSvg += ch.svg;
      cx += ch.w + 14;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + chipSvg +
      `</svg>`
    );
  },
};

const ALT = {
  anatomy: 'How an AI agent differs from a workflow. A workflow follows a fixed path: a trigger such as a form, email or record change starts it, the same steps run every time, a rule picks one of the set branches and it ends where you decided. An AI agent works in a loop towards a goal: it is given a task with a clear finish line, the model decides the next step, it uses a tool to look something up, draft or update within limits, checks the result and repeats until the task is done or it hands over to a person. Around every agent sit guardrails: narrow tools, its own credentials, approval on risky actions, limits, a log of every step and a stop switch.',
  fit: 'Six signs a task suits an AI agent. Inputs vary: suits an agent if emails, documents and requests differ every time, better without one if every case fits the same form. Several tools: suits an agent if the task needs look-ups and updates in a few systems, not if it is one system and one action. Clear finish line: suits an agent if you can say exactly when the task is done, not if success is a matter of opinion. Checkable result: suits an agent if a person or a rule can check the output quickly, not if errors only show up months later. Reversible: suits an agent if a wrong step can be spotted and undone, not if it moves money or cannot be undone. Enough volume: suits an agent if it happens daily and takes real time, not if it happens a few times a month.',
  process: 'Six phases of an AI agent project with the gate after each: discovery collects real examples of the task, the systems, the exceptions and today\'s baseline; strategy and design set the goal, finish line, tools, permissions, approvals, limits and hand-over, approved in writing; development builds the agent, its tools and logs in your accounts with its own credentials until it passes the test set; testing runs real, messy and hostile cases several times and checks every tool call until your team signs off; deployment starts in draft mode with a person approving each action before limits widen; and monitoring tracks completed tasks, overrides, hand-overs, cost per task and errors.',
  failures: 'Three mistakes that stall AI agent projects: buying the label, not the agent, where a chatbot or fixed script is sold as an agent, avoided by asking to see it choose tools on your real cases with a log of each step; nobody owning its decisions, so overrides and errors pile up, avoided with a named owner who reviews the log, approves changes and can stop it; and counting activity instead of results, avoided by measuring finished tasks, overrides and cost per task against a baseline.',
};

const H2 = {
  anatomy: 'How AI Agents Work: A Loop Towards a Goal',
  fit: 'How to Choose the First Task for an AI Agent: Six Signs',
  process: 'From First Task to Live Agent: Six Phases, Each With a Gate',
  failures: 'Where AI Agent Projects Go Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/ai-agents',
  contentDir: 'content/seo-content/ai-agents-solution-seo',
  images: [
    { file: 'agent-loop.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'task-fit.webp', heading: H2.fit, w: W, h: fit.h, svg: fit.svg, alt: ALT.fit },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Agents by Clickmasters: examples and use cases by department, how agents differ from workflows, and how to choose the first task.' },
  ],
};

export default page;
