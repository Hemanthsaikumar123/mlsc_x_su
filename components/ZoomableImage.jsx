"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function ZoomableImage({ src, alt, className, onError }) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={alt}
        className={`cursor-zoom-in ${className}`}
        onClick={() => setIsZoomed(true)}
        onError={onError}
      />

      {isZoomed && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050B]/95 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute right-6 top-6 sm:right-10 sm:top-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
          
          <img
            src={src}
            alt={alt}
            className="max-h-full max-w-full object-contain cursor-zoom-out shadow-2xl"
            onClick={(e) => {
              e.stopPropagation();
              setIsZoomed(false);
            }}
          />
        </div>
      )}
    </>
  );
}
