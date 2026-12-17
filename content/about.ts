// content/about.ts
// Copy shared by /about and its three sub-pages (/about/our-approach, /about/our-process,
// /about/why-clickmasters). Same rules as components/about/pageAbout.tsx: company facts come only from
// lib/company-facts.ts; no years in business, team size, client counts, results, timelines or prices.
import { BookOpen, Code, Shield, Target, type LucideIcon } from 'lucide-react';

export type AboutItem = { title: string; desc: string; icon?: LucideIcon };

/** The four principles behind every project. */
export const APPROACH: AboutItem[] = [
  {
    icon: Code,
    title: "Build, don't just advise",
    desc: 'We ship working systems, not strategy decks. The value is in production, not PowerPoint.',
  },
  {
    icon: Shield,
    title: 'Platform-honest',
    desc: 'We recommend the right tool for your situation, even the cheaper one, even when it means less work for us.',
  },
  {
    icon: BookOpen,
    title: 'You own it',
    desc: 'Transparent, documented systems with no black boxes and no lock-in. Take it in-house at any time.',
  },
  {
    icon: Target,
    title: 'Worth automating first',
    desc: 'We start with the tasks that cost your team the most time or cause the most errors, and we tell you when a task is not worth automating.',
  },
];

/** The six steps. Same steps as the homepage "How we work" section (content/services/homepage.ts). */
export const STEPS: (AboutItem & { detail: string; youGet: string })[] = [
  {
    title: 'Discovery',
    desc: 'We review your current processes, tools and pain points to find the best automation opportunities.',
    detail: 'We look at how the work is done today: who does it, in which tools, how often, and where it goes wrong. Repetitive, rule-following tasks are the strongest candidates; tasks that need a person’s judgement on every case usually are not.',
    youGet: 'A short list of the tasks worth automating first, and the ones that are not.',
  },
  {
    title: 'Strategy and mapping',
    desc: 'We map the workflow: triggers, decision points, actions, integrations and the points where a person approves.',
    detail: 'Each workflow is written down step by step before it is built, including which system starts it, where AI reads or decides, which systems it updates and where a person signs off. We also choose the platform that fits your tools and budget.',
    youGet: 'A plan to review. You approve it before anything is built.',
  },
  {
    title: 'Development',
    desc: 'We build the automation, whether that is a workflow, an AI agent or a custom integration.',
    detail: 'We build inside the tools you already use wherever we can, so your team keeps working where it works today. AI handles the steps that need reading or judgement, and the decisions that matter stay with your people.',
    youGet: 'A working build in your own accounts.',
  },
  {
    title: 'Testing',
    desc: 'We test before launch, including edge cases and failure scenarios.',
    detail: 'We check what happens when data is missing, a system is down or a case does not fit the rules, so that exceptions reach a person instead of failing silently.',
    youGet: 'A system that has been tested before it touches live work.',
  },
  {
    title: 'Deployment',
    desc: 'We launch into your live environment and hand over documentation and access.',
    detail: 'The automation goes live in your environment, and the documentation explains what it does, where it runs and how to change it.',
    youGet: 'The documentation, the accounts and the access, handed over to you.',
  },
  {
    title: 'Monitoring and improvement',
    desc: 'Where support after launch is part of the project, we monitor the system and refine it as your business changes.',
    detail: 'Processes change: new fields, new tools, new rules. Whether we look after the system after launch, and how, is agreed in writing before work starts.',
    youGet: 'A system that keeps up with the business, or a clean handover to your own team.',
  },
];

/** What "you own it" means. */
export const OWNERSHIP: AboutItem[] = [
  {
    title: 'Yours',
    desc: 'The workflows, custom code and integrations we build for you, the accounts they run in and the documentation that explains them. They are handed over to you.',
  },
  {
    title: 'Under the provider’s terms',
    desc: 'The platforms and AI models the system runs on, such as n8n, Make, Zapier, HubSpot or an AI model provider. You use them under that provider’s terms and pay its subscription. Neither you nor we own those products.',
  },
  {
    title: 'Agreed in writing',
    desc: 'What is included in a project, any support after launch and who looks after the system are set out before work starts.',
  },
];

/** The About menu's sub-pages, for the "More about us" links on each one. */
export const ABOUT_PAGES = [
  { href: '/about', label: 'About Clickmasters', desc: 'Who we are, the founder and what we build.' },
  { href: '/about/our-approach', label: 'Our Approach', desc: 'The four principles behind every project, and what you own.' },
  { href: '/about/our-process', label: 'Our Development Process', desc: 'The six steps from discovery to a system in production.' },
  { href: '/about/why-clickmasters', label: 'Why Choose Clickmasters', desc: 'Why we exist and what working with us looks like.' },
];
