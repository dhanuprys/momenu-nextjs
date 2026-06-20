"use client";

import { motion } from "motion/react";
import type { OrnamentConfig } from "@/lib/types/theme";
import { parseAnimation } from "./render-helpers";
import { cn } from "@/lib/utils";

export function SectionDecorations({ 
  decorations, 
  disableAnimations 
}: { 
  decorations: OrnamentConfig[];
  disableAnimations?: boolean;
}) {
  if (!decorations || decorations.length === 0) return null;

  return (
    <>
      {decorations.map((deco) => {
        const motionProps = parseAnimation(deco.animation, disableAnimations);
        
        // Map position to absolute classes and base transform for centering
        const positionMap: Record<string, { classes: string; baseTransform: string }> = {
          "top-left": { classes: "top-0 left-0", baseTransform: "" },
          "top-right": { classes: "top-0 right-0", baseTransform: "" },
          "bottom-left": { classes: "bottom-0 left-0", baseTransform: "" },
          "bottom-right": { classes: "bottom-0 right-0", baseTransform: "" },
          "top-center": { classes: "top-0 left-1/2", baseTransform: "translateX(-50%)" },
          "bottom-center": { classes: "bottom-0 left-1/2", baseTransform: "translateX(-50%)" },
          "center": { classes: "top-1/2 left-1/2", baseTransform: "translateX(-50%) translateY(-50%)" },
        };

        const { classes: positionClasses, baseTransform } = positionMap[deco.position] || positionMap["top-left"];

        // Build full transform: base centering + user offsets
        let transform = baseTransform;
        if (deco.style?.offsetX) {
          transform += ` translateX(${deco.style.offsetX})`;
        }
        if (deco.style?.offsetY) {
          transform += ` translateY(${deco.style.offsetY})`;
        }
        if (deco.style?.rotate) {
          transform += ` rotate(${deco.style.rotate})`;
        }
        if (deco.style?.scale !== undefined) {
          transform += ` scale(${deco.style.scale})`;
        }

        return (
          <div 
            key={deco.id}
            className={cn("absolute pointer-events-none", positionClasses)}
            style={{ 
              zIndex: deco.style?.zIndex ?? 1,
              transform: transform.trim() || undefined
            }}
          >
            <motion.img
              src={deco.src}
              alt=""
              className="pointer-events-none"
              style={{
                width: deco.style?.width || "120px",
                height: deco.style?.height || "auto",
                opacity: deco.style?.opacity,
                filter: deco.style?.filter,
              }}
              {...motionProps}
            />
          </div>
        );
      })}
    </>
  );
}
