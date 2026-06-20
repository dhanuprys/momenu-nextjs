"use client";

import DOMPurify from "dompurify";

/**
 * Sanitize HTML string to prevent XSS attacks.
 * Uses DOMPurify under the hood. Safe for dangerouslySetInnerHTML usage.
 * 
 * @param dirty - Raw HTML string that may contain malicious content
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(dirty: string): string {
  if (typeof window === "undefined") {
    // SSR fallback — strip all tags
    return dirty.replace(/<[^>]*>/g, "");
  }
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "br", "span", "a", "u", "small", "sub", "sup", "p", "div"],
    ALLOWED_ATTR: ["href", "target", "rel", "class", "style"],
  });
}

/**
 * Robust clipboard copy with fallback for older browsers / non-HTTPS contexts.
 * Returns true if copy succeeded, false otherwise.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback for insecure context / older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  } catch {
    return false;
  }
}
