"use client";

import type { Block, BackgroundConfig, EditableConfig } from "@/lib/types";
import { ANIMATION_PRESETS, ANIMATION_DIRECTIONS, COVER_TRANSITION_TYPES } from "@/lib/constants/theme-constants";

// ─── Helpers ─────────────────────────────────────────────
export function isEditable(block: Block): boolean {
  return block.editable === true || (typeof block.editable === "object" && block.editable !== null);
}

export function getEditableLabel(block: Block): string {
  if (typeof block.editable === "object" && block.editable !== null) {
    return block.editable.label || block.name || "Editable";
  }
  return block.name || "Editable";
}

export function getEditableConfig(block: Block): EditableConfig | null {
  if (block.editable === true) return {};
  if (typeof block.editable === "object") return block.editable;
  return null;
}

export function parseBgStyles(bg?: BackgroundConfig): React.CSSProperties {
  if (!bg) return {};
  switch (bg.type) {
    case "solid": return { backgroundColor: bg.color };
    case "gradient": return { background: bg.gradient };
    case "image": return {
      backgroundImage: `url(${bg.imageUrl})`,
      backgroundSize: bg.size || "cover",
      backgroundPosition: bg.position || "center",
      backgroundRepeat: bg.repeat || "no-repeat",
    };
    default: return {};
  }
}

export function parseStyles(style?: Block["style"]): React.CSSProperties {
  if (!style) return {};
  const css: React.CSSProperties = {
    display: style.display, flexDirection: style.flexDirection,
    alignItems: style.alignItems, justifyContent: style.justifyContent,
    gap: style.gap, opacity: style.opacity, position: style.position,
    overflow: style.overflow, zIndex: style.zIndex, transform: style.transform,
    transformOrigin: style.transformOrigin, transition: style.transition,
    filter: style.filter, backdropFilter: style.backdropFilter,
    boxShadow: style.boxShadow, ...style.custom,
  };
  if (style.padding !== undefined) {
    if (typeof style.padding === "object") { css.paddingTop = style.padding.top; css.paddingRight = style.padding.right; css.paddingBottom = style.padding.bottom; css.paddingLeft = style.padding.left; }
    else css.padding = style.padding;
  }
  if (style.margin !== undefined) {
    if (typeof style.margin === "object") { css.marginTop = style.margin.top; css.marginRight = style.margin.right; css.marginBottom = style.margin.bottom; css.marginLeft = style.margin.left; }
    else css.margin = style.margin;
  }
  if (style.typography) {
    const t = style.typography;
    css.fontFamily = t.fontFamily; css.fontSize = t.fontSize; css.fontWeight = t.fontWeight;
    css.fontStyle = t.fontStyle;
    css.color = t.color; css.textAlign = t.textAlign; css.lineHeight = t.lineHeight;
    css.letterSpacing = t.letterSpacing; css.textTransform = t.textTransform as React.CSSProperties["textTransform"];
    css.textDecoration = t.textDecoration;
    if (t.textShadow) css.textShadow = t.textShadow;
  }
  if (style.background) Object.assign(css, parseBgStyles(style.background));
  if (style.border) {
    if (style.border.width !== undefined) css.borderWidth = style.border.width;
    if (style.border.style) css.borderStyle = style.border.style;
    if (style.border.color) css.borderColor = style.border.color;
    if (style.border.radius !== undefined) {
      if (typeof style.border.radius === "object") {
        css.borderTopLeftRadius = style.border.radius.topLeft; css.borderTopRightRadius = style.border.radius.topRight;
        css.borderBottomRightRadius = style.border.radius.bottomRight; css.borderBottomLeftRadius = style.border.radius.bottomLeft;
      } else css.borderRadius = style.border.radius;
    }
  }
  if (style.width !== undefined) css.width = style.width; if (style.height !== undefined) css.height = style.height;
  if (style.minWidth !== undefined) css.minWidth = style.minWidth; if (style.maxWidth !== undefined) css.maxWidth = style.maxWidth;
  if (style.minHeight !== undefined) css.minHeight = style.minHeight; if (style.maxHeight !== undefined) css.maxHeight = style.maxHeight;
  if (style.top !== undefined) css.top = style.top; if (style.right !== undefined) css.right = style.right;
  if (style.bottom !== undefined) css.bottom = style.bottom; if (style.left !== undefined) css.left = style.left;
  return css;
}

export function parseAnimation(animation?: Block["animation"], disableAnimations?: boolean) {
  if (!animation || disableAnimations) return {};
  let initial: any = { opacity: 1 }; let animate: any = { opacity: 1 };
  const dist = animation.distance || 40;
  switch (animation.preset) {
    case ANIMATION_PRESETS.FADE:
      initial = { opacity: 0 }; animate = { opacity: 1 };
      if (animation.direction === ANIMATION_DIRECTIONS.UP) initial.y = dist;
      if (animation.direction === ANIMATION_DIRECTIONS.DOWN) initial.y = -dist;
      if (animation.direction === ANIMATION_DIRECTIONS.LEFT) initial.x = dist;
      if (animation.direction === ANIMATION_DIRECTIONS.RIGHT) initial.x = -dist;
      if (animation.direction) { animate.x = 0; animate.y = 0; }
      break;
    case ANIMATION_PRESETS.SCALE: initial = { opacity: 0, scale: 0.8 }; animate = { opacity: 1, scale: 1 }; break;
    case ANIMATION_PRESETS.BOUNCE: initial = { opacity: 0, y: 50 }; animate = { opacity: 1, y: 0 }; break;
    case ANIMATION_PRESETS.BLUR: initial = { opacity: 0, filter: "blur(10px)" }; animate = { opacity: 1, filter: "blur(0px)" }; break;
    case ANIMATION_PRESETS.ROTATE: initial = { opacity: 0, rotate: animation.degrees || 15 }; animate = { opacity: 1, rotate: 0 }; break;
    case ANIMATION_PRESETS.FLIP: initial = { opacity: 0, rotateY: 90 }; animate = { opacity: 1, rotateY: 0 }; break;
  }
  return {
    initial,
    whileInView: animate,
    viewport: { once: true, margin: "-50px" },
    transition: { duration: animation.timing?.duration || 0.6, delay: animation.timing?.delay || 0, ease: animation.preset === "bounce" ? [0.175, 0.885, 0.32, 1.275] : (animation.timing?.ease || "easeOut") },
    ...animation.overrides,
  };
}

export function getCoverAnimConfig(coverTransition?: string) {
  switch (coverTransition) {
    case COVER_TRANSITION_TYPES.SLIDE_DOWN:
      return { initial: { y: 0 }, animate: { y: 0 }, exit: { y: "100%" }, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } as any };
    case COVER_TRANSITION_TYPES.SLIDE_LEFT:
      return { initial: { x: 0 }, animate: { x: 0 }, exit: { x: "-100%" }, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } as any };
    case COVER_TRANSITION_TYPES.SLIDE_RIGHT:
      return { initial: { x: 0 }, animate: { x: 0 }, exit: { x: "100%" }, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } as any };
    case COVER_TRANSITION_TYPES.FADE:
      return { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.6, ease: "easeInOut" } as any };
    case COVER_TRANSITION_TYPES.ZOOM_OUT:
      return { initial: { scale: 1, opacity: 1 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 1.1, opacity: 0 }, transition: { duration: 0.8, ease: "easeInOut" } as any };
    case COVER_TRANSITION_TYPES.ZOOM_IN:
      return { initial: { scale: 1, opacity: 1 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.9, opacity: 0 }, transition: { duration: 0.8, ease: "easeInOut" } as any };
    case COVER_TRANSITION_TYPES.BLUR_OUT:
      return { initial: { opacity: 1, filter: "blur(0px)" }, animate: { opacity: 1, filter: "blur(0px)" }, exit: { opacity: 0, filter: "blur(20px)" }, transition: { duration: 0.8, ease: "easeInOut" } as any };
    case COVER_TRANSITION_TYPES.SLIDE_UP:
    default:
      return { initial: { y: 0 }, animate: { y: 0 }, exit: { y: "-100%" }, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } as any };
  }
}
