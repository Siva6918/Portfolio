import React, { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

const BeforeAfterSlider = ({ pair }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct))));
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(2);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(98);
    }
  };

  const beforeSrcSet = pair.before.srcSm
    ? `${pair.before.srcSm} 640w, ${pair.before.src} ${pair.before.width}w`
    : undefined;
  const afterSrcSet = pair.after.srcSm
    ? `${pair.after.srcSm} 640w, ${pair.after.src} ${pair.after.width}w`
    : undefined;

  return (
    <article className="bg-[#EFE8DA] border border-[#D8CEBE] rounded-2xl overflow-hidden flex flex-col shadow-sm">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="slider"
        tabIndex={0}
        aria-label={`${pair.title} before and after comparison`}
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={position}
        className="relative w-full aspect-[4/3] select-none cursor-ew-resize overflow-hidden bg-[#1E1B18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2593F]"
      >
        {/* After image (full background) */}
        <img
          src={pair.after.src}
          srcSet={afterSrcSet}
          sizes="(max-width: 768px) 100vw, 33vw"
          width={pair.after.width}
          height={pair.after.height}
          alt={pair.after.alt}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before image (clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={pair.before.src}
            srcSet={beforeSrcSet}
            sizes="(max-width: 768px) 100vw, 33vw"
            width={pair.before.width}
            height={pair.before.height}
            alt={pair.before.alt}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#F6F1E7]/90 border border-[#D8CEBE] text-[10px] font-semibold uppercase tracking-wider text-[#1E1B18] pointer-events-none">
          {pair.beforeLabel}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#C2593F] text-[10px] font-semibold uppercase tracking-wider text-[#F6F1E7] pointer-events-none">
          {pair.afterLabel}
        </span>
        <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#F6F1E7]/85 border border-[#D8CEBE] text-[9px] text-[#5C544B] pointer-events-none">
          Personal study / concept work
        </span>

        {/* Divider line & handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#C2593F] shadow-[0_0_10px_rgba(194,89,63,0.65)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#F6F1E7] border-2 border-[#C2593F] text-[#C2593F] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#D8CEBE] flex-1 flex flex-col justify-between gap-2">
        <div>
          <h3 className="font-semibold text-base text-[#1E1B18]">{pair.title}</h3>
          <p className="text-xs text-[#5C544B] mt-1 leading-relaxed">{pair.subtitle}</p>
        </div>
        <div className="flex items-center justify-between pt-2 text-[11px] text-[#6B6257]">
          <span>Drag or use Left/Right arrows</span>
          <span className="text-[#C2593F] font-semibold">{position}%</span>
        </div>
      </div>
    </article>
  );
};

export default BeforeAfterSlider;
