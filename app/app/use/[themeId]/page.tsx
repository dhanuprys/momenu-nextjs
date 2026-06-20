"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useUserEditor } from "@/lib/theme-editor/use-user-editor";
import ThemeRenderer from "@/components/theme-engine/theme-renderer";
import UserContentEditor from "@/components/theme-engine/user-content-editor";
import { getEditableLabel } from "@/components/theme-engine/render-helpers";
import { Theme } from "@/lib/types";
import { toast } from "sonner";

// Import dummy themes
import { pawiwahanAgungTheme } from "@/lib/themes/pawiwahan-agung";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Monitor, Smartphone, Tablet, MousePointerClick } from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";

// Mock database fetch based on themeId
function fetchTheme(id: string): Theme {
  // In a real app, this would fetch from a database or API.
  if (id === "pawiwahan-agung") {
    return pawiwahanAgungTheme;
  }
  // Fallback to pawiwahan if unknown
  return pawiwahanAgungTheme;
}

export default function UserThemeEditorPage() {
  const params = useParams();
  const themeId = (params.themeId as string) || "pawiwahan-agung";
  
  const [isMounted, setIsMounted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState<"mobile" | "tablet" | "desktop">("mobile");
  
  // Initialize user editor
  const initialTheme = fetchTheme(themeId);
  const editor = useUserEditor(initialTheme);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const handleAction = (action: any) => {
    if (action.type === "custom") {
      if (action.handler === "open-invitation") {
        setIsOpened(true);
      } else if (action.handler === "open-maps") {
        toast.info("Membuka Google Maps...");
      } else if (action.handler === "save-calendar") {
        toast.info("Mengunduh file kalender (.ics)...");
      } else if (action.handler === "open-guestbook-form") {
        toast.info("Membuka form untuk mengisi buku tamu...");
      }
    } else if (action.type === "scroll" && action.targetId) {
      const el = document.getElementById(action.targetId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (action.type === "modal" && action.modalId) {
      toast.info(`Membuka modal: ${action.modalId}`);
    }
  };

  const handleEditableClick = (blockId: string) => {
    editor.selectBlock(blockId);
    if (window.innerWidth < 640) {
      setDrawerOpen(true);
    }
  };

  const selectedBlock = editor.selectedBlock;
  const drawerTitle = selectedBlock ? getEditableLabel(selectedBlock) : "Edit Konten";

  return (
    <div className="flex flex-col h-screen bg-neutral-100 font-sans overflow-hidden">
      
      {/* ─── HEADER ─── */}
      <header className="h-14 flex items-center justify-between px-4 sm:px-6 bg-white border-b border-neutral-200 shrink-0 shadow-sm z-10">
        {/* Left: Branding & Title */}
        <div className="flex items-center gap-3 flex-1">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-neutral-900 text-white font-bold text-sm">
            M
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold text-neutral-900 leading-tight">Personalisasi Undangan</h1>
            <div className="text-[10px] text-neutral-500 font-medium">Tema: {editor.baseTheme.meta.name}</div>
          </div>
        </div>

        {/* Center: Device Selector (Desktop Only) */}
        <div className="hidden sm:flex items-center justify-center flex-1">
          <Tabs value={previewMode} onValueChange={(v) => setPreviewMode(v as any)}>
            <TabsList className="h-8">
              <TabsTrigger value="mobile" className="text-xs px-3 py-1"><Smartphone size={14} className="mr-1.5" /> Mobile</TabsTrigger>
              <TabsTrigger value="tablet" className="text-xs px-3 py-1"><Tablet size={14} className="mr-1.5" /> Tablet</TabsTrigger>
              <TabsTrigger value="desktop" className="text-xs px-3 py-1"><Monitor size={14} className="mr-1.5" /> Desktop</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          {isOpened && (
            <button 
              onClick={() => setIsOpened(false)} 
              className="text-xs font-bold text-neutral-600 hover:text-neutral-900 hidden sm:block"
            >
              Reset Preview
            </button>
          )}
          
          <button 
            onClick={() => {
              console.log("Saving Customizations:", JSON.stringify(editor.customizations, null, 2));
              toast.success("Perubahan berhasil disimpan!");
            }}
            className="px-5 py-2 bg-neutral-900 hover:bg-black text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
          >
            Simpan
          </button>
        </div>
      </header>

      {/* ─── MAIN CONTENT AREA ─── */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* PREVIEW CONTAINER */}
        <div className="flex-1 flex flex-col items-center bg-neutral-100 overflow-hidden relative">
        <div className="flex-1 w-full flex items-start justify-center sm:py-6 overflow-y-auto no-scrollbar">
          <div className={cn(
              "w-full h-full sm:h-auto sm:shadow-2xl relative transition-all duration-300 origin-top bg-white overflow-hidden shrink-0",
              previewMode === "mobile" ? "sm:w-[375px] sm:h-[812px] sm:rounded-[40px] sm:ring-[12px] sm:ring-neutral-900" : 
              previewMode === "tablet" ? "sm:w-[768px] sm:h-[1024px] sm:rounded-[32px] sm:ring-8 sm:ring-neutral-900" : 
              "sm:w-[1200px] sm:aspect-video sm:rounded-2xl sm:ring-8 sm:ring-neutral-900"
            )} style={{ transform: "translateZ(0)" }}>
              <ThemeRenderer 
                theme={editor.mergedTheme} 
                isOpened={isOpened} 
                onAction={handleAction} 
                onEditableClick={handleEditableClick}
                fullHeight={true}
                deviceMode={previewMode}
              />
            </div>
          </div>

          {/* Floating Reset Button for Mobile */}
          {isOpened && (
             <button 
               onClick={() => setIsOpened(false)} 
               className="absolute bottom-6 left-6 z-50 sm:hidden bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-xs font-bold border"
             >
               Reset Preview
             </button>
          )}
        </div>

        {/* ─── DESKTOP SIDEBAR ─── */}
        <div className="hidden sm:flex w-80 lg:w-96 bg-white border-l border-neutral-200 flex-col shrink-0 z-20 shadow-xl relative">
          {selectedBlock ? (
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-lg font-bold mb-1">{drawerTitle}</h2>
              <p className="text-xs text-neutral-500 mb-6 border-b pb-4">Sesuaikan informasi undangan Anda di bawah ini.</p>
              <UserContentEditor 
                block={selectedBlock} 
                onUpdate={(overrides) => editor.updateBlockCustomization(selectedBlock.id, overrides)} 
                onClose={() => editor.selectBlock(null)}
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-neutral-400 bg-neutral-50/50">
              <MousePointerClick size={48} className="mb-4 opacity-20" />
              <p className="text-sm font-medium">Pilih elemen pada undangan<br/>untuk mulai mengedit</p>
            </div>
          )}
        </div>

      </div>

      {/* ─── EDIT DRAWER (MOBILE ONLY) ─── */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent className="bg-white sm:hidden">
          <div className="mx-auto w-full max-w-sm px-4">
            <DrawerHeader className="px-0 pt-4 pb-2 border-b border-neutral-100">
              <DrawerTitle className="text-lg font-bold">{drawerTitle}</DrawerTitle>
              <DrawerDescription className="text-xs">
                Sesuaikan informasi undangan Anda di bawah ini.
              </DrawerDescription>
            </DrawerHeader>
            
            {selectedBlock && (
              <UserContentEditor 
                block={selectedBlock} 
                onUpdate={(overrides) => editor.updateBlockCustomization(selectedBlock.id, overrides)} 
                onClose={() => setDrawerOpen(false)}
              />
            )}
          </div>
        </DrawerContent>
      </Drawer>

    </div>
  );
}
