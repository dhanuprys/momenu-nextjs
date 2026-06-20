export const ANIMATION_PRESETS = {
  FADE: "fade",
  SLIDE: "slide",
  SCALE: "scale",
  ROTATE: "rotate",
  BLUR: "blur",
  BOUNCE: "bounce",
  FLIP: "flip",
} as const;

export const COVER_TRANSITION_TYPES = {
  SLIDE_UP: "slide-up",
  SLIDE_DOWN: "slide-down",
  SLIDE_LEFT: "slide-left",
  SLIDE_RIGHT: "slide-right",
  FADE: "fade",
  ZOOM_OUT: "zoom-out",
  ZOOM_IN: "zoom-in",
  BLUR_OUT: "blur-out",
} as const;

export const COVER_TRANSITIONS = [
  { value: COVER_TRANSITION_TYPES.SLIDE_UP, label: "Geser Ke Atas (Slide Up)" },
  { value: COVER_TRANSITION_TYPES.SLIDE_DOWN, label: "Geser Ke Bawah (Slide Down)" },
  { value: COVER_TRANSITION_TYPES.SLIDE_LEFT, label: "Geser Ke Kiri (Slide Left)" },
  { value: COVER_TRANSITION_TYPES.SLIDE_RIGHT, label: "Geser Ke Kanan (Slide Right)" },
  { value: COVER_TRANSITION_TYPES.FADE, label: "Memudar (Fade)" },
  { value: COVER_TRANSITION_TYPES.ZOOM_OUT, label: "Mengecil & Menghilang (Zoom Out)" },
  { value: COVER_TRANSITION_TYPES.ZOOM_IN, label: "Membesar & Menghilang (Zoom In)" },
  { value: COVER_TRANSITION_TYPES.BLUR_OUT, label: "Mengabur (Blur Out)" },
] as const;

export const BLOCK_TYPES = {
  CONTAINER: "container",
  TEXT: "text",
  IMAGE: "image",
  BUTTON: "button",
  SPACER: "spacer",
  DIVIDER: "divider",
  VIDEO: "video",
  COUNTDOWN: "countdown",
  GUESTBOOK: "guestbook",
  MAP: "map",
  GALLERY: "gallery",
  TIMELINE: "timeline",
  FORM: "form",
  BANK_ACCOUNT: "bank-account",
} as const;

export const ANIMATION_DIRECTIONS = {
  UP: "up",
  DOWN: "down",
  LEFT: "left",
  RIGHT: "right",
} as const;

export const NAVIGATION_POSITIONS = {
  TOP: "top",
  BOTTOM: "bottom",
} as const;

export const NAVIGATION_LAYOUTS = {
  FLOATING: "floating",
  STICKY: "sticky",
} as const;

export const ORNAMENT_POSITIONS = {
  TOP_LEFT: "top-left",
  TOP_RIGHT: "top-right",
  BOTTOM_LEFT: "bottom-left",
  BOTTOM_RIGHT: "bottom-right",
  TOP_CENTER: "top-center",
  BOTTOM_CENTER: "bottom-center",
  CENTER: "center",
} as const;

export const CONTAINER_LAYOUTS = {
  FLEX: "flex",
  GRID: "grid",
  ABSOLUTE: "absolute",
  MASONRY: "masonry",
  CAROUSEL: "carousel",
} as const;

export const GALLERY_LAYOUTS = {
  MASONRY: "masonry",
  CAROUSEL: "carousel",
  GRID: "grid",
} as const;

export const BUTTON_ACTION_TYPES = {
  LINK: "link",
  SCROLL: "scroll",
  MODAL: "modal",
  SUBMIT: "submit",
  CUSTOM: "custom",
} as const;

export const DIVIDER_VARIANTS = {
  LINE: "line",
  DOTTED: "dotted",
  DASHED: "dashed",
  ORNAMENT: "ornament",
} as const;

export const COUNTDOWN_LAYOUTS = {
  HORIZONTAL: "horizontal",
  VERTICAL: "vertical",
  GRID: "grid",
  BOXED: "boxed",
  CIRCLE: "circle",
  MINIMAL: "minimal",
} as const;

export const GUESTBOOK_DISPLAY_MODES = {
  LIST: "list",
  MASONRY: "masonry",
  MARQUEE: "marquee",
} as const;

export const TIMELINE_LAYOUTS = {
  VERTICAL: "vertical",
  CARDS: "cards",
} as const;

export const BACKGROUND_TYPES = {
  SOLID: "solid",
  GRADIENT: "gradient",
  IMAGE: "image",
  SLIDESHOW: "slideshow",
  VIDEO: "video",
} as const;

export const ATTENDANCE_STATUS = {
  HADIR: "hadir",
  TIDAK: "tidak",
} as const;

export const DISPLAY_TYPES = {
  BLOCK: "block",
  FLEX: "flex",
  GRID: "grid",
  INLINE_BLOCK: "inline-block",
  INLINE_FLEX: "inline-flex",
  NONE: "none",
} as const;

export const FLEX_DIRECTIONS = {
  ROW: "row",
  COLUMN: "column",
  ROW_REVERSE: "row-reverse",
  COLUMN_REVERSE: "column-reverse",
} as const;
