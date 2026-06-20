import type { Block, BlockType, BlockTypeMap } from './blocks';
import { BLOCK_TYPES } from '../constants/theme-constants';

/**
 * Known block types — derived from the BLOCK_TYPES const tuple.
 * Useful for runtime validation.
 */
export const KNOWN_BLOCK_TYPES: ReadonlySet<string> = new Set<BlockType>(Object.values(BLOCK_TYPES) as BlockType[]);

/** Check if a value is a valid Block with a known type */
export function isKnownBlock(block: unknown): block is Block {
  return (
    typeof block === 'object' &&
    block !== null &&
    'type' in block &&
    typeof (block as { type: unknown }).type === 'string' &&
    KNOWN_BLOCK_TYPES.has((block as { type: string }).type)
  );
}

/** Narrowing guard for specific block types */
export function isBlockType<T extends BlockType>(
  block: Block,
  type: T
): block is BlockTypeMap[T] {
  return block.type === type;
}

/**
 * Safely iterate blocks, skipping unknown types with a warning.
 * The engine uses this instead of raw .map() so it never crashes.
 */
export function safeMapBlocks<R>(
  blocks: unknown[],
  mapper: (block: Block, index: number) => R,
  onUnknown?: (raw: unknown, index: number) => R | null
): R[] {
  const results: R[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const raw = blocks[i];
    if (isKnownBlock(raw)) {
      results.push(mapper(raw, i));
    } else {
      console.warn(`[ThemeEngine] Unknown block at index ${i}:`, raw);
      const fallback = onUnknown?.(raw, i);
      if (fallback !== null && fallback !== undefined) {
        results.push(fallback);
      }
    }
  }
  return results;
}

/**
 * Validate an ISO 8601 date string at runtime.
 * Use this to validate CountdownBlock.content.targetDate before rendering.
 */
export function isValidISODate(value: string): boolean {
  return !isNaN(Date.parse(value));
}

/**
 * Factory functions to generate new blocks with sensible defaults.
 * Used by the editor when the user clicks "Add Block".
 */
export const blockDefaults: Record<BlockType, () => Block> = {
  text: () => ({
    id: crypto.randomUUID(),
    type: 'text' as const,
    content: { text: 'New text' },
  }),
  image: () => ({
    id: crypto.randomUUID(),
    type: 'image' as const,
    content: { src: '', alt: 'Image' },
  }),
  video: () => ({
    id: crypto.randomUUID(),
    type: 'video' as const,
    content: { src: '', controls: true },
  }),
  button: () => ({
    id: crypto.randomUUID(),
    type: 'button' as const,
    content: { label: 'Button', action: { type: 'link' as const, url: '#' } },
  }),
  countdown: () => ({
    id: crypto.randomUUID(),
    type: 'countdown' as const,
    content: { targetDate: new Date(Date.now() + 86400000 * 30).toISOString() },
  }),
  form: () => ({
    id: crypto.randomUUID(),
    type: 'form' as const,
    content: { fields: [], action: '/api/submit' },
  }),
  divider: () => ({
    id: crypto.randomUUID(),
    type: 'divider' as const,
    content: { variant: 'line' as const },
  }),
  spacer: () => ({
    id: crypto.randomUUID(),
    type: 'spacer' as const,
    content: { height: 24 },
  }),
  container: () => ({
    id: crypto.randomUUID(),
    type: 'container' as const,
    content: { blocks: [] },
  }),
  'bank-account': () => ({
    id: crypto.randomUUID(),
    type: 'bank-account' as const,
    content: { bankName: 'BCA', accountName: 'Nama', accountNumber: '1234567890' },
  }),
  guestbook: () => ({
    id: crypto.randomUUID(),
    type: 'guestbook' as const,
    content: { displayMode: 'list' as const },
  }),
  map: () => ({
    id: crypto.randomUUID(),
    type: 'map' as const,
    content: {
      embedUrl: 'https://www.google.com/maps/embed?pb=...',
    },
    style: {}
  }),
  gallery: () => ({
    id: crypto.randomUUID(),
    type: 'gallery' as const,
    content: {
      images: [],
      layout: 'masonry',
    },
    style: {}
  }),
  timeline: () => ({
    id: crypto.randomUUID(),
    type: 'timeline' as const,
    content: {
      events: [],
      layout: 'vertical',
    },
    style: {}
  }),
};
