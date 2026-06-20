# Theme Editor JSON Guide

This document explains how to author and edit Momenu themes through the JSON editor at `frontend/app/app/theme-creator/page.tsx`.

The current reference theme is `frontend/lib/themes/pawiwahan-agung.ts`. Use it as the best real example of the schema in practice.

## Mental Model

A theme is one JSON object with this shape:

```ts
Theme {
  schemaVersion: number;
  meta: ThemeMeta;
  global: ThemeGlobalStyle;
  sections: Section[];
}
```

The editor loads a `Theme`, lets the designer edit it visually or as raw JSON, then renders it through the theme preview. The theme engine treats the JSON as a layout tree:

1. `global` defines shared fonts, colors, music, navigation, and cover transition behavior.
2. `sections[0]` is the cover section shown before the invitation is opened.
3. `sections.slice(1)` are the scrollable invitation sections shown after opening.
4. Each section owns an ordered `blocks` array.
5. Blocks are discriminated by `type`; each block type has its own `content` shape.
6. `style` objects are converted into React inline styles, with optional `md` and `lg` responsive overrides.

## Source Files

The important files are:

- `frontend/app/app/theme-creator/page.tsx`: designer editor entrypoint.
- `frontend/app/app/theme-creator/_components/json-editor.tsx`: Monaco JSON editor.
- `frontend/lib/theme-editor/use-theme-editor.ts`: editor state, undo/redo, block and section mutation helpers.
- `frontend/lib/themes/pawiwahan-agung.ts`: current full sample theme.
- `frontend/lib/types/theme.ts`: root theme, global, section, and decoration types.
- `frontend/lib/types/blocks.ts`: block union and block content types.
- `frontend/lib/types/style.ts`: style and background schema.
- `frontend/lib/types/animation.ts`: animation schema.
- `frontend/lib/constants/theme-constants.ts`: allowed enum values.
- `frontend/components/theme-engine/render-helpers.ts`: style and animation parsing.
- `frontend/components/theme-engine/theme-renderer.tsx`: public/user-facing renderer.
- `frontend/app/app/theme-creator/_components/phone-preview.tsx`: designer preview renderer.

## Editor Workflow

Use the theme creator as the designer/admin tool.

1. Select a section in the left "Bagian" panel.
2. Select a block in the preview or in the "Lapisan" tab.
3. Edit common fields in the right property inspector.
4. Toggle "JSON" in the header for direct theme JSON editing.
5. Keep JSON syntactically valid. The editor applies parsed JSON immediately.
6. Use undo/redo for theme state changes.
7. Use mobile/tablet/desktop preview modes to inspect responsive behavior.

Current save behavior in the theme creator is a placeholder alert. Persistence is not wired in `page.tsx` yet.

## Raw JSON Editing Rules

The raw JSON editor only validates that the text is valid JSON. It does not validate the full theme schema at runtime. If a parsed object is missing required fields such as `sections`, `blocks`, `type`, or `content`, the preview can break.

Follow these rules when editing JSON:

- Keep every `id` unique and stable.
- Use simple id strings such as `sec-cover`, `txt-title`, and `gallery-main`.
- Avoid spaces, punctuation-heavy ids, and ids that would be awkward in CSS selectors.
- Keep `sections` in render order. The `order` property exists for persistence, but renderers use array order.
- Keep `sections[0]` as the cover. Do not put normal content before the cover.
- Every section needs `id` and `blocks`.
- Every block needs `id`, `type`, and the required `content` fields for that type.
- Prefer `style.background` and `style.minHeight`; do not add duplicate top-level `background` or `minHeight` fields to sections.
- Avoid setting both `content.width/height` and `style.width/height` on image blocks unless you have tested the preview.
- For client-editable content, set `editable` only on blocks you want the end user to personalize.

## Minimal Theme

This is the smallest useful theme shape:

```json
{
  "schemaVersion": 1,
  "meta": {
    "id": "simple-theme",
    "name": "Simple Theme",
    "version": "1.0.0"
  },
  "global": {
    "fonts": {
      "heading": "'Cinzel', serif",
      "body": "'Lora', serif",
      "urls": [
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Lora:wght@400;500&display=swap"
      ]
    },
    "colors": {
      "primary": "#1a100b",
      "accent": "#d4af37",
      "dark": "#f8f5f0",
      "cream": "#2d1b11"
    },
    "coverTransition": "slide-up"
  },
  "sections": [
    {
      "id": "sec-cover",
      "name": "Cover",
      "style": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center",
        "justifyContent": "center",
        "minHeight": "100%",
        "padding": "40px 24px",
        "background": {
          "type": "solid",
          "color": "#1a100b"
        }
      },
      "blocks": [
        {
          "id": "cover-title",
          "type": "text",
          "content": {
            "text": "Nama & Pasangan",
            "as": "h1"
          },
          "style": {
            "typography": {
              "fontSize": "48px",
              "color": "#d4af37",
              "textAlign": "center",
              "fontFamily": "'Cinzel', serif"
            }
          }
        },
        {
          "id": "open-button",
          "type": "button",
          "content": {
            "label": "Buka Undangan",
            "action": {
              "type": "custom",
              "handler": "open-invitation"
            }
          }
        }
      ]
    },
    {
      "id": "sec-content",
      "name": "Content",
      "style": {
        "minHeight": "100%",
        "padding": "48px 24px",
        "background": {
          "type": "solid",
          "color": "#2d1b11"
        }
      },
      "blocks": [
        {
          "id": "content-text",
          "type": "text",
          "content": {
            "text": "Isi undangan dimulai di sini.",
            "as": "p"
          }
        }
      ]
    }
  ]
}
```

## Root Fields

### `schemaVersion`

Number used for future migrations. Current themes use `1`.

### `meta`

```ts
{
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  tags?: string[];
  thumbnail?: string;
  createdAt?: string;
  updatedAt?: string;
}
```

Use `meta.id` as a stable theme identifier. `pawiwahan-agung.ts` currently uses `meta.id: "balinese-hindu-dark"` while the mock route maps the URL id `pawiwahan-agung` to that theme.

### `global`

Global settings apply around the whole invitation.

```ts
{
  fonts?: {
    heading?: string;
    body?: string;
    urls?: string[];
  };
  colors?: Record<string, string>;
  background?: BackgroundConfig;
  cssVariables?: Record<string, string>;
  music?: MusicConfig;
  navigation?: NavigationConfig;
  coverTransition?: CoverTransition;
}
```

Important implementation notes:

- `global.colors` becomes CSS variables named `--color-{key}`.
- The preview uses `--color-cream` as the invitation background fallback and `--color-dark` as default text color.
- `global.fonts.urls` are injected as stylesheet links.
- `global.background` is defined in the type, but the current preview/public renderers do not apply it as a full-page background.
- `global.cssVariables` is defined in the type, but the current renderers build variables from `global.colors` only.

## Global Colors

The schema accepts any color keys, but these keys are used by existing themes and renderer defaults:

```json
{
  "colors": {
    "primary": "#1a100b",
    "accent": "#d4af37",
    "dark": "#f8f5f0",
    "cream": "#2d1b11"
  }
}
```

You can reference these in custom CSS strings as `var(--color-accent)`.

## Global Music

```json
{
  "music": {
    "url": "https://example.com/audio.mp3",
    "autoplay": true,
    "loop": true
  }
}
```

Music is mounted only when `global.music` exists. Autoplay starts after the invitation is opened and may still be blocked by browser policy.

## Global Navigation

```json
{
  "navigation": {
    "enabled": true,
    "position": "bottom",
    "layout": "floating",
    "style": {
      "background": {
        "type": "solid",
        "color": "rgba(26, 16, 11, 0.9)"
      },
      "backdropFilter": "blur(12px)",
      "border": {
        "radius": "24px",
        "color": "rgba(212, 175, 55, 0.3)",
        "width": "1px",
        "style": "solid"
      }
    },
    "links": [
      {
        "id": "nav-couple",
        "label": "Pasangan",
        "icon": "Heart",
        "targetSectionId": "sec-couple"
      }
    ]
  }
}
```

Allowed `position` values:

- `top`
- `bottom`

Allowed `layout` values:

- `floating`
- `sticky`

Currently mapped navigation icons:

- `Home`
- `Calendar`
- `MapPin`
- `Mail`
- `Heart`
- `LayoutGrid`

Unknown icon names render no icon. Navigation links should target content sections that remain mounted after opening. The cover section is removed after opening, so links to `sec-cover` are not reliable in the current renderer.

## Cover Transition

`global.coverTransition` controls how the cover exits after clicking the open button.

Allowed values:

- `slide-up`
- `slide-down`
- `slide-left`
- `slide-right`
- `fade`
- `zoom-out`
- `zoom-in`
- `blur-out`

The open button should use:

```json
{
  "type": "button",
  "content": {
    "label": "Buka Undangan",
    "action": {
      "type": "custom",
      "handler": "open-invitation"
    }
  }
}
```

## Sections

Section shape:

```ts
{
  id: string;
  name?: string;
  visible?: boolean;
  order?: number;
  style?: StyleConfig;
  className?: string;
  animation?: AnimationConfig;
  decorations?: OrnamentConfig[];
  blocks: Block[];
}
```

Current implementation notes:

- Render order comes from the `sections` array.
- `sections[0]` is the cover.
- Block `visible: false` is honored.
- Section `visible: false` exists in the type but is not currently checked by the preview/public renderers.
- Section `animation` exists in the type but is not currently applied.
- `decorations` are rendered by the public `ThemeRenderer`, but not by the theme-creator `PhonePreview` renderer yet.

## Pawiwahan Agung Structure

The current `pawiwahanAgungTheme` uses this section order:

1. `sec-cover`: opening cover.
2. `sec-quote`: religious/opening quote.
3. `sec-couple`: couple profiles.
4. `sec-event`: event detail, timeline, map, countdown.
5. `sec-gallery`: image galleries.
6. `sec-guestbook`: bank account, guestbook, message content.
7. `sec-footer`: closing section.

It uses the following block types: `text`, `button`, `divider`, `container`, `image`, `timeline`, `map`, `countdown`, `gallery`, `bank-account`, `spacer`, and `guestbook`.

## Decorations

Decorations are section-level ornamental images.

```json
{
  "decorations": [
    {
      "id": "dec-top-left",
      "src": "https://example.com/ornament.svg",
      "position": "top-left",
      "style": {
        "width": "150px",
        "opacity": 0.8,
        "offsetX": "-20px",
        "offsetY": "-20px",
        "rotate": "0deg",
        "scale": 1,
        "filter": "brightness(0) invert(1)",
        "zIndex": 1
      },
      "animation": {
        "preset": "fade",
        "direction": "down",
        "timing": {
          "duration": 1.5
        }
      }
    }
  ]
}
```

Allowed positions:

- `top-left`
- `top-right`
- `bottom-left`
- `bottom-right`
- `top-center`
- `bottom-center`
- `center`

## Style Config

Most visual control lives in `style`.

```ts
{
  display?: "block" | "flex" | "grid" | "inline-block" | "inline-flex" | "none";
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  justifyContent?: string;
  alignItems?: string;
  gap?: number | string;
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  padding?: number | string | SpacingConfig;
  margin?: number | string | SpacingConfig;
  width?: number | string;
  height?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  minHeight?: number | string;
  maxHeight?: number | string;
  typography?: TypographyConfig;
  background?: BackgroundConfig;
  border?: BorderConfig;
  boxShadow?: string;
  opacity?: number;
  overflow?: "visible" | "hidden" | "scroll" | "auto";
  zIndex?: number;
  position?: "relative" | "absolute" | "fixed" | "sticky";
  top?: number | string;
  right?: number | string;
  bottom?: number | string;
  left?: number | string;
  transform?: string;
  transformOrigin?: string;
  transition?: string;
  filter?: string;
  backdropFilter?: string;
  custom?: Record<string, string | number>;
  md?: StyleConfig;
  lg?: StyleConfig;
}
```

Numbers are treated as simple pixel values in most CSS properties. Strings are used as-is, so use strings for values such as `100%`, `1rem`, `calc(...)`, `10px 20px`, or CSS variables.

### Spacing Object

```json
{
  "margin": {
    "top": "16px",
    "right": "0",
    "bottom": "24px",
    "left": "0"
  }
}
```

You can also use shorthand strings:

```json
{
  "padding": "40px 24px"
}
```

### Typography

```json
{
  "typography": {
    "fontFamily": "'Cinzel', serif",
    "fontSize": "48px",
    "fontWeight": "600",
    "fontStyle": "italic",
    "lineHeight": "1.2",
    "letterSpacing": "2px",
    "textAlign": "center",
    "textTransform": "uppercase",
    "color": "#d4af37",
    "textDecoration": "none",
    "textShadow": "0 2px 20px rgba(0,0,0,0.3)"
  }
}
```

Allowed `textAlign` values:

- `left`
- `center`
- `right`
- `justify`

Allowed `textTransform` values:

- `none`
- `uppercase`
- `lowercase`
- `capitalize`

### Border

```json
{
  "border": {
    "width": "1px",
    "style": "solid",
    "color": "#d4af37",
    "radius": "16px"
  }
}
```

Per-corner radius is also supported:

```json
{
  "border": {
    "radius": {
      "topLeft": "16px",
      "topRight": "16px",
      "bottomRight": "0",
      "bottomLeft": "0"
    }
  }
}
```

Allowed border styles:

- `solid`
- `dashed`
- `dotted`
- `none`

### Custom CSS Escape Hatch

`style.custom` is merged last and has highest priority in inline style parsing.

```json
{
  "custom": {
    "flexWrap": "wrap",
    "mixBlendMode": "screen"
  }
}
```

Use this only when the typed fields do not cover a needed CSS property.

## Responsive Styles

Use `style.md` for container widths `>= 768px` and `style.lg` for container widths `>= 1024px`.

```json
{
  "style": {
    "padding": "40px 24px",
    "typography": {
      "fontSize": "48px"
    },
    "md": {
      "padding": "80px 48px",
      "typography": {
        "fontSize": "72px"
      }
    },
    "lg": {
      "padding": "120px 64px",
      "typography": {
        "fontSize": "96px"
      }
    }
  }
}
```

Responsive CSS is generated as `#block-id` and `#section-id` rules inside container queries. This is why simple unique ids matter.

## Background Config

Backgrounds are discriminated by `type`.

### Solid

```json
{
  "background": {
    "type": "solid",
    "color": "#1a100b",
    "overlay": "rgba(0,0,0,0.2)"
  }
}
```

### Gradient

```json
{
  "background": {
    "type": "gradient",
    "gradient": "linear-gradient(180deg, #1a100b 0%, #2d1b11 100%)"
  }
}
```

### Image

```json
{
  "background": {
    "type": "image",
    "imageUrl": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1080&q=80",
    "size": "cover",
    "position": "center",
    "repeat": "no-repeat",
    "overlay": "rgba(0, 0, 0, 0.5)"
  }
}
```

### Video

```json
{
  "background": {
    "type": "video",
    "videoUrl": "https://example.com/background.mp4",
    "overlay": "rgba(0, 0, 0, 0.5)"
  }
}
```

### Slideshow

```json
{
  "background": {
    "type": "slideshow",
    "images": [
      {
        "id": "slide-1",
        "url": "https://example.com/slide-1.jpg"
      },
      {
        "id": "slide-2",
        "url": "https://example.com/slide-2.jpg"
      }
    ],
    "interval": 3,
    "speed": 1.5,
    "opacity": 1,
    "overlay": "rgba(0, 0, 0, 0.35)"
  }
}
```

Section backgrounds support `solid`, `gradient`, `image`, `video`, and `slideshow`. Block backgrounds currently work best with `solid`, `gradient`, and `image`. Video/slideshow backgrounds are handled specially at the section renderer level.

## Animation Config

```json
{
  "animation": {
    "preset": "fade",
    "direction": "up",
    "timing": {
      "duration": 0.8,
      "delay": 0.2,
      "ease": "easeOut"
    },
    "distance": 40
  }
}
```

Allowed presets:

- `fade`
- `slide`
- `scale`
- `rotate`
- `blur`
- `bounce`
- `flip`

Allowed directions:

- `up`
- `down`
- `left`
- `right`

Current implementation notes:

- Block animations use Motion `whileInView`.
- The viewport is configured as once-only.
- `trigger`, `repeat`, `repeatType`, and `staggerChildren` exist in the type but are not fully implemented by `parseAnimation`.
- `overrides` are merged last and can replace generated Motion props.

Example override:

```json
{
  "animation": {
    "preset": "fade",
    "overrides": {
      "initial": {
        "opacity": 0,
        "rotateY": 180
      },
      "whileInView": {
        "opacity": 1,
        "rotateY": 0
      }
    }
  }
}
```

## Common Block Fields

Every block extends this base shape:

```ts
{
  id: string;
  name?: string;
  visible?: boolean;
  order?: number;
  style?: StyleConfig;
  className?: string;
  animation?: AnimationConfig;
  editable?: boolean | EditableConfig;
  meta?: Record<string, unknown>;
}
```

`visible: false` hides a block.

`className` accepts Tailwind classes and is intended for design-time use. Prefer `style` for JSON portability.

## Editable Blocks

`editable` controls what the client/end-user personalization editor exposes.

```json
{
  "editable": {
    "label": "Nama Pengantin Pria",
    "placeholder": "Masukkan nama",
    "maxLength": 40,
    "canReplace": true
  }
}
```

You can also use:

```json
{
  "editable": true
}
```

Editable support is broad but content-specific. The user editor currently supports text, button labels, image/video source, countdown date, map URL, bank account fields, gallery images, and timeline events.

## Text Block

```json
{
  "id": "title-main",
  "type": "text",
  "editable": {
    "label": "Nama Pasangan",
    "maxLength": 40
  },
  "content": {
    "text": "Bagus & Ayu",
    "as": "h1"
  },
  "style": {
    "typography": {
      "fontSize": "64px",
      "fontFamily": "'Cinzel', serif",
      "color": "#d4af37",
      "textAlign": "center"
    }
  }
}
```

Allowed `content.as` values:

- `h1`
- `h2`
- `h3`
- `h4`
- `h5`
- `h6`
- `p`
- `span`
- `blockquote`

For HTML text:

```json
{
  "content": {
    "text": "Line one<br/>Line two",
    "html": true,
    "as": "p"
  }
}
```

The public renderer sanitizes HTML. The theme-creator preview currently renders HTML directly, so only put trusted HTML in theme JSON.

## Image Block

```json
{
  "id": "couple-photo",
  "type": "image",
  "editable": {
    "label": "Foto Pasangan",
    "canReplace": true
  },
  "content": {
    "src": "https://example.com/photo.jpg",
    "alt": "Foto pasangan",
    "objectFit": "cover",
    "objectPosition": "center",
    "width": 180,
    "height": 180,
    "overlay": "rgba(0,0,0,0.2)"
  },
  "style": {
    "border": {
      "radius": "50%"
    }
  }
}
```

Allowed `objectFit` values:

- `cover`
- `contain`
- `fill`
- `none`

Use `content.width/height` for intrinsic image bounds, or use `style.width/height` for layout bounds. Avoid using both unless you verify the result.

## Video Block

```json
{
  "id": "intro-video",
  "type": "video",
  "content": {
    "src": "https://example.com/video.mp4",
    "poster": "https://example.com/poster.jpg",
    "autoplay": false,
    "loop": false,
    "muted": true,
    "controls": true,
    "embedType": "native"
  }
}
```

`embedType` exists in the type, but the current renderer handles native video only.

## Button Block

```json
{
  "id": "btn-open",
  "type": "button",
  "content": {
    "label": "Buka Undangan",
    "icon": "Heart",
    "iconPosition": "left",
    "variant": "primary",
    "size": "md",
    "action": {
      "type": "custom",
      "handler": "open-invitation"
    }
  },
  "style": {
    "padding": "14px 36px",
    "background": {
      "type": "solid",
      "color": "#d4af37"
    },
    "border": {
      "radius": "999px"
    }
  }
}
```

Allowed action shapes:

```json
{
  "type": "link",
  "url": "https://example.com",
  "target": "_blank"
}
```

```json
{
  "type": "scroll",
  "targetId": "sec-event",
  "behavior": "smooth"
}
```

```json
{
  "type": "modal",
  "modalId": "rsvp"
}
```

```json
{
  "type": "submit",
  "formId": "rsvp-form"
}
```

```json
{
  "type": "custom",
  "handler": "open-invitation"
}
```

Current route handlers implement `custom`, `scroll`, and `modal` behavior. `link` and `submit` are defined by the schema but are not implemented in the current theme creator or user editor route action handlers.

Known custom handlers:

- `open-invitation`
- `open-maps`
- `save-calendar`
- `open-guestbook-form`

## Countdown Block

```json
{
  "id": "event-countdown",
  "type": "countdown",
  "content": {
    "targetDate": "2026-10-28T10:00:00+08:00",
    "layout": "horizontal",
    "format": "days-hours-minutes-seconds",
    "labels": {
      "days": "Hari",
      "hours": "Jam",
      "minutes": "Menit",
      "seconds": "Detik"
    },
    "expiredText": "Acara Sedang Berlangsung"
  }
}
```

Allowed layouts:

- `horizontal`
- `vertical`
- `grid`
- `boxed`
- `circle`
- `minimal`

Use a valid ISO 8601 date string for `targetDate`.

## Form Block

```json
{
  "id": "rsvp-form",
  "type": "form",
  "content": {
    "action": "/api/rsvp",
    "method": "POST",
    "submitLabel": "Kirim RSVP",
    "successMessage": "Terima kasih.",
    "errorMessage": "Gagal mengirim.",
    "fields": [
      {
        "id": "name",
        "type": "text",
        "label": "Nama",
        "placeholder": "Nama lengkap",
        "required": true,
        "validation": {
          "minLength": 2,
          "message": "Nama terlalu pendek"
        }
      },
      {
        "id": "attendance",
        "type": "select",
        "label": "Kehadiran",
        "required": true,
        "options": [
          {
            "label": "Hadir",
            "value": "hadir"
          },
          {
            "label": "Tidak Hadir",
            "value": "tidak"
          }
        ]
      }
    ]
  }
}
```

Allowed field types:

- `text`
- `email`
- `tel`
- `textarea`
- `select`
- `radio`
- `checkbox`
- `number`
- `date`

Current renderer prevents default submit and forwards an action object. Real form submission is not wired yet.

## Bank Account Block

```json
{
  "id": "gift-bank",
  "type": "bank-account",
  "content": {
    "bankName": "BCA",
    "accountName": "Bagus & Ayu",
    "accountNumber": "1234567890",
    "qrCodeUrl": "https://example.com/qris.png",
    "copyLabel": "Salin Nomor Rekening"
  }
}
```

The public renderer copies `accountNumber` to the clipboard.

## Guestbook Block

```json
{
  "id": "guestbook-main",
  "type": "guestbook",
  "content": {
    "displayMode": "list",
    "limit": 5,
    "submitAction": "/api/guestbook",
    "formLabel": "Kirim Ucapan"
  }
}
```

Allowed display modes:

- `list`
- `masonry`
- `marquee`

Current renderer uses dummy messages and an inline form mockup. `displayMode` and `submitAction` are schema fields, but behavior is not fully connected yet.

## Divider Block

```json
{
  "id": "divider-main",
  "type": "divider",
  "content": {
    "variant": "line",
    "thickness": 1,
    "color": "#d4af37"
  }
}
```

Allowed variants:

- `line`
- `dotted`
- `dashed`
- `ornament`

Ornament divider:

```json
{
  "id": "divider-ornament",
  "type": "divider",
  "content": {
    "variant": "ornament",
    "ornamentSrc": "https://example.com/ornament.svg"
  }
}
```

## Spacer Block

```json
{
  "id": "space-after-title",
  "type": "spacer",
  "content": {
    "height": "40px"
  }
}
```

`height` can be a number or any CSS length string.

## Container Block

Containers recursively hold other blocks.

```json
{
  "id": "couple-container",
  "type": "container",
  "content": {
    "layout": "flex",
    "blocks": [
      {
        "id": "couple-name",
        "type": "text",
        "content": {
          "text": "Bagus",
          "as": "h3"
        }
      }
    ]
  },
  "style": {
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "gap": "16px"
  }
}
```

Allowed layouts:

- `flex`
- `grid`
- `absolute`
- `masonry`
- `carousel`

Current renderer has special wrappers for `masonry` and `carousel`. Other layouts render children directly; use `style.display`, `style.gridTemplateColumns`, `position`, and related style fields to create flex, grid, or absolute layouts.

## Gallery Block

```json
{
  "id": "gallery-main",
  "type": "gallery",
  "content": {
    "layout": "masonry",
    "images": [
      {
        "id": "gallery-1",
        "url": "https://example.com/photo-1.jpg",
        "alt": "Foto 1"
      },
      {
        "id": "gallery-2",
        "url": "https://example.com/photo-2.jpg",
        "alt": "Foto 2"
      }
    ]
  }
}
```

Allowed layouts:

- `masonry`
- `carousel`
- `grid`

## Map Block

```json
{
  "id": "event-map",
  "type": "map",
  "content": {
    "embedUrl": "https://www.google.com/maps/embed?pb=...",
    "height": "300"
  }
}
```

Use a Google Maps embed URL. The property inspector can extract `src` from pasted iframe HTML.

## Timeline Block

```json
{
  "id": "event-timeline",
  "type": "timeline",
  "content": {
    "layout": "vertical",
    "events": [
      {
        "id": "event-1",
        "title": "Pawiwahan",
        "date": "Rabu, 28 Oktober 2026",
        "time": "10:00 WITA",
        "location": "Griya Agung<br/>Denpasar, Bali"
      }
    ]
  }
}
```

Allowed layouts:

- `vertical`
- `cards`

Current renderer displays the same vertical visual structure for timeline events. `cards` exists in the schema, but a distinct cards renderer is not implemented yet.

## JSON Recipes

### Change Cover Background

Find `sections[0].style.background` and replace it:

```json
{
  "type": "image",
  "imageUrl": "https://example.com/new-cover.jpg",
  "size": "cover",
  "position": "center",
  "overlay": "rgba(0,0,0,0.45)"
}
```

### Add a New Text Block

Append to a section's `blocks` array:

```json
{
  "id": "txt-thank-you",
  "type": "text",
  "editable": {
    "label": "Ucapan Terima Kasih"
  },
  "content": {
    "text": "Terima kasih atas doa restu Anda.",
    "as": "p"
  },
  "style": {
    "typography": {
      "fontSize": "14px",
      "lineHeight": "24px",
      "textAlign": "center",
      "color": "rgba(248,245,240,0.75)"
    },
    "maxWidth": "320px",
    "margin": {
      "bottom": "24px"
    }
  }
}
```

### Make a Text Block Client Editable

```json
{
  "editable": {
    "label": "Nama Tamu",
    "placeholder": "Bapak/Ibu Tamu",
    "maxLength": 80
  }
}
```

### Add Responsive Typography

```json
{
  "style": {
    "typography": {
      "fontSize": "48px"
    },
    "md": {
      "typography": {
        "fontSize": "72px"
      }
    },
    "lg": {
      "typography": {
        "fontSize": "96px"
      }
    }
  }
}
```

### Add Navigation Link

```json
{
  "id": "nav-event",
  "label": "Acara",
  "icon": "MapPin",
  "targetSectionId": "sec-event"
}
```

The `targetSectionId` must match an existing mounted content section id.

### Add a Gallery Image

```json
{
  "id": "gallery-3",
  "url": "https://example.com/photo-3.jpg",
  "alt": "Foto 3"
}
```

Append it to `galleryBlock.content.images`.

### Add a Timeline Event

```json
{
  "id": "event-2",
  "title": "Resepsi",
  "date": "Rabu, 28 Oktober 2026",
  "time": "18:00 WITA",
  "location": "Ballroom<br/>Denpasar, Bali"
}
```

Append it to `timelineBlock.content.events`.

## Designer vs Client Editing

There are two editing layers:

1. Theme designer editor: edits the full `Theme` JSON in `/app/theme-creator`.
2. Client/user editor: edits `ThemeCustomization` in `/app/use/[themeId]`.

Client customizations are stored separately:

```ts
{
  blocks: Record<string, any>;
  global?: {
    music?: {
      url?: string;
    };
  };
}
```

The user editor merges custom content into matching block ids. This is why block ids must remain stable after a theme has clients using it.

## Validation Checklist

Before saving or shipping a theme JSON:

- `schemaVersion` is present.
- `meta.id`, `meta.name`, and `meta.version` are present.
- There is at least one section.
- `sections[0]` is the cover and contains a button with `custom/open-invitation`.
- All ids are unique across sections, blocks, nested blocks, decorations, gallery images, and timeline events.
- Navigation links point to content sections that exist after opening.
- Every block has a valid `type` from `theme-constants.ts`.
- Every block has the required `content` shape for its type.
- Countdown dates parse as valid ISO 8601 dates.
- Raw HTML is trusted and minimal.
- Images and media URLs are reachable.
- Mobile, tablet, and desktop preview modes have been inspected.
- `md` and `lg` responsive overrides target elements with stable ids.
- Editable blocks have clear labels for the client editor.
- Do not rely on fields listed as "not fully implemented" in this document unless you add renderer support.

## Current Implementation Caveats

These are important for accurate JSON authoring today:

- Raw JSON is parsed but not schema-validated.
- `section.decorations` render in the public theme renderer, but not in the theme-creator phone preview.
- `section.visible` is typed but not currently honored.
- `section.animation` is typed but not currently applied.
- `global.background` and `global.cssVariables` are typed but not currently consumed by renderers.
- `order` fields are typed for persistence, but array order controls rendering.
- Button `link` and `submit` actions are typed but not currently handled by the active page action handlers.
- Text HTML is sanitized in the public renderer, but not in the theme-creator preview.
- `video.embedType` is typed, but native video rendering is the current implementation.
- Container `grid` and `absolute` are schema values, but layout behavior mostly comes from `style`.
- Timeline `cards` is a schema value, but the renderer currently uses the vertical visual structure.
- Guestbook behavior is still mocked with dummy messages.
- Form submission is not connected to a real API.

## Extending the Schema

To add a new block type:

1. Add the type string to `BLOCK_TYPES` in `frontend/lib/constants/theme-constants.ts`.
2. Create a new interface in `frontend/lib/types/blocks.ts`.
3. Add it to `BlockTypeMap`.
4. Add a default factory in `blockDefaults`.
5. Add it to `BlockPalette` if designers should create it visually.
6. Add content controls in `PropertyInspector`.
7. Add renderer support in both `PhonePreview` and `ThemeRenderer`, or refactor the creator to reuse the shared renderer.
8. Add client editing support in `UserContentEditor` if end users should personalize it.

Keep the JSON schema, renderer, editor controls, and default factory in sync. That is the main discipline that keeps the theme engine reliable.
