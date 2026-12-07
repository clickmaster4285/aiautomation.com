// components/landingPage/MotionFeatures.tsx
// Loads framer-motion's animation features once for the whole site. Components that import
// `m as motion` (the homepage sections, CtaBand, CTA...) then ship only the small `m` component
// instead of the full `motion` bundle. domAnimation covers animate, variants, exit, whileHover,
// whileTap, whileInView and focus; it has no layout or drag animations, which those sections don't use.
// A component that needs layout/drag can keep importing `motion` as before.
// The features are imported dynamically, so they are a separate chunk fetched after the page renders,
// not part of the critical-path JavaScript. Nothing above the fold waits for them: the hero text is static.
'use client';

import { LazyMotion } from 'framer-motion';

const loadFeatures = () => import('./motion-features').then((mod) => mod.default);

export default function MotionFeatures({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
