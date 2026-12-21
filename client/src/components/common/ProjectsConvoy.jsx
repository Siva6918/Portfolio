import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  FastForward,
  RotateCcw,
  ArrowRight,
  ExternalLink,
  Github,
  Code2,
  Terminal,
  Sparkles,
} from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function ProjectsConvoy({ projects = [] }) {
  const displayProjects = projects && projects.length > 0 ? projects : [];

  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [direction, setDirection] = useState(1);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const animFrameRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  // Smooth RAF scrolling loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (isPlaying && !isHovered && !isDraggingRef.current && trackRef.current) {
        const baseSpeed = 75;
        const step = baseSpeed * speedMultiplier * direction * delta;
        offsetRef.current += step;

        const maxScroll = trackRef.current.scrollWidth - trackRef.current.clientWidth;
        if (maxScroll > 0) {
          if (offsetRef.current > maxScroll) {
            offsetRef.current = 0;
          } else if (offsetRef.current < 0) {
            offsetRef.current = maxScroll;
          }
          trackRef.current.scrollLeft = offsetRef.current;
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPlaying, isHovered, speedMultiplier, direction]);

  const jumpToProject = (idx) => {
    setActiveProjectIndex(idx);
    if (!trackRef.current) return;
    const cardEl = document.getElementById(`project-card-${idx}`);
    if (cardEl) {
      const containerLeft = trackRef.current.offsetLeft;
      const targetLeft = cardEl.offsetLeft - containerLeft - 80;
      offsetRef.current = Math.max(0, targetLeft);
      trackRef.current.scrollTo({
        left: offsetRef.current,
        behavior: 'smooth',
      });
    }
  };

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.pageX || (e.touches && e.touches[0].pageX);
    dragStartOffsetRef.current = trackRef.current ? trackRef.current.scrollLeft : 0;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const currentX = e.pageX || (e.touches && e.touches[0].pageX);
    const diff = dragStartXRef.current - currentX;
    trackRef.current.scrollLeft = dragStartOffsetRef.current + diff;
    offsetRef.current = trackRef.current.scrollLeft;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="w-full relative py-4 select-none">
      {/* Clean Project Carousel Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 px-4 py-2.5 rounded-xl border border-slate-800 bg-[#111827]/90">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isPlaying ? 'bg-[#38bdf8]' : 'bg-slate-500'}`} />
            </span>
            <span className="font-mono text-xs text-slate-200 font-medium flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Selected Projects</span>
            </span>
          </div>

          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 hidden sm:inline">
            {displayProjects.length} Projects
          </span>

          <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
            {isHovered ? 'Paused' : isPlaying ? 'Auto-scrolling' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-2.5 py-1 rounded-md border border-slate-700 bg-slate-900 hover:border-[#38bdf8] text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
            title={isPlaying ? 'Pause scroll' : 'Resume scroll'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#38bdf8]" /> : <Play className="w-3.5 h-3.5 text-[#38bdf8]" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSpeedMultiplier((prev) => (prev === 1 ? 2 : prev === 2 ? 0.5 : 1))}
            className="px-2.5 py-1 rounded-md border border-slate-700 bg-slate-900 hover:border-[#38bdf8] text-slate-300 text-xs font-mono flex items-center gap-1 transition-colors"
            title="Toggle scroll speed"
          >
            <FastForward className="w-3.5 h-3.5 text-slate-400" />
            <span>{speedMultiplier}x</span>
          </button>

          <button
            type="button"
            onClick={() => setDirection((d) => -d)}
            className="p-1.5 rounded-md border border-slate-700 bg-slate-900 hover:border-[#38bdf8] text-slate-300 transition-colors"
            title="Reverse scroll direction"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {displayProjects.map((p, idx) => (
            <button
              key={p._id || idx}
              type="button"
              onClick={() => jumpToProject(idx)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-colors ${
                activeProjectIndex === idx
                  ? 'bg-[#38bdf8] text-slate-950 border-[#38bdf8] font-semibold'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleMouseUp();
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
        className="relative w-full overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing pb-4 pt-1"
        style={{ scrollBehavior: 'auto' }}
      >
        <div className="inline-flex items-stretch pl-2 pr-16 min-w-max gap-5">
          {/* Summary Lead Card */}
          <div className="w-[280px] h-[410px] rounded-xl border border-slate-800 bg-[#111827] p-5 flex flex-col justify-between shrink-0">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/30 font-medium">
                Overview
              </span>
              <span className="text-[11px] font-mono text-slate-400">B.Tech CSE &apos;27</span>
            </div>

            <div className="space-y-3 my-auto">
              <div className="w-10 h-10 rounded-lg bg-[#38bdf8]/15 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8]">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100">
                Venkatasiva Reddy Vasantha
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                AI Evaluation Contributor &amp; Full-Stack Software Engineer building reliable web platforms and LLM-powered workflows.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 block">DSA SOLVED</span>
                  <span className="text-xs font-semibold text-[#38bdf8]">400+ Problems</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-400 block">CORE STACK</span>
                  <span className="text-xs font-semibold text-slate-200">MERN · Python · AWS</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="text-[#38bdf8]">RGMCET · CGPA 8.1</span>
              <span>{displayProjects.length} Builds</span>
            </div>
          </div>

          {/* Clean Project Cards */}
          {displayProjects.map((project, idx) => (
            <div
              key={project._id || project.slug || idx}
              id={`project-card-${idx}`}
              className="w-[330px] sm:w-[370px] h-[410px] rounded-xl border border-slate-800 hover:border-[#38bdf8]/60 bg-[#111827] p-4 flex flex-col justify-between shrink-0 transition-colors duration-200 group"
              onMouseEnter={() => setActiveProjectIndex(idx)}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/25">
                  0{idx + 1} · {project.category || 'Full-Stack'}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {project.duration || `#${idx + 1}`}
                </span>
              </div>

              {/* Thumbnail */}
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-slate-800 bg-slate-950 mt-2">
                <ImageWithFallback
                  src={project.thumbnail}
                  fallbackSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800"
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mt-2">
                <h4 className="text-base font-semibold text-slate-100 leading-snug line-clamp-1 group-hover:text-[#38bdf8] transition-colors">
                  {project.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {project.shortDescription || project.problem}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.technologies?.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 mt-1">
                <Link
                  to={`/work/${project.slug}`}
                  className="px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold text-slate-950 bg-[#38bdf8] hover:bg-[#7dd3fc] flex items-center gap-1.5 transition-colors"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-md border border-slate-700 bg-slate-900 hover:border-[#38bdf8] text-slate-300 hover:text-white transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-md border border-slate-700 bg-slate-900 hover:border-[#38bdf8] text-[#38bdf8] transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* End Collaboration Card */}
          <div className="w-[280px] h-[410px] rounded-xl border border-slate-800 bg-[#111827] p-5 flex flex-col justify-between shrink-0">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-[11px] font-mono font-medium text-[#38bdf8]">Open to Work</span>
              <span className="text-[11px] font-mono text-slate-400">Remote / Hybrid</span>
            </div>

            <div className="my-auto text-center space-y-3 p-4 rounded-lg bg-slate-900/70 border border-slate-800">
              <Sparkles className="w-6 h-6 text-[#38bdf8] mx-auto" />
              <h5 className="font-semibold text-slate-100 text-base">Let&apos;s Work Together</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Available for Software Engineering internships, full-stack projects, and AI evaluation roles.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#38bdf8] hover:bg-[#7dd3fc] text-slate-950 font-mono text-xs font-semibold transition-colors"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="text-[11px] font-mono text-slate-500 text-center border-t border-slate-800 pt-2">
              {displayProjects.length} Featured Projects
            </div>
          </div>
        </div>
      </div>

      {/* Footer Guidance */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-2 pt-2 font-mono text-[11px] text-slate-400">
        <span>Hover a card to pause · Drag horizontally to browse</span>
        <Link to="/work" className="text-[#38bdf8] hover:underline flex items-center gap-1 font-medium">
          <span>View All Projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
