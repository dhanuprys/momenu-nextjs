import type { StyleConfig } from './style';
import type { AnimationConfig } from './animation';
import { 
  BLOCK_TYPES,
  BUTTON_ACTION_TYPES,
  CONTAINER_LAYOUTS,
  GALLERY_LAYOUTS,
  DIVIDER_VARIANTS,
  COUNTDOWN_LAYOUTS,
  GUESTBOOK_DISPLAY_MODES,
  TIMELINE_LAYOUTS
} from '../constants/theme-constants';

// ─── Base ────────────────────────────────────────────────
export interface BaseBlock {
  id: string;
  name?: string;                 // Internal label for creator UI
  visible?: boolean;             // Toggle visibility (default: true)
  /** Explicit ordering for database persistence. Renderer uses array order as fallback. */
  order?: number;
  style?: StyleConfig;
  className?: string;            // Tailwind classes (design-time only)
  animation?: AnimationConfig;
  /**
   * Marks this block as editable by the end-user (client).
   * When false or omitted, the block is frozen (decorative / designer-locked).
   * When true or an EditableConfig object, the client editor will show
   * a popup allowing the user to modify the block's content.
   */
  editable?: boolean | EditableConfig;
  /**
   * Metadata bag for future extensions (analytics tags, A/B test flags, etc.)
   * The engine ignores unknown keys here — they pass through safely.
   */
  meta?: Record<string, unknown>;
}

/**
 * Fine-grained control over what the end-user can edit.
 * The theme designer uses this to constrain which properties
 * are exposed in the client editor popup.
 */
export interface EditableConfig {
  /** Human-friendly label shown in the editor popup (e.g. "Bride & Groom Name") */
  label?: string;
  /** Placeholder / helper text shown in the editor */
  placeholder?: string;
  /**
   * For images: whether the user can replace the image source.
   * If false, the image is decorative (overlay, ornament) and locked.
   * Default: true when editable is set on an ImageBlock.
   */
  canReplace?: boolean;
  /**
   * Maximum character length for text fields.
   */
  maxLength?: number;
}

// ─── Content Blocks ──────────────────────────────────────

/** Rich text block — headings, paragraphs, spans */
export interface TextBlock extends BaseBlock {
  type: 'text';
  content: {
    text: string;
    html?: boolean;              // If true, render as dangerouslySetInnerHTML
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'blockquote';
  };
}

/**
 * Image or graphic block.
 *
 * **Size precedence**: `content.width/height` sets the intrinsic image element size (px).
 * `style.width/height` sets the outer container size and takes precedence when present.
 */
export interface ImageBlock extends BaseBlock {
  type: 'image';
  content: {
    src: string;                 // URL or asset path
    alt: string;
    objectFit?: 'cover' | 'contain' | 'fill' | 'none';
    objectPosition?: string;
    /** Intrinsic image width in px. Overridden by style.width if present. */
    width?: number;
    /** Intrinsic image height in px. Overridden by style.height if present. */
    height?: number;
    /** Decorative overlay (color with alpha) */
    overlay?: string;
    /** Link when image is clicked */
    href?: string;
  };
}

/** Video embed (local or external) */
export interface VideoBlock extends BaseBlock {
  type: 'video';
  content: {
    src: string;
    poster?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
    controls?: boolean;
    /** For YouTube/Vimeo embeds */
    embedType?: 'native' | 'youtube' | 'vimeo';
  };
}

export type ButtonAction =
  | { type: typeof BUTTON_ACTION_TYPES.LINK; url: string; target?: '_blank' | '_self' }
  | { type: typeof BUTTON_ACTION_TYPES.SCROLL; targetId: string; behavior?: 'smooth' | 'instant' }
  | { type: typeof BUTTON_ACTION_TYPES.MODAL; modalId: string }
  | { type: typeof BUTTON_ACTION_TYPES.SUBMIT; formId: string }
  | { type: typeof BUTTON_ACTION_TYPES.CUSTOM; handler: string };  // Named handler looked up at runtime

/** Interactive button */
export interface ButtonBlock extends BaseBlock {
  type: 'button';
  content: {
    label: string;
    icon?: string;               // Lucide icon name
    iconPosition?: 'left' | 'right';
    action: ButtonAction;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
    size?: 'sm' | 'md' | 'lg';
  };
}

/**
 * Countdown timer.
 * `targetDate` must be a valid ISO 8601 datetime string.
 * Use `isValidISODate()` from guards.ts to validate at runtime.
 */
export interface CountdownBlock extends BaseBlock {
  type: 'countdown';
  content: {
    /** ISO 8601 datetime (e.g. '2026-10-28T10:00:00+08:00') */
    targetDate: string;
    layout?: typeof COUNTDOWN_LAYOUTS[keyof typeof COUNTDOWN_LAYOUTS];
    format?: 'days-hours-minutes-seconds' | 'hours-minutes-seconds' | 'custom';
    labels?: { days?: string; hours?: string; minutes?: string; seconds?: string };
    expiredText?: string;
  };
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'number' | 'date';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];   // For select, radio, checkbox
  validation?: {
    pattern?: string;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    message?: string;
  };
}

/** Simple form for RSVP or contact */
export interface FormBlock extends BaseBlock {
  type: 'form';
  content: {
    fields: FormField[];
    submitLabel?: string;
    action: string;              // API endpoint
    method?: 'POST' | 'PUT';
    successMessage?: string;
    errorMessage?: string;
  };
}

/** Digital gift / Angpao block */
export interface BankAccountBlock extends BaseBlock {
  type: 'bank-account';
  content: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    qrCodeUrl?: string;          // Optional QRIS
    copyLabel?: string;          // e.g. "Salin Nomor Rekening"
  };
}

/** Live wishes / guestbook block */
export interface GuestbookBlock extends BaseBlock {
  type: 'guestbook';
  content: {
    displayMode: typeof GUESTBOOK_DISPLAY_MODES[keyof typeof GUESTBOOK_DISPLAY_MODES];
    limit?: number;              // Max messages to show
    submitAction?: string;       // API endpoint or handler
    formLabel?: string;          // e.g. "Kirim Ucapan"
  };
}

/** Divider / decorative line */
export interface DividerBlock extends BaseBlock {
  type: 'divider';
  content: {
    variant?: typeof DIVIDER_VARIANTS[keyof typeof DIVIDER_VARIANTS];
    thickness?: number;
    color?: string;
    ornamentSrc?: string;        // Custom SVG/image for ornament variant
  };
}

/** Empty space for layout breathing room */
export interface SpacerBlock extends BaseBlock {
  type: 'spacer';
  content: {
    height: number | string;     // px or CSS value
  };
}

/** Structural container — recursively holds other blocks */
export interface ContainerBlock extends BaseBlock {
  type: 'container';
  content: {
    blocks: Block[];             // ← Recursive!
    layout?: typeof CONTAINER_LAYOUTS[keyof typeof CONTAINER_LAYOUTS];
  };
}

export interface GalleryImage {
  id: string;
  url: string;
  alt?: string;
}

/** Simple, strong schema for image galleries */
export interface GalleryBlock extends BaseBlock {
  type: 'gallery';
  content: {
    images: GalleryImage[];
    layout?: typeof GALLERY_LAYOUTS[keyof typeof GALLERY_LAYOUTS];
  };
}

/** Embed a Google Map */
export interface MapBlock extends BaseBlock {
  type: 'map';
  content: {
    embedUrl: string;
    height?: string;
  };
}

// ─── Block Registry (extend here) ───────────────────────

/**
 * All known block type strings are now in theme-constants.ts
 */

/**
 * BlockTypeMap: Maps each block type string to its interface.
 * To add a new block type:
 *   1. Create the interface extending BaseBlock
 *   2. Add the type string to BLOCK_TYPES
 *   3. Add an entry here: `yourType: YourBlock`
 */
export interface BlockTypeMap {
  text: TextBlock;
  image: ImageBlock;
  video: VideoBlock;
  button: ButtonBlock;
  countdown: CountdownBlock;
  form: FormBlock;
  divider: DividerBlock;
  spacer: SpacerBlock;
  container: ContainerBlock;
  'bank-account': BankAccountBlock;
  guestbook: GuestbookBlock;
  map: MapBlock;
  gallery: GalleryBlock;
  timeline: TimelineBlock;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  locationHtml?: boolean;
}

export interface TimelineBlock extends BaseBlock {
  type: "timeline";
  content: {
    events: TimelineEvent[];
    layout?: typeof TIMELINE_LAYOUTS[keyof typeof TIMELINE_LAYOUTS];
  };
}

/** Union of all block type strings — derived from BLOCK_TYPES const */
export type BlockType = typeof BLOCK_TYPES[keyof typeof BLOCK_TYPES];

/** Union of all block types — derived from the registry */
export type Block = BlockTypeMap[BlockType];
