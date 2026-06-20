import type { Block, Theme } from "@/lib/types";
import { parseStyles } from "./render-helpers";

function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase();
}

const isUnitlessNumber = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true,
};

function objectToCss(obj: React.CSSProperties): string {
  let css = "";
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined && value !== null && value !== "") {
      const kebabKey = camelToKebab(key);
      const val =
        typeof value === "number" && !(isUnitlessNumber as any)[key]
          ? `${value}px`
          : value;
      css += `${kebabKey}: ${val} !important; `;
    }
  }
  return css;
}

function collectBlockCss(
  blocks: Block[],
  result: { mdCss: string; lgCss: string },
) {
  blocks.forEach((block) => {
    if (block.style?.md) {
      const parsedMd = parseStyles(block.style.md);
      result.mdCss += `\n  #${block.id} { ${objectToCss(parsedMd)} }`;
    }
    if (block.style?.lg) {
      const parsedLg = parseStyles(block.style.lg);
      result.lgCss += `\n  #${block.id} { ${objectToCss(parsedLg)} }`;
    }
    // Recurse into container children
    if (block.type === "container" && block.content?.blocks) {
      collectBlockCss(block.content.blocks, result);
    }
  });
}

export function generateResponsiveCss(theme: Theme): string {
  const result = { mdCss: "", lgCss: "" };

  theme.sections.forEach((section) => {
    if (section.style?.md) {
      const parsedMd = parseStyles(section.style.md);
      result.mdCss += `\n  #${section.id} { ${objectToCss(parsedMd)} }`;
    }
    if (section.style?.lg) {
      const parsedLg = parseStyles(section.style.lg);
      result.lgCss += `\n  #${section.id} { ${objectToCss(parsedLg)} }`;
    }

    collectBlockCss(section.blocks, result);
  });

  let finalCss = "";
  if (result.mdCss)
    finalCss += `\n@container (min-width: 768px) {${result.mdCss}\n}\n`;
  if (result.lgCss)
    finalCss += `\n@container (min-width: 1024px) {${result.lgCss}\n}\n`;

  return finalCss;
}
