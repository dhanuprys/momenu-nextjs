import { BACKGROUND_TYPES, DISPLAY_TYPES, FLEX_DIRECTIONS } from "../constants/theme-constants";

/**
 * Spacing value used throughout the schema.
 * - When `number` → treated as pixels (e.g. `16` = `16px`).
 * - When `string` → used as-is (e.g. `'1rem'`, `'50%'`, `'10px 20px'`).
 *
 * The editor should always write numbers for simple pixel values
 * and only use strings for complex CSS expressions.
 */
export type SpacingValue = number | string;

export interface SpacingConfig {
  top?: SpacingValue;
  right?: SpacingValue;
  bottom?: SpacingValue;
  left?: SpacingValue;
}

export interface TypographyConfig {
  fontFamily?: string;
  fontSize?: SpacingValue;
  fontWeight?: number | string;
  fontStyle?: string;
  lineHeight?: SpacingValue;
  letterSpacing?: SpacingValue;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  color?: string;
  textDecoration?: string;
  textShadow?: string;
}

/**
 * Background configuration — discriminated union.
 * Each variant only exposes its own relevant fields,
 * preventing invalid combinations like `{ type: 'solid', imageUrl: '...' }`.
 */
export type BackgroundConfig =
  | BackgroundSolid
  | BackgroundGradient
  | BackgroundImage
  | BackgroundVideo
  | BackgroundSlideshow;

export interface BackgroundSolid {
  type: typeof BACKGROUND_TYPES.SOLID;
  color: string;
  overlay?: string;
}

export interface BackgroundGradient {
  type: typeof BACKGROUND_TYPES.GRADIENT;
  gradient: string; // e.g. 'linear-gradient(135deg, #667eea, #764ba2)'
  overlay?: string;
}

export interface BackgroundImage {
  type: typeof BACKGROUND_TYPES.IMAGE;
  imageUrl: string;
  size?: string;      // e.g. 'cover'
  position?: string;  // e.g. 'center'
  repeat?: string;
  overlay?: string;
}

export interface BackgroundVideo {
  type: typeof BACKGROUND_TYPES.VIDEO;
  videoUrl: string;
  overlay?: string;
}

export interface BackgroundSlideshow {
  type: typeof BACKGROUND_TYPES.SLIDESHOW;
  images: { id: string; url: string }[];
  interval?: number; // seconds (used as slide duration)
  speed?: number; // seconds (used for transition animation speed)
  opacity?: number; // 0.0 to 1.0
  overlay?: string;
}

export interface BorderConfig {
  width?: SpacingValue;
  style?: 'solid' | 'dashed' | 'dotted' | 'none';
  color?: string;
  radius?: SpacingValue | {
    topLeft?: SpacingValue;
    topRight?: SpacingValue;
    bottomRight?: SpacingValue;
    bottomLeft?: SpacingValue;
  };
}

export interface StyleConfig {
  // Layout
  display?: typeof DISPLAY_TYPES[keyof typeof DISPLAY_TYPES];
  flexDirection?: typeof FLEX_DIRECTIONS[keyof typeof FLEX_DIRECTIONS];
  justifyContent?: string;
  alignItems?: string;
  gap?: SpacingValue;
  gridTemplateColumns?: string;
  gridTemplateRows?: string;

  // Spacing
  padding?: SpacingValue | SpacingConfig;
  margin?: SpacingValue | SpacingConfig;

  // Sizing
  width?: SpacingValue;
  height?: SpacingValue;
  minWidth?: SpacingValue;
  maxWidth?: SpacingValue;
  minHeight?: SpacingValue;
  maxHeight?: SpacingValue;

  // Typography (flattened for convenience)
  typography?: TypographyConfig;

  // Visual
  background?: BackgroundConfig;
  border?: BorderConfig;
  boxShadow?: string;
  opacity?: number;
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  zIndex?: number;

  // Position
  position?: 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: SpacingValue;
  right?: SpacingValue;
  bottom?: SpacingValue;
  left?: SpacingValue;

  // Transform
  transform?: string;
  transformOrigin?: string;

  // Transition (for non-motion CSS transitions)
  transition?: string;

  // Filter / Effects
  filter?: string;
  backdropFilter?: string;

  /** Raw CSS escape hatch — merged last, highest priority */
  custom?: Record<string, string | number>;

  // Responsive Overrides
  md?: StyleConfig; // applies >= 768px (Tablet)
  lg?: StyleConfig; // applies >= 1024px (Desktop)
}
