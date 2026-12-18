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
    <article className="bg-[#101016] border border-[#242834] rounded-xl overflow-hidden flex flex-col">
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
        className="relative w-full aspect-[4/3] select-none cursor-ew-resize overflow-hidden bg-[#08080a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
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
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#08080a]/85 border border-[#242834] text-[10px] font-mono uppercase tracking-wider text-iceSilver pointer-events-none">
          {pair.beforeLabel}
        </span>
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#08080a]/85 border border-[#f59e0b]/40 text-[10px] font-mono uppercase tracking-wider text-[#f59e0b] pointer-events-none">
          {pair.afterLabel}
        </span>
        <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-[#08080a]/80 border border-[#242834] text-[9px] font-mono text-iceSilver-dark pointer-events-none">
          Personal study / concept work
        </span>

        {/* Divider line & handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#f59e0b] shadow-[0_0_12px_rgba(245,158,11,0.7)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#08080a] border-2 border-[#f59e0b] text-[#f59e0b] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#242834] flex-1 flex flex-col justify-between gap-2">
        <div>
          <h3 className="font-grotesk font-semibold text-base text-iceSilver">{pair.title}</h3>
          <p className="text-xs text-iceSilver-dark mt-1 leading-relaxed">{pair.subtitle}</p>
        </div>
        <div className="flex items-center justify-between pt-2 text-[10px] font-mono text-iceSilver-dark">
          <span>Drag or use Left/Right arrows</span>
          <span className="text-[#f59e0b]">{position}%</span>
        </div>
      </div>
    </article>
  );
};

export default BeforeAfterSlider;
