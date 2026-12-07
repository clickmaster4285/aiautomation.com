// Animation features for <LazyMotion>, in their own chunk so they load after the page renders
// instead of in the critical-path JavaScript (see MotionFeatures.tsx).
import { domAnimation } from 'framer-motion';

export default domAnimation;
