import type { Block } from "./blocks";
import type { StyleConfig, BackgroundConfig } from "./style";
import type { AnimationConfig } from "./animation";
import { 
  COVER_TRANSITIONS, 
  NAVIGATION_POSITIONS, 
  NAVIGATION_LAYOUTS, 
  ORNAMENT_POSITIONS 
} from "../constants/theme-constants";

export interface ThemeMeta {
  id: string;
  name: string;
  description?: string;
  version: string; // Semantic version for the theme itself (e.g. "Summer Wedding v2")
  author?: string;
  tags?: string[];
  thumbnail?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ─── Extracted Named Configs ─────────────────────────────

export interface MusicConfig {
  url: string;
  autoplay?: boolean; // Autoplay when invitation opens
  loop?: boolean;
}

export interface NavigationLink {
  id: string;
  label: string;
  icon?: string; // Optional lucide icon name
  targetSectionId: string;
}

export interface NavigationConfig {
  enabled?: boolean;
  position?: typeof NAVIGATION_POSITIONS[keyof typeof NAVIGATION_POSITIONS];
  layout?: typeof NAVIGATION_LAYOUTS[keyof typeof NAVIGATION_LAYOUTS];
  style?: StyleConfig;
  links?: NavigationLink[];
}

// ─── Global Style ────────────────────────────────────────

export interface ThemeGlobalStyle {
  fonts?: {
    heading?: string;
    body?: string;
    urls?: string[]; // Google Fonts URLs to inject
  };
  colors?: Record<string, string>; // Named color palette
  background?: BackgroundConfig;
  /** Global CSS variables injected at :root */
  cssVariables?: Record<string, string>;
  /** Background music configuration */
  music?: MusicConfig;
  /** Navigation bar configuration */
  navigation?: NavigationConfig;
  /** Cover section close transition */
  coverTransition?: typeof COVER_TRANSITIONS[number]["value"];
}

// ─── Section ─────────────────────────────────────────────

export interface OrnamentConfig {
  id: string;
  src: string;
  position: typeof ORNAMENT_POSITIONS[keyof typeof ORNAMENT_POSITIONS];
  style?: {
    width?: string;
    height?: string;
    opacity?: number;
    offsetX?: string; // translate X (e.g. "-20px" or "10%")
    offsetY?: string; // translate Y
    rotate?: string;  // rotation (e.g. "45deg")
    scale?: number;   // scaling factor (e.g. 1.2)
    filter?: string;  // css filters
    zIndex?: number;  // defaults to 1
  };
  animation?: AnimationConfig;
}

export interface Section {
  id: string;
  name?: string;
  visible?: boolean;
  /** Explicit ordering for database persistence. Renderer uses array order as fallback. */
  order?: number;
  style?: StyleConfig;
  className?: string;
  animation?: AnimationConfig;
  decorations?: OrnamentConfig[];
  /**
   * All visual properties (background, minHeight, etc.) should be set via `style`.
   * This avoids duplication and ambiguity about which value takes precedence.
   *
   * Example: use `style.background` instead of a separate `background` field.
   * Example: use `style.minHeight` instead of a separate `minHeight` field.
   */
  blocks: Block[];
}

// ─── Theme (Root) ────────────────────────────────────────

export interface Theme {
  /**
   * Schema version — bumped when the schema structure changes.
   * Used for migration logic when loading older theme JSON.
   */
  schemaVersion: number;
  meta: ThemeMeta;
  global: ThemeGlobalStyle;
  sections: Section[];
}

// ─── Customization (User Editor) ─────────────────────────

export interface ThemeCustomization {
  /** Map of blockId to the overridden block content */
  blocks: Record<string, any>;
  /** Optional global overrides (e.g., custom music) */
  global?: {
    music?: { url?: string };
  };
}
