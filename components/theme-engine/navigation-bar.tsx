"use client";

import { motion, AnimatePresence } from "motion/react";
import { Home, Calendar, MapPin, Mail, Heart, LayoutGrid } from "lucide-react";
import type { NavigationConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { parseStyles } from "./render-helpers";

const NavIconMap: Record<string, any> = { Home, Calendar, MapPin, Mail, Heart, LayoutGrid };

export function NavigationBar({ config, isOpened }: { config: NavigationConfig; isOpened: boolean }) {
  if (!isOpened || !config.enabled) return null;
  const style = parseStyles(config.style);
  const isBottom = config.position !== "top";
  const isSticky = config.layout === "sticky";
  
  return (
    <AnimatePresence>
      <motion.div initial={{ y: isBottom ? 100 : -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: isBottom ? 100 : -100, opacity: 0 }} transition={{ delay: 0.5, type: "spring", damping: 20 }}
        className={cn(
          "absolute z-50 backdrop-blur-xl overflow-hidden",
          isSticky 
            ? cn("inset-x-0 border-t", isBottom ? "bottom-0" : "top-8 border-b border-t-0")
            : cn("inset-x-6 border shadow-xl rounded-[24px]", isBottom ? "bottom-6" : "top-12")
        )}
        style={{ backgroundColor: "rgba(255,255,255,0.85)", borderColor: "rgba(200,200,200,0.3)", ...style }}>
        <div className="flex items-center overflow-x-auto [&::-webkit-scrollbar]:hidden px-2 py-2 snap-x snap-mandatory" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {config.links?.map((link) => {
            const Icon = link.icon ? NavIconMap[link.icon] : null;
            return (
              <button key={link.id} className="flex flex-col items-center justify-center gap-1 p-2 flex-1 shrink-0 basis-[72px] min-w-[72px] hover:bg-black/5 rounded-xl transition-colors snap-center"
                onClick={() => {
                  const el = document.getElementById(link.targetSectionId);
                  if (!el) return;
                  // Find the nearest scrollable ancestor to scroll within (for embedded previews)
                  const scrollParent = el.closest('[class*="overflow-y"]') || el.closest('[style*="overflow"]');
                  if (scrollParent) {
                    scrollParent.scrollTo({ top: el.offsetTop - scrollParent.getBoundingClientRect().top, behavior: "smooth" });
                  } else {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}>
                {Icon && <Icon size={20} className="text-neutral-700" />}
                <span className="text-[9px] font-semibold text-neutral-600 tracking-wider uppercase mt-0.5 truncate w-full px-1 text-center">{link.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
