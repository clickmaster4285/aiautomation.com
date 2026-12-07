// Animation features for <LazyMotion>, in their own chunk so they load after the page renders
// instead of in the critical-path JavaScript (see MotionFeatures.tsx; kebab-case so it cannot clash with that file on case-insensitive disks).
import { domAnimation } from 'framer-motion';

export default domAnimation;
