"use client";

import { useEffect, useState } from "react";
import { Undo2, Redo2, Code, LayoutTemplate, Settings, Image as ImageIcon, MousePointerClick, RefreshCw, Save } from "lucide-react";
import { useThemeEditor } from "@/lib/theme-editor/use-theme-editor";
import { sectionTemplates } from "@/lib/theme-editor/section-templates";
import { cn } from "@/lib/utils";

import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import PhonePreview, { PreviewCtx } from "./_components/phone-preview";
import BlockPalette from "./_components/block-palette";
import SectionList from "./_components/section-list";
import LayerList from "./_components/layer-list";
import PropertyInspector from "./_components/property-inspector";
import { JsonEditor } from "./_components/json-editor";
import BannerGenerator from "./_components/banner-generator";
import { Theme, BlockType } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Monitor, Smartphone, Tablet } from "lucide-react";

import { pawiwahanAgungTheme } from "@/lib/themes/pawiwahan-agung";

// ─── Initial Theme Data ─────────────────────────────
const initialTheme: Theme = pawiwahanAgungTheme;

export default function EditorPage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const editor = useThemeEditor(initialTheme);
  
  // View states
  const [isOpened, setIsOpened] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  const [showPlaceholders, setShowPlaceholders] = useState(true);
  const [showEditableHints, setShowEditableHints] = useState(true);
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [previewMode, setPreviewMode] = useState<"mobile" | "tablet" | "desktop">("mobile");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );
  const [activeDragData, setActiveDragData] = useState<any>(null);

  if (!isMounted) return null;

  const handleDragStart = (e: any) => {
    setActiveDragData(e.active.data.current);
  };

  const handleDragEnd = (e: any) => {
    setActiveDragData(null);
    const { over, active } = e;
    if (over && active.data.current?.isPaletteItem) {
      const type = active.data.current.type as BlockType;
      // Extract section ID if dropped on a section or inside a block. 
      // Droppable id in SectionRenderer is section.id
      let sectionId = over.id as string;
      if (sectionId.startsWith('sec-')) {
        editor.addBlock(sectionId, type);
      }
    }
  };

  const handleAction = (action: any) => {
    if (action.type === "custom") {
      if (action.handler === "open-invitation") {
        setIsOpened(true);
      } else if (action.handler === "open-maps") {
        alert("Membuka Google Maps...");
      } else if (action.handler === "save-calendar") {
        alert("Mengunduh file kalender (.ics)...");
      } else if (action.handler === "open-guestbook-form") {
        alert("Membuka form untuk mengisi buku tamu...");
      }
    } else if (action.type === "scroll" && action.targetId) {
      const el = document.getElementById(action.targetId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (action.type === "modal" && action.modalId) {
      alert(`Buka modal: ${action.modalId}`);
    }
  };

  const previewCtxValue = {
    showPlaceholders,
    showEditableHints,
    selectedBlockId: editor.selectedBlockId,
    onBlockClick: (id: string) => editor.selectBlock(id),
  };

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex flex-col h-screen bg-neutral-100 font-sans overflow-hidden">
        {/* ─── HEADER ─── */}
      <header className="h-14 flex items-center justify-between px-4 bg-white border-b border-neutral-200 shrink-0 overflow-x-auto no-scrollbar gap-4">
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-inner">
              <span className="text-white font-serif font-bold text-lg leading-none">M</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-neutral-900 leading-tight">MOMENU BUILD</h1>
              <div className="text-[10px] text-neutral-500 font-medium">momenu.id</div>
            </div>
          </div>
          
          <div className="h-6 w-px bg-neutral-200 mx-2" />
          
          <div className="flex gap-1">
            <button
              onClick={editor.undo}
              disabled={!editor.canUndo}
              className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 disabled:opacity-30 rounded transition-colors"
              title="Undo (Cmd+Z)"
            >
              <Undo2 size={16} />
            </button>
            <button
              onClick={editor.redo}
              disabled={!editor.canRedo}
              className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 disabled:opacity-30 rounded transition-colors"
              title="Redo (Cmd+Shift+Z)"
            >
              <Redo2 size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center shrink-0 hidden lg:flex">
          <Tabs value={previewMode} onValueChange={(v) => setPreviewMode(v as any)}>
            <TabsList className="h-8">
              <TabsTrigger value="mobile" className="text-xs px-3 py-1"><Smartphone size={14} className="mr-1.5" /> Mobile</TabsTrigger>
              <TabsTrigger value="tablet" className="text-xs px-3 py-1"><Tablet size={14} className="mr-1.5" /> Tablet</TabsTrigger>
              <TabsTrigger value="desktop" className="text-xs px-3 py-1"><Monitor size={14} className="mr-1.5" /> Desktop</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          
          {/* View Options Group */}
          <div className="flex items-center bg-neutral-100 p-1 rounded-lg border border-neutral-200">
            <button
              onClick={() => setShowPlaceholders(!showPlaceholders)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-semibold transition-colors",
                showPlaceholders ? "bg-white shadow-sm text-neutral-900" : "text-neutral-500 hover:text-neutral-700"
              )}
              title="Tampilkan Gambar"
            >
              <ImageIcon size={14} />
              <span className="hidden xl:inline">Gambar</span>
            </button>
            <button
              onClick={() => setShowEditableHints(!showEditableHints)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-semibold transition-colors",
                showEditableHints ? "bg-white shadow-sm text-blue-600" : "text-neutral-500 hover:text-neutral-700"
              )}
              title="Bantuan Edit (Garis Biru)"
            >
              <MousePointerClick size={14} />
              <span className="hidden xl:inline">Edit Mode</span>
            </button>
            {isOpened && (
              <button
                onClick={() => setIsOpened(false)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[10px] font-bold text-red-600 hover:bg-red-50 transition-colors ml-1"
                title="Reset Animasi/Preview"
              >
                <RefreshCw size={14} />
                <span className="hidden xl:inline">Reset</span>
              </button>
            )}
          </div>

          <div className="w-px h-6 bg-neutral-200 mx-1" />

          {/* Tools Group */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => editor.selectSection(null)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border",
                editor.selectedSectionId === null && editor.selectedBlockId === null 
                  ? "bg-blue-50 text-blue-700 border-blue-200" 
                  : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
              )}
              title="Pengaturan Tema Global"
            >
              <Settings size={14} /> 
              <span className="hidden lg:inline">Global</span>
            </button>

            <button
              onClick={() => setShowRawJson(!showRawJson)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border",
                showRawJson 
                  ? "bg-neutral-800 text-white border-neutral-800" 
                  : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
              )}
              title="Lihat Kode JSON"
            >
              <Code size={14} /> 
              <span className="hidden lg:inline">JSON</span>
            </button>

            <button
              onClick={() => setShowBannerModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors"
              title="Generate Banner 3D"
            >
              <LayoutTemplate size={14} /> 
              <span className="hidden lg:inline">Banner</span>
            </button>
          </div>

          <div className="w-px h-6 bg-neutral-200 mx-1" />

          {/* Primary Action */}
          <button 
            onClick={() => alert("Tema berhasil disimpan!")}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-neutral-900 hover:bg-black text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
          >
            <Save size={14} />
            Simpan
          </button>
        </div>
      </header>

      {/* ─── MAIN WORKSPACE ─── */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PANEL */}
        <div className="w-72 flex flex-col bg-white border-r border-neutral-200 overflow-hidden shadow-sm z-10">
          <div className="flex-1 overflow-y-auto p-4 border-b border-neutral-200 no-scrollbar">
            <BlockPalette 
              onAddBlock={(type) => {
                if (editor.selectedSectionId) {
                  editor.addBlock(editor.selectedSectionId, type);
                } else {
                  alert("Pilih bagian (section) terlebih dahulu.");
                }
              }} 
            />
          </div>
          <div className="flex-1 overflow-y-hidden flex flex-col pt-2">
            <Tabs defaultValue="sections" className="flex flex-col h-full">
              <div className="px-4">
                <TabsList className="w-full">
                  <TabsTrigger value="sections" className="flex-1 text-xs">Bagian</TabsTrigger>
                  <TabsTrigger value="layers" className="flex-1 text-xs">Lapisan</TabsTrigger>
                </TabsList>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar p-4 relative">
                <TabsContent value="sections" className="mt-0 h-full focus-visible:outline-none">
                  <SectionList 
                    sections={editor.theme.sections}
                    selectedId={editor.selectedSectionId}
                    onSelect={editor.selectSection}
                    onAdd={editor.addSection}
                    onRemove={editor.removeSection}
                    onMove={editor.moveSection}
                  />
                </TabsContent>
                <TabsContent value="layers" className="mt-0 h-full focus-visible:outline-none">
                  <LayerList 
                    section={editor.theme.sections.find(s => s.id === editor.selectedSectionId)}
                    selectedBlockId={editor.selectedBlockId}
                    onSelectBlock={editor.selectBlock}
                    onRemoveBlock={editor.removeBlock}
                    onMoveBlock={(from, to) => {
                      if (editor.selectedSectionId) {
                        editor.moveBlock(editor.selectedSectionId, from, to);
                      }
                    }}
                  />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>

        {/* CENTER PANEL (Preview / Raw JSON) */}
        <div className="flex-1 flex flex-col items-center bg-neutral-100 overflow-hidden relative">

          {/* Preview Area */}
          {showRawJson ? (
            <div className="w-full h-full flex">
              <JsonEditor
                className="flex-1"
                value={editor.theme}
                onChange={(parsed) => editor.setTheme(parsed)}
              />
            </div>
          ) : (
            <div className="flex-1 w-full flex flex-col items-center p-8 overflow-y-auto no-scrollbar relative">
              <div className={cn(
                "shrink-0 transition-all duration-300 origin-top",
                previewMode === "mobile" ? "w-[399px] h-[836px]" : 
                previewMode === "tablet" ? "w-[792px] h-[1048px]" : 
                "w-full max-w-[1224px] aspect-video"
              )}>
                <PreviewCtx.Provider value={previewCtxValue}>
                  <PhonePreview theme={editor.theme} isOpened={isOpened} onAction={handleAction} deviceMode={previewMode} />
                </PreviewCtx.Provider>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="w-80 flex flex-col bg-white border-l border-neutral-200 overflow-hidden shadow-sm z-10">
          <PropertyInspector editor={editor} />
          </div>

          <DragOverlay dropAnimation={null}>
            {activeDragData?.isPaletteItem ? (
              <div className="flex flex-col items-center gap-1.5 p-2.5 rounded-lg border border-blue-500 bg-white shadow-xl opacity-90 text-blue-600 w-20">
                <span className="text-[9px] font-bold leading-none">{activeDragData.label}</span>
              </div>
            ) : null}
          </DragOverlay>
        </div>
      </div>
      
      {/* ─── BANNER GENERATOR MODAL ─── */}
      {showBannerModal && (
        <BannerGenerator theme={editor.theme} onClose={() => setShowBannerModal(false)} />
      )}
    </DndContext>
  );
}