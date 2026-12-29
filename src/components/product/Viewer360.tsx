"use client";

import React, { useState, useRef } from "react";
import { Rotate3d, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export function Viewer360({
  frames,
  productName,
}: {
  frames: string[];
  productName: string;
}) {
  const safeFrames = frames.length > 0 ? frames : ["/images/hero-necklace.jpg"];
  const isSequence = safeFrames.length >= 2;
  const [idx, setIdx] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const dragStartX = useRef<number | null>(null);

  React.useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      if (isSequence) setIdx((prev) => (prev + 1) % safeFrames.length);
      else setRotationAngle((a) => (a + 3) % 360);
    }, 110);
    return () => clearInterval(timer);
  }, [autoPlay, isSequence, safeFrames.length]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    setAutoPlay(false);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 16) {
      if (isSequence) {
        const dir = delta > 0 ? 1 : -1;
        setIdx((prev) => (prev + dir + safeFrames.length) % safeFrames.length);
      } else {
        setRotationAngle((a) => a + delta * 0.45);
      }
      dragStartX.current = e.clientX;
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const currentSrc = safeFrames[idx % safeFrames.length];
  const tilt = isSequence ? 0 : Math.sin((rotationAngle * Math.PI) / 180) * 14;

  return (
    <div className="wf-card overflow-hidden">
      <div
        className="relative aspect-[4/3] w-full cursor-grab active:cursor-grabbing select-none overflow-hidden bg-obsidian-950"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div
          className="h-full w-full transition-transform duration-150 ease-out"
          style={isSequence ? undefined : { transform: `perspective(1100px) rotateY(${tilt}deg) scale(1.03)` }}
        >
          <img
            src={currentSrc}
            alt={`${productName} angle ${idx + 1}`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-black/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-200 backdrop-blur-md">
          <Rotate3d className="h-3.5 w-3.5" />
          {isSequence ? `Angle ${idx + 1} / ${safeFrames.length}` : "Interactive Studio View"}
        </div>

        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
          <p className="text-[11px] text-ivory-muted">Drag horizontally to inspect angles</p>
          <div className="flex items-center gap-1.5">
            {isSequence && (
              <>
                <button
                  type="button"
                  onClick={() => setIdx((p) => (p - 1 + safeFrames.length) % safeFrames.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-gold-400/30 bg-black/70 text-ivory hover:border-gold-400"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((p) => (p + 1) % safeFrames.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-gold-400/30 bg-black/70 text-ivory hover:border-gold-400"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-gold-400/30 bg-black/70 text-gold-200 hover:border-gold-400"
              aria-label="Toggle auto rotate"
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      {isSequence && (
        <div className="flex gap-2 overflow-x-auto border-t border-gold-400/10 bg-obsidian-900 p-3">
          {safeFrames.map((url, i) => (
            <button
              key={`${url}-${i}`}
              type="button"
              onClick={() => {
                setIdx(i);
                setAutoPlay(false);
              }}
              className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                i === idx ? "border-gold-400 ring-1 ring-gold-400/50" : "border-white/10 opacity-65 hover:opacity-100"
              }`}
            >
              <img src={url} alt={`Thumb ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
