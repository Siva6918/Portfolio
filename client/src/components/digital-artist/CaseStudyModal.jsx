import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Layers, Sliders, FileSpreadsheet, Eye } from 'lucide-react';

const CaseStudyModal = ({ project, initialIndex = 0, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [project, initialIndex]);

  const total = project?.gallery?.length || 0;

  const goPrev = useCallback(() => {
    if (!total) return;
    setActiveIndex((idx) => (idx - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (!total) return;
    setActiveIndex((idx) => (idx + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const previouslyFocused = document.activeElement;

    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose, goPrev, goNext]);

  if (!project) return null;

  const currentSlide = project.gallery[activeIndex] || project.gallery[0];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#141218] border border-[#2a2630] rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 py-4 bg-[#141218]/95 backdrop-blur-md border-b border-[#2a2630]">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#f59e0b] font-medium">
              <span>Plate Series {project.code}</span>
              <span>•</span>
              <span>{project.category}</span>
            </div>
            <h2
              id="case-study-title"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              className="text-2xl sm:text-3xl font-semibold text-[#f3efe6] mt-0.5"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="p-2 rounded-lg border border-[#242834] bg-[#101016] text-iceSilver hover:text-white hover:border-[#f59e0b] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-8">
          {/* Lightbox Viewer */}
          <div className="space-y-3">
            <div className="relative bg-[#08080a] border border-[#242834] rounded-xl overflow-hidden flex items-center justify-center min-h-[240px] sm:min-h-[380px]">
              <img
                src={currentSlide.src}
                srcSet={
                  currentSlide.srcSm
                    ? `${currentSlide.srcSm} 640w, ${currentSlide.src} ${currentSlide.width}w`
                    : undefined
                }
                sizes="(max-width: 1024px) 95vw, 960px"
                width={currentSlide.width}
                height={currentSlide.height}
                alt={currentSlide.alt}
                className="max-h-[52vh] w-auto object-contain mx-auto"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#08080a]/85 border border-[#242834] text-[10px] font-mono text-iceSilver-dark">
                {currentSlide.studyLabel}
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#08080a]/85 border border-[#242834] text-[10px] font-mono text-[#f59e0b]">
                {activeIndex + 1} / {total}
              </span>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#08080a]/85 border border-[#242834] text-iceSilver hover:border-[#f59e0b] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#08080a]/85 border border-[#242834] text-iceSilver hover:border-[#f59e0b] hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <p className="text-xs font-mono text-iceSilver">{currentSlide.caption}</p>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${item.caption}`}
                  className={`rounded-lg overflow-hidden border transition-all aspect-[4/3] bg-[#08080a] ${
                    idx === activeIndex
                      ? 'border-[#f59e0b] ring-1 ring-[#f59e0b]'
                      : 'border-[#242834] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.srcSm || item.src}
                    width={item.width}
                    height={item.height}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Brief / Role / Tools / Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#101016] border border-[#242834] rounded-xl p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#f59e0b] mb-1.5">Brief</div>
              <p className="text-xs text-iceSilver leading-relaxed">{project.brief}</p>
            </div>
            <div className="bg-[#101016] border border-[#242834] rounded-xl p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#f59e0b] mb-1.5">Role & Tools</div>
              <p className="text-xs font-semibold text-iceSilver mb-2">{project.role}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded bg-[#08080a] border border-[#242834] text-[10px] font-mono text-iceSilver-dark"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[#101016] border border-[#242834] rounded-xl p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#f59e0b] mb-1.5">Outcome</div>
              <p className="text-xs text-iceSilver leading-relaxed">{project.outcome}</p>
            </div>
          </div>

          {/* Process Breakdown: Reference -> Blockout -> Shading/NPR -> Paintover -> Final */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#f59e0b] mb-3">
              Process Breakdown (Reference → Blockout → Shading/NPR → Paintover → Final)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {project.processSteps.map((ps) => (
                <div
                  key={ps.stage}
                  className="bg-[#101016] border border-[#242834] rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#08080a] overflow-hidden">
                    <img
                      src={ps.thumb}
                      width={ps.width}
                      height={ps.height}
                      alt={`${ps.stage} thumbnail`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="text-[11px] font-mono font-bold text-iceSilver">{ps.stage}</div>
                    <p className="text-[11px] text-iceSilver-dark mt-1 leading-snug">{ps.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documentation Samples: Layer Hierarchy, Shader Settings, Metadata Sheet */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#f59e0b] mb-3">
              Production Documentation Sample
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#18151d] border border-[#2a2630] rounded-xl p-4">
                <div className="flex items-center justify-between text-xs text-[#f3efe6] font-semibold mb-3">
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#f59e0b]" />
                    <span>PSD Layer Stack</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#0c0b0e] border border-[#2a2630] text-[#b8b0c4]">
                    16-bit / sRGB
                  </span>
                </div>
                <ul className="space-y-1.5 text-[11px]">
                  {project.documentation.layerHierarchy.map((layer, idx) => (
                    <li
                      key={layer}
                      className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-[#0c0b0e]/70 border border-[#2a2630]/60 text-[#d8d1e0]"
                      title={layer}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Eye className="w-3 h-3 text-[#f59e0b] shrink-0" />
                        <span className="truncate">{layer}</span>
                      </span>
                      <span className="text-[9px] text-[#9a92a6] shrink-0">
                        {idx === 1 ? 'Soft Light' : idx === 2 ? 'Multiply' : 'Normal'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#101016] border border-[#242834] rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-iceSilver font-semibold mb-2.5">
                  <Sliders className="w-4 h-4 text-[#f59e0b]" />
                  <span>Shader & Render Settings</span>
                </div>
                <dl className="space-y-1.5 font-mono text-[11px]">
                  {Object.entries(project.documentation.shaderSettings).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2 border-b border-[#242834]/60 pb-1">
                      <dt className="text-iceSilver-dark">{k}</dt>
                      <dd className="text-iceSilver text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-[#101016] border border-[#242834] rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-iceSilver font-semibold mb-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-[#f59e0b]" />
                  <span>Metadata Sheet</span>
                </div>
                <dl className="space-y-1.5 font-mono text-[11px]">
                  {Object.entries(project.documentation.metadataRow).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2 border-b border-[#242834]/60 pb-1">
                      <dt className="text-iceSilver-dark">{k}</dt>
                      <dd className="text-[#f59e0b] text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
