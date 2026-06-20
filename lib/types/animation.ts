import { ANIMATION_PRESETS, ANIMATION_DIRECTIONS } from '../constants/theme-constants';

/** Preset animation types — extend this union as we add more */
export type AnimationPreset = typeof ANIMATION_PRESETS[keyof typeof ANIMATION_PRESETS];

export type AnimationDirection = typeof ANIMATION_DIRECTIONS[keyof typeof ANIMATION_DIRECTIONS];

export type AnimationTrigger =
  | 'onMount'       // plays when section enters DOM
  | 'onScroll'      // plays when scrolled into viewport (IntersectionObserver)
  | 'onHover'
  | 'onTap'
  | 'onFocus';

export interface AnimationTiming {
  duration?: number;     // seconds (default 0.5)
  delay?: number;        // seconds
  ease?: string | number[];  // named ease or cubic-bezier array
  repeat?: number;       // 0 = once, Infinity = loop
  repeatType?: 'loop' | 'reverse' | 'mirror';
}

export interface AnimationConfig {
  preset: AnimationPreset;
  direction?: AnimationDirection;    // relevant for slide, flip
  trigger?: AnimationTrigger;        // default: 'onScroll'
  timing?: AnimationTiming;
  /** Distance in px for slide animations (default: 40) */
  distance?: number;
  /** Degrees for rotate animations (default: 90) */
  degrees?: number;
  /** Stagger children by this many seconds (container only) */
  staggerChildren?: number;

  /**
   * Escape hatch: raw motion props merged over the generated ones.
   * For advanced users who need full framer-motion control.
   * Example: { initial: { rotateY: 180 }, animate: { rotateY: 0 } }
   */
  overrides?: Record<string, unknown>;
}
