"use client";

import { useState, useMemo, useCallback } from "react";
import type { Theme, ThemeCustomization, Block } from "@/lib/types";
import { BLOCK_TYPES } from "@/lib/constants/theme-constants";

export function useUserEditor(baseTheme: Theme, initialCustomizations?: ThemeCustomization) {
  const [customizations, setCustomizations] = useState<ThemeCustomization>(
    initialCustomizations || { blocks: {} }
  );

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  // ─── Computed Merged Theme ───────────────────────────────
  
  const mergedTheme = useMemo(() => {
    // We deep clone Sections & Blocks to avoid mutating the baseTheme
    const nextTheme: Theme = { ...baseTheme };

    // Merge Global
    if (customizations.global) {
      nextTheme.global = { ...baseTheme.global };
      if (customizations.global.music) {
        nextTheme.global.music = { ...baseTheme.global.music, ...customizations.global.music } as any;
      }
    }

    // Merge Blocks
    nextTheme.sections = baseTheme.sections.map((section) => {
      return {
        ...section,
        blocks: mergeBlocks(section.blocks, customizations.blocks),
      };
    });

    return nextTheme;
  }, [baseTheme, customizations]);

  // ─── Actions ──────────────────────────────────────────────

  const selectBlock = useCallback((id: string | null) => {
    setSelectedBlockId(id);
  }, []);

  const updateBlockCustomization = useCallback((blockId: string, contentOverrides: any) => {
    setCustomizations((prev) => ({
      ...prev,
      blocks: {
        ...prev.blocks,
        [blockId]: {
          ...(prev.blocks[blockId] || {}),
          ...contentOverrides,
        },
      },
    }));
  }, []);

  const updateGlobalCustomization = useCallback((globalOverrides: any) => {
    setCustomizations((prev) => ({
      ...prev,
      global: {
        ...(prev.global || {}),
        ...globalOverrides,
      },
    }));
  }, []);

  const selectedBlock = useMemo(() => {
    if (!selectedBlockId) return null;
    return findBlockInSections(mergedTheme.sections, selectedBlockId);
  }, [mergedTheme, selectedBlockId]);

  return {
    baseTheme,
    mergedTheme,
    customizations,
    selectedBlockId,
    selectedBlock,
    selectBlock,
    updateBlockCustomization,
    updateGlobalCustomization,
  };
}

// ─── Helpers ─────────────────────────────────────────────

function mergeBlocks(blocks: Block[], overridesMap: Record<string, any>): Block[] {
  let hasChanges = false;
  const newBlocks = blocks.map((b) => {
    let nextBlock = b;
    let blockChanged = false;

    // Apply override if exists
    const override = overridesMap[b.id];
    if (override) {
      nextBlock = { ...nextBlock, content: { ...nextBlock.content, ...override } };
      blockChanged = true;
    }

    // Recurse into containers
    if (nextBlock.type === BLOCK_TYPES.CONTAINER) {
      const mergedChildren = mergeBlocks(nextBlock.content.blocks || [], overridesMap);
      if (mergedChildren !== nextBlock.content.blocks) {
        nextBlock = {
          ...nextBlock,
          content: { ...nextBlock.content, blocks: mergedChildren },
        };
        blockChanged = true;
      }
    }

    if (blockChanged) {
      hasChanges = true;
    }
    return nextBlock;
  });

  return hasChanges ? newBlocks : blocks;
}

function findBlockInSections(sections: Theme["sections"], id: string): Block | null {
  for (const s of sections) {
    const found = findBlockInList(s.blocks, id);
    if (found) return found;
  }
  return null;
}

function findBlockInList(blocks: Block[], id: string): Block | null {
  for (const b of blocks) {
    if (b.id === id) return b;
    if (b.type === BLOCK_TYPES.CONTAINER) {
      const found = findBlockInList(b.content.blocks || [], id);
      if (found) return found;
    }
  }
  return null;
}
