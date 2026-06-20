"use client";

import { useCallback, useMemo, useReducer } from "react";
import type { Theme, Block, Section, BlockType } from "@/lib/types";
import { blockDefaults } from "@/lib/types";
import { BLOCK_TYPES } from "@/lib/constants/theme-constants";

// ─── History ─────────────────────────────────────────────
const MAX_HISTORY = 30;

interface EditorState {
  theme: Theme;
  selectedSectionId: string | null;
  selectedBlockId: string | null;
  past: Theme[];
  future: Theme[];
}

type EditorAction =
  | { type: "SET_THEME"; theme: Theme; pushHistory?: boolean }
  | { type: "SELECT_SECTION"; id: string | null }
  | { type: "SELECT_BLOCK"; id: string | null }
  | { type: "UNDO" }
  | { type: "REDO" };

function reducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "SET_THEME": {
      const push = action.pushHistory !== false;
      return {
        ...state,
        theme: action.theme,
        past: push
          ? [...state.past.slice(-(MAX_HISTORY - 1)), state.theme]
          : state.past,
        future: push ? [] : state.future,
      };
    }
    case "SELECT_SECTION":
      return { ...state, selectedSectionId: action.id, selectedBlockId: null };
    case "SELECT_BLOCK":
      return { ...state, selectedBlockId: action.id };
    case "UNDO": {
      if (state.past.length === 0) return state;
      const prev = state.past[state.past.length - 1];
      return {
        ...state,
        theme: prev,
        past: state.past.slice(0, -1),
        future: [state.theme, ...state.future].slice(0, MAX_HISTORY),
      };
    }
    case "REDO": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        ...state,
        theme: next,
        past: [...state.past, state.theme].slice(-MAX_HISTORY),
        future: state.future.slice(1),
      };
    }
    default:
      return state;
  }
}

// ─── Deep Block Helpers ──────────────────────────────────
function updateBlockInList(blocks: Block[], id: string, updater: (b: Block) => Block): Block[] {
  return blocks.map((b) => {
    if (b.id === id) return updater(b);
    if (b.type === BLOCK_TYPES.CONTAINER) {
      return {
        ...b,
        content: {
          ...b.content,
          blocks: updateBlockInList(b.content.blocks, id, updater),
        },
      };
    }
    return b;
  });
}

function removeBlockFromList(blocks: Block[], id: string): Block[] {
  return blocks
    .filter((b) => b.id !== id)
    .map((b) => {
      if (b.type === BLOCK_TYPES.CONTAINER) {
        return {
          ...b,
          content: {
            ...b.content,
            blocks: removeBlockFromList(b.content.blocks, id),
          },
        };
      }
      return b;
    });
}

function findBlockInSections(sections: Section[], id: string): Block | null {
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
      const found = findBlockInList(b.content.blocks, id);
      if (found) return found;
    }
  }
  return null;
}

function findSectionForBlock(sections: Section[], blockId: string): string | null {
  for (const s of sections) {
    if (findBlockInList(s.blocks, blockId)) return s.id;
  }
  return null;
}

// ─── Hook ────────────────────────────────────────────────
export function useThemeEditor(initialTheme: Theme) {
  const [state, dispatch] = useReducer(reducer, {
    theme: initialTheme,
    selectedSectionId: initialTheme.sections[0]?.id ?? null,
    selectedBlockId: null,
    past: [],
    future: [],
  });

  const { theme, selectedSectionId, selectedBlockId, past, future } = state;

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  const selectedSection = useMemo(
    () => theme.sections.find((s) => s.id === selectedSectionId) ?? null,
    [theme.sections, selectedSectionId]
  );

  const selectedBlock = useMemo(
    () => (selectedBlockId ? findBlockInSections(theme.sections, selectedBlockId) : null),
    [theme.sections, selectedBlockId]
  );

  // ── Actions ────────────────────────────────────────────
  const setTheme = useCallback(
    (t: Theme, pushHistory = true) => dispatch({ type: "SET_THEME", theme: t, pushHistory }),
    []
  );

  const selectSection = useCallback(
    (id: string | null) => dispatch({ type: "SELECT_SECTION", id }),
    []
  );

  const selectBlock = useCallback(
    (id: string | null) => dispatch({ type: "SELECT_BLOCK", id }),
    []
  );

  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);
  const redo = useCallback(() => dispatch({ type: "REDO" }), []);

  // ── Theme Mutations ────────────────────────────────────
  const updateBlock = useCallback(
    (blockId: string, updater: (b: Block) => Block) => {
      const next: Theme = {
        ...theme,
        sections: theme.sections.map((s) => ({
          ...s,
          blocks: updateBlockInList(s.blocks, blockId, updater),
        })),
      };
      setTheme(next);
    },
    [theme, setTheme]
  );

  const addBlock = useCallback(
    (sectionId: string, blockType: BlockType, index?: number) => {
      const newBlock = blockDefaults[blockType]();
      const next: Theme = {
        ...theme,
        sections: theme.sections.map((s) => {
          if (s.id !== sectionId) return s;
          const blocks = [...s.blocks];
          if (index !== undefined) blocks.splice(index, 0, newBlock);
          else blocks.push(newBlock);
          return { ...s, blocks };
        }),
      };
      setTheme(next);
      dispatch({ type: "SELECT_BLOCK", id: newBlock.id });
    },
    [theme, setTheme]
  );

  const removeBlock = useCallback(
    (blockId: string) => {
      const next: Theme = {
        ...theme,
        sections: theme.sections.map((s) => ({
          ...s,
          blocks: removeBlockFromList(s.blocks, blockId),
        })),
      };
      setTheme(next);
      if (selectedBlockId === blockId) dispatch({ type: "SELECT_BLOCK", id: null });
    },
    [theme, setTheme, selectedBlockId]
  );

  const moveBlock = useCallback(
    (sectionId: string, fromIndex: number, toIndex: number) => {
      const next: Theme = {
        ...theme,
        sections: theme.sections.map((s) => {
          if (s.id !== sectionId) return s;
          const blocks = [...s.blocks];
          const [moved] = blocks.splice(fromIndex, 1);
          blocks.splice(toIndex, 0, moved);
          return { ...s, blocks };
        }),
      };
      setTheme(next);
    },
    [theme, setTheme]
  );

  const addSection = useCallback(
    (section: Section) => {
      const next: Theme = {
        ...theme,
        sections: [...theme.sections, section],
      };
      setTheme(next);
      dispatch({ type: "SELECT_SECTION", id: section.id });
    },
    [theme, setTheme]
  );

  const removeSection = useCallback(
    (sectionId: string) => {
      const next: Theme = {
        ...theme,
        sections: theme.sections.filter((s) => s.id !== sectionId),
      };
      setTheme(next);
      if (selectedSectionId === sectionId) {
        dispatch({ type: "SELECT_SECTION", id: next.sections[0]?.id ?? null });
      }
    },
    [theme, setTheme, selectedSectionId]
  );

  const updateSection = useCallback(
    (sectionId: string, updater: (s: Section) => Section) => {
      const next: Theme = {
        ...theme,
        sections: theme.sections.map((s) =>
          s.id === sectionId ? updater(s) : s
        ),
      };
      setTheme(next);
    },
    [theme, setTheme]
  );

  const moveSection = useCallback(
    (fromIndex: number, toIndex: number) => {
      const sections = [...theme.sections];
      const [moved] = sections.splice(fromIndex, 1);
      sections.splice(toIndex, 0, moved);
      setTheme({ ...theme, sections });
    },
    [theme, setTheme]
  );

  const updateGlobal = useCallback(
    (updater: (g: Theme["global"]) => Theme["global"]) => {
      setTheme({ ...theme, global: updater(theme.global) });
    },
    [theme, setTheme]
  );

  return {
    theme,
    selectedSectionId,
    selectedBlockId,
    selectedSection,
    selectedBlock,
    canUndo,
    canRedo,
    // Actions
    setTheme,
    selectSection,
    selectBlock,
    undo,
    redo,
    // Mutations
    updateBlock,
    addBlock,
    removeBlock,
    moveBlock,
    addSection,
    removeSection,
    updateSection,
    moveSection,
    updateGlobal,
    // Helpers
    findSectionForBlock: (blockId: string) => findSectionForBlock(theme.sections, blockId),
  };
}

export type ThemeEditorAPI = ReturnType<typeof useThemeEditor>;
