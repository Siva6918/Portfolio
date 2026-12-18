import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Brush,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ARTIST_PROFILE,
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  EXPERIENCE_ROLES,
  HERO_MEDIA,
  MULTI_VARIANT_DATA,
  PORTFOLIO_PROJECTS,
  RETOUCH_PAIRS,
  SKILL_GROUPS,
  WORKFLOW_STEPS,
} from '../data/digitalArtistData';
import BeforeAfterSlider from '../components/digital-artist/BeforeAfterSlider';
import CaseStudyModal from '../components/digital-artist/CaseStudyModal';
import BlenderViewport3D from '../components/digital-artist/BlenderViewport3D';

const MATERIAL_SWATCHES = [
  { name: 'Terracotta Clay', hex: '#c2593f' },
  { name: 'Watercolor Paper', hex: '#e5dccb' },
  { name: 'Distressed Enamel', hex: '#2c7a7b' },
  { name: 'Carved Timber', hex: '#8b5a2b' },
];

const CANONICAL_URL = 'https://portfolio-azure-theta-94.vercel.app/digital-artist';

const displaySerif = { fontFamily: "'Cormorant Garamond', Georgia, serif" };

const VIEWPORT_PASSES = [
  { id: 'beauty', label: 'Final Beauty', filter: 'none', badge: 'NPR + Redshift' },
  { id: 'ink', label: 'NPR Contrast', filter: 'contrast(1.35) saturate(0.85)', badge: 'Sketch & Toon' },
  { id: 'warm', label: 'Warm Key Grade', filter: 'sepia(0.22) saturate(1.25) contrast(1.06)', badge: 'Amber Key LUT' },
  { id: 'value', label: 'Value Check', filter: 'grayscale(1) contrast(1.18)', badge: 'Luminance Pass' },
];

const DigitalArtistPage = () => {
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [showMasterSheet, setShowMasterSheet] = useState(false);
  const [viewportPass, setViewportPass] = useState('beauty');
  const [selectedVariant, setSelectedVariant] = useState(MULTI_VARIANT_DATA.variants[0]);

  // Page-level SEO meta tags & JSON-LD Person schema (restored on unmount)
  useEffect(() => {
    const prevTitle = document.title;
    const descEl = document.querySelector('meta[name="description"]');
    const prevDesc = descEl?.getAttribute('content') || '';
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitleEl?.getAttribute('content') || '';
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    const prevOgDesc = ogDescEl?.getAttribute('content') || '';

    const pageTitle = 'Venkatasiva Reddy | Digital Imaging & 2D/3D Stylized Artist';
    const pageDesc =
      'Portfolio of Venkatasiva Reddy Vasantha — Digital Imaging Specialist & 2D/3D Stylized Artist skilled in Adobe Photoshop, Cinema 4D, 3ds Max, After Effects, and NPR LookDev.';

    document.title = pageTitle;
    if (descEl) descEl.setAttribute('content', pageDesc);
    if (ogTitleEl) ogTitleEl.setAttribute('content', pageTitle);
    if (ogDescEl) ogDescEl.setAttribute('content', pageDesc);

    const createdNodes = [];

    const ensureMeta = (attrName, attrVal, content) => {
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
        createdNodes.push(el);
      }
      el.setAttribute('content', content);
    };

    ensureMeta('property', 'og:image', 'https://portfolio-azure-theta-94.vercel.app/digital-artist/hero-showcase.webp');
    ensureMeta('property', 'og:url', CANONICAL_URL);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    const hadCanonical = Boolean(canonicalEl);
    const prevCanonical = canonicalEl?.getAttribute('href') || '';
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
      createdNodes.push(canonicalEl);
    }
    canonicalEl.setAttribute('href', CANONICAL_URL);

    const ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: ARTIST_PROFILE.name,
      jobTitle: ARTIST_PROFILE.headline,
      url: CANONICAL_URL,
      email: `mailto:${ARTIST_PROFILE.contact.email}`,
      telephone: ARTIST_PROFILE.contact.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nandyal',
        addressRegion: 'Andhra Pradesh',
        addressCountry: 'IN',
      },
      sameAs: [ARTIST_PROFILE.contact.linkedin, ARTIST_PROFILE.contact.github],
      knowsAbout: ARTIST_PROFILE.coreTools,
    });
    document.head.appendChild(ldScript);
    createdNodes.push(ldScript);

    return () => {
      document.title = prevTitle;
      if (descEl) descEl.setAttribute('content', prevDesc);
      if (ogTitleEl) ogTitleEl.setAttribute('content', prevOgTitle);
      if (ogDescEl) ogDescEl.setAttribute('content', prevOgDesc);
      if (hadCanonical && canonicalEl) canonicalEl.setAttribute('href', prevCanonical);
      createdNodes.forEach((n) => n.parentNode?.removeChild(n));
    };
  }, []);

  const filteredProjects =
    activeFilter === 'ALL'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.code === activeFilter);

  const activePassObj = VIEWPORT_PASSES.find((p) => p.id === viewportPass) || VIEWPORT_PASSES[0];

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="min-h-screen pt-20 sm:pt-24 text-[#1E1B18]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* 1. HERO — ARCHIVAL STUDIO & 3D VIEWPORT */}
      <section id="hero" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE8DA] border border-[#D8CEBE] text-xs text-[#5C544B]">
              <MapPin className="w-3.5 h-3.5 text-[#C2593F]" />
              <span>{ARTIST_PROFILE.location}</span>
            </div>

            <div>
              <h1
                style={displaySerif}
                className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#1E1B18] leading-[1.04]"
              >
                {ARTIST_PROFILE.name}
              </h1>
              <p className="mt-3 text-base sm:text-lg font-semibold text-[#C2593F] tracking-wide">
                {ARTIST_PROFILE.headline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#4A4239] leading-relaxed max-w-2xl">
              {ARTIST_PROFILE.valueStatement}
            </p>

            {/* Tactile Material Swatch Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-[11px] uppercase tracking-widest text-[#6B6257] font-semibold">
                Surface Palette
              </span>
              <div className="flex flex-wrap gap-2">
                {MATERIAL_SWATCHES.map((sw) => (
                  <span
                    key={sw.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFE8DA] border border-[#D8CEBE] text-[11px] text-[#3F3932]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: sw.hex }}
                      aria-hidden="true"
                    />
                    {sw.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Studio Tools */}
            <div className="flex flex-wrap gap-2" aria-label="Core studio tools">
              {ARTIST_PROFILE.coreTools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-md bg-[#EFE8DA] border border-[#D8CEBE] text-xs font-medium text-[#1E1B18]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C2593F] text-[#F6F1E7] text-xs font-semibold uppercase tracking-wider hover:bg-[#a94931] transition-colors shadow-sm"
              >
                <span>View work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EFE8DA] border border-[#D8CEBE] text-[#1E1B18] text-xs font-semibold uppercase tracking-wider hover:border-[#C2593F] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C2593F]" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Matted Gallery Viewport Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <figure className="relative rounded-2xl overflow-hidden border border-[#D8CEBE] bg-[#EFE8DA] p-3 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 mb-2 rounded-lg bg-[#F6F1E7] border border-[#D8CEBE] text-[11px] text-[#5C544B]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3D6B58] animate-pulse" />
                  <span className="font-semibold text-[#1E1B18]">Viewport · CAM_01</span>
                </div>
                <div className="flex items-center gap-1" role="group" aria-label="Viewport render pass">
                  {VIEWPORT_PASSES.map((pass) => (
                    <button
                      key={pass.id}
                      type="button"
                      onClick={() => setViewportPass(pass.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors ${
                        viewportPass === pass.id
                          ? 'bg-[#C2593F] text-[#F6F1E7]'
                          : 'text-[#5C544B] hover:bg-[#EFE8DA]'
                      }`}
                    >
                      {pass.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-[#1E1B18]">
                <img
                  src={HERO_MEDIA.main.src}
                  srcSet={`${HERO_MEDIA.main.srcSm} 640w, ${HERO_MEDIA.main.src} ${HERO_MEDIA.main.width}w`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={HERO_MEDIA.main.width}
                  height={HERO_MEDIA.main.height}
                  alt={HERO_MEDIA.main.alt}
                  loading="eager"
                  fetchPriority="high"
                  style={{ filter: activePassObj.filter }}
                  className="w-full h-auto object-cover block transition-[filter] duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#1E1B18]/80 text-[10px] text-[#F6F1E7] border border-white/15">
                  {activePassObj.badge}
                </span>
              </div>

              <figcaption className="flex items-center justify-between pt-3 px-1 text-xs text-[#5C544B]">
                <span className="font-medium">Handcrafted LookDev & NPR Shader Showcase</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] text-[11px] text-[#C2593F] font-medium">
                  {HERO_MEDIA.main.studyLabel}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Artist Statement */}
        <div className="mt-10 p-6 rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE]">
          <div className="text-[11px] uppercase tracking-widest text-[#C2593F] font-semibold mb-2">
            Artist Statement
          </div>
          <p className="text-sm sm:text-base text-[#3F3932] leading-relaxed">{ARTIST_PROFILE.summary}</p>
        </div>
      </section>

      {/* 1B. INTERACTIVE 3D / BLENDER VIEWPORT */}
      <section id="viewport3d" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Interactive 3D & Blender LookDev
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            Real-Time 3D Mesh, Wireframe & NPR Shader Viewport
          </h2>
          <p className="text-sm text-[#5C544B] mt-1.5 max-w-2xl">
            Inspect clean quad topology, clay matcaps, NPR cel-shading, and LookDev lighting directly in the browser—orbit 360° or switch props and shader modes.
          </p>
        </div>

        <BlenderViewport3D />
      </section>

      {/* 2. WORK GALLERY — CURATED ARTBOOK PLATES */}
      <section id="gallery" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
              Curated Folio
            </span>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
              LookDev, Compositing & Stylized Packs
            </h2>
            <p className="text-sm text-[#5C544B] mt-1.5 max-w-2xl">
              Select any plate to inspect the full-resolution lightbox, 5-stage render progression, PSD layer stack, and shader parameters.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter studio folios">
            {[
              { key: 'ALL', label: 'All Folios (3)' },
              { key: 'A', label: 'LookDev & NPR' },
              { key: 'B', label: '2D/3D Compositing' },
              { key: 'C', label: 'Character & Props' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  activeFilter === tab.key
                    ? 'bg-[#C2593F] text-[#F6F1E7] border-[#C2593F] font-semibold'
                    : 'bg-[#EFE8DA] text-[#5C544B] border-[#D8CEBE] hover:text-[#1E1B18]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 sm:p-7 space-y-6 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Matted Cover Plate */}
                <button
                  type="button"
                  onClick={() => setSelectedStudy({ project, index: 0 })}
                  className="lg:col-span-5 group relative rounded-xl overflow-hidden border border-[#D8CEBE] bg-[#F6F1E7] p-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2593F]"
                >
                  <div className="relative rounded-lg overflow-hidden bg-[#1E1B18]">
                    <img
                      src={project.cover.src}
                      srcSet={`${project.cover.srcSm} 640w, ${project.cover.src} ${project.cover.width}w`}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      width={project.cover.width}
                      height={project.cover.height}
                      alt={project.cover.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#F6F1E7]/90 border border-[#D8CEBE] text-[10px] text-[#1E1B18] font-medium">
                      {project.cover.studyLabel}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C2593F] text-xs text-[#F6F1E7] font-semibold shadow">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open Folio</span>
                    </span>
                  </div>
                </button>

                {/* Folio Notes & Render Pass Progression */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-[#F6F1E7] border border-[#C2593F]/40 text-xs text-[#C2593F] font-semibold">
                      Folio {project.code} · {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedStudy({ project, index: 0 })}
                      className="text-xs text-[#C2593F] hover:underline inline-flex items-center gap-1 font-semibold"
                    >
                      <span>Inspect Layers & Lightbox ({project.gallery.length} plates)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 style={displaySerif} className="text-2xl sm:text-3xl font-semibold text-[#1E1B18]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#4A4239] leading-relaxed">{project.brief}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md bg-[#F6F1E7] border border-[#D8CEBE] text-xs text-[#3F3932]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Render Pass Breakdown */}
                  <div className="pt-2">
                    <div className="text-[11px] uppercase tracking-widest text-[#6B6257] font-semibold mb-2">
                      Pass Progression: Reference → Blockout → Shading/NPR → Paintover → Final
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {project.processSteps.map((step) => (
                        <div
                          key={step.stage}
                          className="rounded-lg bg-[#F6F1E7] border border-[#D8CEBE] overflow-hidden"
                        >
                          <img
                            src={step.thumb}
                            width={step.width}
                            height={step.height}
                            alt={step.stage}
                            loading="lazy"
                            className="w-full aspect-[4/3] object-cover"
                          />
                          <div className="px-2 py-1 text-[10px] text-[#3F3932] font-medium truncate">
                            {step.stage}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Sheet Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#D8CEBE]">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setSelectedStudy({ project, index: idx })}
                    className="group relative rounded-xl overflow-hidden border border-[#D8CEBE] bg-[#F6F1E7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2593F]"
                  >
                    <img
                      src={item.srcSm || item.src}
                      srcSet={
                        item.srcSm
                          ? `${item.srcSm} 640w, ${item.src} ${item.width}w`
                          : undefined
                      }
                      sizes="(max-width: 640px) 50vw, 25vw"
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="p-2.5 bg-[#F6F1E7] border-t border-[#D8CEBE]">
                      <p className="text-xs text-[#1E1B18] line-clamp-1 font-medium">
                        {item.caption}
                      </p>
                      <span className="text-[10px] text-[#6B6257]">
                        {item.studyLabel}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#5C544B] text-center border border-[#D8CEBE] bg-[#EFE8DA] rounded-full py-2.5 px-5 font-medium">
          Client work is under NDA; samples shown are personal studies.
        </p>
      </section>

      {/* 3. RETOUCHING & COMPOSITING (A/B WIPE) */}
      <section id="retouching" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Compositor A/B Wipe
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            Retouching, Color Matching & Cleanup
          </h2>
          <p className="text-sm text-[#5C544B] mt-1.5 max-w-2xl">
            Drag the wipe handle or use Left/Right arrow keys to compare raw plates against final cleaned and color-graded deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RETOUCH_PAIRS.map((pair) => (
            <BeforeAfterSlider key={pair.id} pair={pair} />
          ))}
        </div>
      </section>

      {/* 4. MULTI-VARIANT CONSISTENCY */}
      <section id="variants" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
              Colorway & Glaze Matrix
            </span>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
              {MULTI_VARIANT_DATA.title}
            </h2>
            <p className="text-sm text-[#5C544B] mt-1.5 max-w-2xl">
              {MULTI_VARIANT_DATA.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowMasterSheet((prev) => !prev)}
            className="px-4 py-2 rounded-full bg-[#EFE8DA] border border-[#D8CEBE] hover:border-[#C2593F] text-xs text-[#1E1B18] font-semibold transition-colors self-start md:self-auto"
          >
            {showMasterSheet ? 'Show Individual Swatch Tiles' : 'Show Full 8-Variant Sheet'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 space-y-4">
            {/* Active Variant Inspector */}
            <div className="rounded-xl bg-[#F6F1E7] border border-[#D8CEBE] p-3 flex items-center gap-3">
              <img
                src={selectedVariant.src}
                width={selectedVariant.width}
                height={selectedVariant.height}
                alt={selectedVariant.name}
                className="w-16 h-18 object-cover rounded-lg border border-[#D8CEBE] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-[#C2593F] font-semibold">
                  Active Swatch · {selectedVariant.id}
                </div>
                <div className="text-sm font-semibold text-[#1E1B18] truncate">{selectedVariant.name}</div>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#5C544B]">
                  <span
                    className="w-3 h-3 rounded-full border border-black/20"
                    style={{ backgroundColor: selectedVariant.swatch }}
                  />
                  <span>{selectedVariant.swatch}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
              <Lock className="w-4 h-4" />
              <span>Locked Parameters Across Set</span>
            </div>
            <ul className="space-y-3">
              {MULTI_VARIANT_DATA.lockedAttributes.map((attr) => (
                <li key={attr.label} className="border-b border-[#D8CEBE] pb-2.5 last:border-b-0 last:pb-0">
                  <div className="text-xs font-semibold text-[#1E1B18]">{attr.label}</div>
                  <div className="text-xs text-[#5C544B] mt-0.5">{attr.detail}</div>
                </li>
              ))}
            </ul>
            <div className="text-[11px] text-[#6B6257] pt-1">
              Click any tile to inspect colorway · Personal study / concept work
            </div>
          </aside>

          <div className="lg:col-span-8">
            {showMasterSheet ? (
              <figure className="rounded-2xl overflow-hidden border border-[#D8CEBE] bg-[#EFE8DA] p-2.5">
                <img
                  src={MULTI_VARIANT_DATA.masterSheet.src}
                  srcSet={`${MULTI_VARIANT_DATA.masterSheet.srcSm} 640w, ${MULTI_VARIANT_DATA.masterSheet.src} ${MULTI_VARIANT_DATA.masterSheet.width}w`}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  width={MULTI_VARIANT_DATA.masterSheet.width}
                  height={MULTI_VARIANT_DATA.masterSheet.height}
                  alt={MULTI_VARIANT_DATA.masterSheet.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover rounded-xl"
                />
                <figcaption className="px-2 pt-2.5 text-xs text-[#5C544B] flex justify-between">
                  <span>4x2 Master Contact Sheet</span>
                  <span className="text-[#C2593F] font-semibold">{MULTI_VARIANT_DATA.masterSheet.studyLabel}</span>
                </figcaption>
              </figure>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MULTI_VARIANT_DATA.variants.map((variant) => {
                  const isSelected = selectedVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`rounded-xl overflow-hidden border bg-[#EFE8DA] flex flex-col text-left transition-all hover:-translate-y-0.5 ${
                        isSelected
                          ? 'border-[#C2593F] ring-2 ring-[#C2593F]/40 shadow-md'
                          : 'border-[#D8CEBE] hover:border-[#C2593F]/60'
                      }`}
                    >
                      <img
                        src={variant.src}
                        width={variant.width}
                        height={variant.height}
                        alt={`${variant.name} ceramic and timber lantern variant`}
                        loading="lazy"
                        className="w-full aspect-[8/9] object-cover bg-[#1E1B18]"
                      />
                      <div className="p-2.5 border-t border-[#D8CEBE] w-full flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[10px] text-[#C2593F] font-semibold">{variant.id}</div>
                          <div className="text-xs font-medium text-[#1E1B18]">{variant.name}</div>
                        </div>
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: variant.swatch }}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SKILLS & TOOLKIT */}
      <section id="skills" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Studio Tool Rack
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            Software, Plug-ins & Production Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 space-y-3"
            >
              <h3 className="text-sm uppercase tracking-wider text-[#C2593F] font-semibold flex items-center gap-2">
                <Brush className="w-4 h-4" />
                <span>{group.title}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-[#F6F1E7] border border-[#D8CEBE] text-xs text-[#3F3932] leading-snug"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. EXPERIENCE TIMELINE */}
      <section id="experience" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Studio Credits
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            2.5 Years in Remote Production Pipelines
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_ROLES.map((exp) => (
            <article
              key={exp.company}
              className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#D8CEBE]">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#1E1B18]">{exp.role}</h3>
                  <p className="text-sm text-[#C2593F] mt-0.5 font-semibold">
                    {exp.company} — {exp.location}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] text-xs text-[#1E1B18] font-medium shrink-0 self-start">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#3F3932] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C2593F] mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 7. WORKFLOW & DELIVERY */}
      <section id="workflow" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Pipeline & Handoff
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            Remote, Guideline-Driven Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((wf) => (
            <div
              key={wf.step}
              className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#3D6B58]">Stage {wf.step}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#3D6B58]" />
                </div>
                <h3 className="font-semibold text-base text-[#1E1B18]">{wf.title}</h3>
                <p className="text-xs text-[#5C544B] mt-2 leading-relaxed">{wf.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CERTIFICATIONS & EDUCATION */}
      <section id="credentials" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
            Training & Academics
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18] mt-1">
            Certifications & Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
              <Award className="w-4 h-4" />
              <span>Certifications</span>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#D8CEBE] pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1E1B18]">{cert.title}</div>
                    <div className="text-xs text-[#5C544B]">{cert.issuer}</div>
                  </div>
                  <span className="text-xs text-[#C2593F] font-semibold shrink-0">{cert.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#3D6B58] font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>
            <ul className="space-y-4">
              {EDUCATION_ITEMS.map((edu) => (
                <li
                  key={edu.degree}
                  className="border-b border-[#D8CEBE] pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="text-sm font-semibold text-[#1E1B18]">{edu.degree}</div>
                  <div className="text-xs text-[#5C544B] mt-0.5">{edu.institution}</div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-[#6B6257]">{edu.period}</span>
                    <span className="text-[#3D6B58] font-semibold">{edu.score}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. AVAILABILITY + CONTACT */}
      <section id="contact" className="scroll-mt-20 max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#D8CEBE]">
        <div className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F1E7] border border-[#C2593F]/40 text-xs text-[#C2593F] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Remote Contract Availability</span>
            </div>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#1E1B18]">
              Ready for Guideline-Driven 2D/3D Production
            </h2>
            <p className="text-sm text-[#4A4239] leading-relaxed">{ARTIST_PROFILE.availability}</p>
            <div className="flex flex-wrap gap-2 text-xs text-[#5C544B]">
              <span className="text-[#1E1B18] font-semibold">Languages:</span>
              {ARTIST_PROFILE.languages.map((lang) => (
                <span key={lang} className="px-2.5 py-0.5 rounded-full bg-[#F6F1E7] border border-[#D8CEBE]">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={`mailto:${ARTIST_PROFILE.contact.email}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C2593F] text-[#F6F1E7] text-xs font-semibold uppercase tracking-wider hover:bg-[#a94931] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email {ARTIST_PROFILE.contact.email}</span>
            </a>

            <a
              href={ARTIST_PROFILE.contact.resumeUrl}
              download="Venkatasiva_Reddy_Digital_Artist_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] hover:border-[#C2593F] text-[#1E1B18] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-[#C2593F]" />
              <span>Download resume</span>
            </a>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={`tel:${ARTIST_PROFILE.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] hover:border-[#C2593F] text-xs text-[#3F3932] hover:text-[#1E1B18] transition-colors"
                title={ARTIST_PROFILE.contact.phone}
              >
                <Phone className="w-3.5 h-3.5 text-[#C2593F]" />
                <span>Call</span>
              </a>
              <a
                href={ARTIST_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] hover:border-[#C2593F] text-xs text-[#3F3932] hover:text-[#1E1B18] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#C2593F]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={ARTIST_PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#F6F1E7] border border-[#D8CEBE] hover:border-[#C2593F] text-xs text-[#3F3932] hover:text-[#1E1B18] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#C2593F]" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study + Lightbox Modal */}
      {selectedStudy && (
        <CaseStudyModal
          project={selectedStudy.project}
          initialIndex={selectedStudy.index}
          onClose={() => setSelectedStudy(null)}
        />
      )}
    </div>
    </MotionConfig>
  );
};

export default DigitalArtistPage;
