"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import ZoomableImage from "@/components/ZoomableImage";

export default function EventImage({
  src,
  alt,
  label,
  filename,
  exists = true,
  className = "h-full w-full object-cover transition-transform duration-500 hover:scale-105",
  placeholderClassName = "aspect-[4/3]",
  indexLabel,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || !exists || failed) {
    return (
      <div
        role="img"
        aria-label={`${label || alt} placeholder`}
        className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#071321] px-6 py-8 text-center ${placeholderClassName}`}
      >
        {/* Subtle architectural grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #59C4F7 1px, transparent 1px), linear-gradient(to bottom, #59C4F7 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Corner hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-white/[0.06]"
        />

        <div className="relative z-10 flex flex-col items-center gap-3">
          {indexLabel && (
            <span className="text-[9px] font-black uppercase tracking-[0.28em] text-[#59C4F7]/75">
              {indexLabel}
            </span>
          )}

          <div className="flex h-11 w-11 items-center justify-center border border-[#59C4F7]/25 bg-[#59C4F7]/[0.06] text-[#59C4F7]">
            <ImageIcon size={18} strokeWidth={1.6} />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-tight text-white/85">
              {label || alt}
            </p>
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-white/40">
              Photo Coming Soon
            </p>
            {filename && (
              <p className="pt-1 font-mono text-[10px] text-[#59C4F7]/55">
                {filename}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <ZoomableImage
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
