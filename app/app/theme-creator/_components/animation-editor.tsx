"use client";

import type { AnimationConfig, AnimationPreset, AnimationDirection } from "@/lib/types";
import { ANIMATION_PRESETS, ANIMATION_DIRECTIONS } from "@/lib/constants/theme-constants";

interface Props {
  animation?: AnimationConfig;
  onChange: (updater: (prev?: AnimationConfig) => AnimationConfig | undefined) => void;
}

export default function AnimationEditor({ animation, onChange }: Props) {
  const handlePresetChange = (preset: AnimationPreset | "") => {
    if (preset === "") {
      onChange(() => undefined);
      return;
    }
    
    onChange((prev) => ({
      preset,
      direction: prev?.direction,
      timing: prev?.timing,
      distance: prev?.distance,
      degrees: prev?.degrees,
    }));
  };

  const updateTiming = (key: string, value: any) => {
    onChange((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        timing: { ...(prev.timing || {}), [key]: value },
      };
    });
  };

  const updateRoot = (key: string, value: any) => {
    onChange((prev) => {
      if (!prev) return prev;
      return { ...prev, [key]: value };
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Animasi Muncul</label>
        
        <select
          className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
          value={animation?.preset || ""}
          onChange={(e) => handlePresetChange(e.target.value as any)}
        >
          <option value="">Tanpa Animasi</option>
          <option value={ANIMATION_PRESETS.FADE}>Memudar (Fade)</option>
          <option value={ANIMATION_PRESETS.SLIDE}>Bergeser (Slide)</option>
          <option value={ANIMATION_PRESETS.SCALE}>Membesar (Scale)</option>
          <option value={ANIMATION_PRESETS.BOUNCE}>Memantul (Bounce)</option>
          <option value={ANIMATION_PRESETS.BLUR}>Fokus (Blur)</option>
          <option value={ANIMATION_PRESETS.ROTATE}>Memutar (Rotate)</option>
          <option value={ANIMATION_PRESETS.FLIP}>Membalik (Flip)</option>
        </select>

        {animation && (
          <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 space-y-3 mt-2">
            {(animation.preset === ANIMATION_PRESETS.FADE || animation.preset === ANIMATION_PRESETS.SLIDE) && (
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Arah Gerakan</span>
                <select
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={animation.direction || ""}
                  onChange={(e) => updateRoot("direction", e.target.value || undefined)}
                >
                  <option value="">Diam di Tempat</option>
                  <option value={ANIMATION_DIRECTIONS.UP}>Dari Bawah ke Atas</option>
                  <option value={ANIMATION_DIRECTIONS.DOWN}>Dari Atas ke Bawah</option>
                  <option value={ANIMATION_DIRECTIONS.LEFT}>Dari Kanan ke Kiri</option>
                  <option value={ANIMATION_DIRECTIONS.RIGHT}>Dari Kiri ke Kanan</option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Durasi (Detik)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={animation.timing?.duration ?? 0.6}
                  onChange={(e) => updateTiming("duration", parseFloat(e.target.value))}
                />
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Penundaan (Detik)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={animation.timing?.delay ?? 0}
                  onChange={(e) => updateTiming("delay", parseFloat(e.target.value))}
                />
              </div>
            </div>
            
            {animation.preset === ANIMATION_PRESETS.ROTATE && (
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Derajat Putaran</span>
                <input
                  type="number"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={animation.degrees ?? 15}
                  onChange={(e) => updateRoot("degrees", parseInt(e.target.value))}
                />
              </div>
            )}
            
            {(animation.preset === ANIMATION_PRESETS.FADE || animation.preset === ANIMATION_PRESETS.SLIDE) && animation.direction && (
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Jarak Geser (px)</span>
                <input
                  type="number"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={animation.distance ?? 40}
                  onChange={(e) => updateRoot("distance", parseInt(e.target.value))}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
