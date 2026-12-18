import React, { useEffect, useState } from 'react';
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
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Palette,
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

const SECTION_NAV = [
  { id: 'gallery', label: 'Plates & Studies' },
  { id: 'retouching', label: 'Retouch Wipe' },
  { id: 'variants', label: 'Colorways' },
  { id: 'skills', label: 'Tool Rack' },
  { id: 'experience', label: 'Studio Credits' },
  { id: 'workflow', label: 'Pipeline' },
  { id: 'credentials', label: 'Training' },
  { id: 'contact', label: 'Commission' },
];

const MATERIAL_SWATCHES = [
  { name: 'Terracotta Clay', hex: '#c2593f' },
  { name: 'Watercolor Paper', hex: '#e5dccb' },
  { name: 'Distressed Enamel', hex: '#2c7a7b' },
  { name: 'Carved Timber', hex: '#8b5a2b' },
];

const CANONICAL_URL = 'https://portfolio-azure-theta-94.vercel.app/digital-artist';

const displaySerif = { fontFamily: "'Cormorant Garamond', Georgia, serif" };

const DigitalArtistPage = () => {
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [showMasterSheet, setShowMasterSheet] = useState(false);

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

  return (
    <div
      className="min-h-screen pt-16 sm:pt-18 text-[#f3efe6]"
      style={{ fontFamily: "'Inter', 'Space Grotesk', sans-serif" }}
    >
      {/* Sticky Atelier Section Nav */}
      <nav
        aria-label="Digital Artist studio sections"
        className="sticky top-14 sm:top-16 z-30 bg-[#0c0b0e]/92 backdrop-blur-md border-b border-[#2a2630]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 h-12 overflow-x-auto no-scrollbar">
          <span className="text-xs tracking-wide text-[#f59e0b] font-semibold shrink-0 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            <span style={displaySerif} className="text-base italic tracking-normal">
              Visual Atelier
            </span>
          </span>
          <div className="flex items-center gap-1 sm:gap-2">
            {SECTION_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-2.5 py-1 rounded-full text-xs text-[#b8b0c4] hover:text-[#f3efe6] hover:bg-[#18151d] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 1. HERO — 3D VIEWPORT & ARTBOARD */}
      <section id="hero" className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141218] border border-[#2a2630] text-xs text-[#b8b0c4]">
              <MapPin className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>{ARTIST_PROFILE.location}</span>
            </div>

            <div>
              <h1
                style={displaySerif}
                className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#f3efe6] leading-[1.05]"
              >
                {ARTIST_PROFILE.name}
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#f59e0b] tracking-wide">
                {ARTIST_PROFILE.headline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#c4bdd0] leading-relaxed max-w-2xl">
              {ARTIST_PROFILE.valueStatement}
            </p>

            {/* Tactile Material Swatch Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-[11px] uppercase tracking-widest text-[#9a92a6]">Surface Palette</span>
              <div className="flex flex-wrap gap-2">
                {MATERIAL_SWATCHES.map((sw) => (
                  <span
                    key={sw.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141218] border border-[#2a2630] text-[11px] text-[#d8d1e0]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25"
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
                  className="px-3 py-1 rounded-md bg-[#18151d] border border-[#2a2630] text-xs font-medium text-[#f3efe6]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f59e0b] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#fbbf24] transition-colors"
              >
                <span>View work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141218] border border-[#2a2630] text-[#f3efe6] text-xs font-medium uppercase tracking-wider hover:border-[#f59e0b] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#f59e0b]" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* 3D Viewport / Artboard Frame */}
          <div className="lg:col-span-6">
            <figure className="relative rounded-2xl overflow-hidden border border-[#2a2630] bg-[#141218] shadow-2xl">
              {/* Viewport Status Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-[#18151d] border-b border-[#2a2630] text-[11px] text-[#b8b0c4]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                  <span className="font-medium text-[#f3efe6]">Viewport · CAM_01 (Perspective)</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-[#9a92a6]">
                  <span>NPR + Redshift</span>
                  <span>sRGB</span>
                  <span className="text-[#f59e0b] font-semibold">100%</span>
                </div>
              </div>

              <div className="relative">
                {/* Subtle artboard registration corners */}
                <span aria-hidden="true" className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#f59e0b]/50 pointer-events-none" />
                <span aria-hidden="true" className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#f59e0b]/50 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#f59e0b]/50 pointer-events-none" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#f59e0b]/50 pointer-events-none" />

                <img
                  src={HERO_MEDIA.main.src}
                  srcSet={`${HERO_MEDIA.main.srcSm} 640w, ${HERO_MEDIA.main.src} ${HERO_MEDIA.main.width}w`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={HERO_MEDIA.main.width}
                  height={HERO_MEDIA.main.height}
                  alt={HERO_MEDIA.main.alt}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-auto object-cover block"
                />
              </div>

              <figcaption className="flex items-center justify-between px-4 py-2.5 bg-[#18151d] border-t border-[#2a2630] text-xs text-[#b8b0c4]">
                <span>Handcrafted LookDev & NPR Shader Showcase</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0c0b0e] border border-[#2a2630] text-[11px] text-[#f59e0b]">
                  {HERO_MEDIA.main.studyLabel}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Artist Statement */}
        <div className="mt-10 p-6 rounded-2xl bg-[#141218]/90 border border-[#2a2630]">
          <div className="text-[11px] uppercase tracking-widest text-[#f59e0b] font-semibold mb-2">
            Artist Statement
          </div>
          <p className="text-sm sm:text-base text-[#d8d1e0] leading-relaxed">{ARTIST_PROFILE.summary}</p>
        </div>
      </section>

      {/* 2. WORK GALLERY — CURATED ARTBOOK PLATES */}
      <section id="gallery" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
              Curated Folio
            </span>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
              LookDev, Compositing & Stylized Packs
            </h2>
            <p className="text-sm text-[#b8b0c4] mt-1.5 max-w-2xl">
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  activeFilter === tab.key
                    ? 'bg-[#f59e0b] text-black border-[#f59e0b] font-bold'
                    : 'bg-[#141218] text-[#b8b0c4] border-[#2a2630] hover:text-[#f3efe6]'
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
              className="rounded-2xl bg-[#141218] border border-[#2a2630] p-5 sm:p-7 space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Matted Cover Plate */}
                <button
                  type="button"
                  onClick={() => setSelectedStudy({ project, index: 0 })}
                  className="lg:col-span-5 group relative rounded-xl overflow-hidden border border-[#2a2630] bg-[#0c0b0e] p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
                >
                  <div className="relative rounded-lg overflow-hidden">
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
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0c0b0e]/85 border border-[#2a2630] text-[10px] text-[#d8d1e0]">
                      {project.cover.studyLabel}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0c0b0e]/90 border border-[#f59e0b]/50 text-xs text-[#f59e0b]">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open Folio</span>
                    </span>
                  </div>
                </button>

                {/* Folio Notes & Render Pass Progression */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-[#18151d] border border-[#f59e0b]/40 text-xs text-[#f59e0b] font-medium">
                      Folio {project.code} · {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedStudy({ project, index: 0 })}
                      className="text-xs text-[#f59e0b] hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      <span>Inspect Layers & Lightbox ({project.gallery.length} plates)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 style={displaySerif} className="text-2xl sm:text-3xl font-semibold text-[#f3efe6]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#c4bdd0] leading-relaxed">{project.brief}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md bg-[#18151d] border border-[#2a2630] text-xs text-[#d8d1e0]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Render Pass Breakdown */}
                  <div className="pt-2">
                    <div className="text-[11px] uppercase tracking-widest text-[#9a92a6] mb-2">
                      Pass Progression: Reference → Blockout → Shading/NPR → Paintover → Final
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {project.processSteps.map((step) => (
                        <div
                          key={step.stage}
                          className="rounded-lg bg-[#0c0b0e] border border-[#2a2630] overflow-hidden"
                        >
                          <img
                            src={step.thumb}
                            width={step.width}
                            height={step.height}
                            alt={step.stage}
                            loading="lazy"
                            className="w-full aspect-[4/3] object-cover"
                          />
                          <div className="px-2 py-1 text-[10px] text-[#d8d1e0] truncate">
                            {step.stage}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Sheet Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#2a2630]/80">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setSelectedStudy({ project, index: idx })}
                    className="group relative rounded-xl overflow-hidden border border-[#2a2630] bg-[#0c0b0e] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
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
                    <div className="p-2.5 bg-[#18151d] border-t border-[#2a2630]">
                      <p className="text-xs text-[#f3efe6] line-clamp-1 font-medium">
                        {item.caption}
                      </p>
                      <span className="text-[10px] text-[#9a92a6]">
                        {item.studyLabel}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#b8b0c4] text-center border border-[#2a2630] bg-[#141218] rounded-full py-2.5 px-5">
          Client work is under NDA; samples shown are personal studies.
        </p>
      </section>

      {/* 3. RETOUCHING & COMPOSITING (A/B WIPE) */}
      <section id="retouching" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
            Compositor A/B Wipe
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
            Retouching, Color Matching & Cleanup
          </h2>
          <p className="text-sm text-[#b8b0c4] mt-1.5 max-w-2xl">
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
      <section id="variants" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
              Colorway & Glaze Matrix
            </span>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
              {MULTI_VARIANT_DATA.title}
            </h2>
            <p className="text-sm text-[#b8b0c4] mt-1.5 max-w-2xl">
              {MULTI_VARIANT_DATA.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowMasterSheet((prev) => !prev)}
            className="px-4 py-2 rounded-full bg-[#141218] border border-[#2a2630] hover:border-[#f59e0b] text-xs text-[#f3efe6] font-medium transition-colors self-start md:self-auto"
          >
            {showMasterSheet ? 'Show Individual Swatch Tiles' : 'Show Full 8-Variant Sheet'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 rounded-2xl bg-[#141218] border border-[#2a2630] p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
              <Lock className="w-4 h-4" />
              <span>Locked Parameters Across Set</span>
            </div>
            <ul className="space-y-3">
              {MULTI_VARIANT_DATA.lockedAttributes.map((attr) => (
                <li key={attr.label} className="border-b border-[#2a2630]/80 pb-2.5 last:border-b-0 last:pb-0">
                  <div className="text-xs font-semibold text-[#f3efe6]">{attr.label}</div>
                  <div className="text-xs text-[#b8b0c4] mt-0.5">{attr.detail}</div>
                </li>
              ))}
            </ul>
            <div className="text-[11px] text-[#9a92a6] pt-1">
              All tiles: Personal study / concept work
            </div>
          </aside>

          <div className="lg:col-span-8">
            {showMasterSheet ? (
              <figure className="rounded-2xl overflow-hidden border border-[#2a2630] bg-[#141218]">
                <img
                  src={MULTI_VARIANT_DATA.masterSheet.src}
                  srcSet={`${MULTI_VARIANT_DATA.masterSheet.srcSm} 640w, ${MULTI_VARIANT_DATA.masterSheet.src} ${MULTI_VARIANT_DATA.masterSheet.width}w`}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  width={MULTI_VARIANT_DATA.masterSheet.width}
                  height={MULTI_VARIANT_DATA.masterSheet.height}
                  alt={MULTI_VARIANT_DATA.masterSheet.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-2.5 border-t border-[#2a2630] text-xs text-[#b8b0c4] flex justify-between">
                  <span>4x2 Master Contact Sheet</span>
                  <span className="text-[#f59e0b]">{MULTI_VARIANT_DATA.masterSheet.studyLabel}</span>
                </figcaption>
              </figure>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MULTI_VARIANT_DATA.variants.map((variant) => (
                  <figure
                    key={variant.id}
                    className="rounded-xl overflow-hidden border border-[#2a2630] bg-[#141218] flex flex-col"
                  >
                    <img
                      src={variant.src}
                      width={variant.width}
                      height={variant.height}
                      alt={`${variant.name} ceramic and timber lantern variant`}
                      loading="lazy"
                      className="w-full aspect-[8/9] object-cover bg-[#0c0b0e]"
                    />
                    <figcaption className="p-2.5 border-t border-[#2a2630] flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] text-[#f59e0b] font-semibold">{variant.id}</div>
                        <div className="text-xs font-medium text-[#f3efe6]">{variant.name}</div>
                      </div>
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: variant.swatch }}
                        aria-hidden="true"
                      />
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SKILLS & TOOLKIT */}
      <section id="skills" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
            Studio Tool Rack
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
            Software, Plug-ins & Production Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-[#141218] border border-[#2a2630] p-5 space-y-3"
            >
              <h3 className="text-sm uppercase tracking-wider text-[#f59e0b] font-semibold flex items-center gap-2">
                <Brush className="w-4 h-4" />
                <span>{group.title}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-[#18151d] border border-[#2a2630] text-xs text-[#d8d1e0] leading-snug"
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
      <section id="experience" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
            Studio Credits
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
            2.5 Years in Remote Production Pipelines
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_ROLES.map((exp) => (
            <article
              key={exp.company}
              className="rounded-2xl bg-[#141218] border border-[#2a2630] p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#2a2630]">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#f3efe6]">{exp.role}</h3>
                  <p className="text-sm text-[#f59e0b] mt-0.5 font-medium">
                    {exp.company} — {exp.location}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#18151d] border border-[#2a2630] text-xs text-[#f3efe6] shrink-0 self-start">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#c4bdd0] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 7. WORKFLOW & DELIVERY */}
      <section id="workflow" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
            Pipeline & Handoff
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
            Remote, Guideline-Driven Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((wf) => (
            <div
              key={wf.step}
              className="rounded-2xl bg-[#141218] border border-[#2a2630] p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#f59e0b]">Stage {wf.step}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#f59e0b]" />
                </div>
                <h3 className="font-semibold text-base text-[#f3efe6]">{wf.title}</h3>
                <p className="text-xs text-[#b8b0c4] mt-2 leading-relaxed">{wf.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CERTIFICATIONS & EDUCATION */}
      <section id="credentials" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
            Training & Academics
          </span>
          <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6] mt-1">
            Certifications & Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#141218] border border-[#2a2630] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
              <Award className="w-4 h-4" />
              <span>Certifications</span>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#2a2630]/80 pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#f3efe6]">{cert.title}</div>
                    <div className="text-xs text-[#b8b0c4]">{cert.issuer}</div>
                  </div>
                  <span className="text-xs text-[#f59e0b] font-medium shrink-0">{cert.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#141218] border border-[#2a2630] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#f59e0b] font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>
            <ul className="space-y-4">
              {EDUCATION_ITEMS.map((edu) => (
                <li
                  key={edu.degree}
                  className="border-b border-[#2a2630]/80 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="text-sm font-semibold text-[#f3efe6]">{edu.degree}</div>
                  <div className="text-xs text-[#b8b0c4] mt-0.5">{edu.institution}</div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-[#9a92a6]">{edu.period}</span>
                    <span className="text-[#f59e0b] font-semibold">{edu.score}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. AVAILABILITY + CONTACT */}
      <section id="contact" className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 border-t border-[#2a2630]">
        <div className="rounded-2xl bg-[#141218] border border-[#2a2630] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18151d] border border-[#f59e0b]/40 text-xs text-[#f59e0b]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Remote Contract Availability</span>
            </div>
            <h2 style={displaySerif} className="text-3xl sm:text-4xl font-semibold text-[#f3efe6]">
              Ready for Guideline-Driven 2D/3D Production
            </h2>
            <p className="text-sm text-[#c4bdd0] leading-relaxed">{ARTIST_PROFILE.availability}</p>
            <div className="flex flex-wrap gap-2 text-xs text-[#b8b0c4]">
              <span className="text-[#f3efe6] font-medium">Languages:</span>
              {ARTIST_PROFILE.languages.map((lang) => (
                <span key={lang} className="px-2.5 py-0.5 rounded-full bg-[#18151d] border border-[#2a2630]">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={`mailto:${ARTIST_PROFILE.contact.email}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f59e0b] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#fbbf24] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email {ARTIST_PROFILE.contact.email}</span>
            </a>

            <a
              href={ARTIST_PROFILE.contact.resumeUrl}
              download="Venkatasiva_Reddy_Digital_Artist_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#18151d] border border-[#2a2630] hover:border-[#f59e0b] text-[#f3efe6] text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <Download className="w-4 h-4 text-[#f59e0b]" />
              <span>Download resume</span>
            </a>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={`tel:${ARTIST_PROFILE.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#18151d] border border-[#2a2630] hover:border-[#f59e0b] text-xs text-[#d8d1e0] hover:text-white transition-colors"
                title={ARTIST_PROFILE.contact.phone}
              >
                <Phone className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span>Call</span>
              </a>
              <a
                href={ARTIST_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#18151d] border border-[#2a2630] hover:border-[#f59e0b] text-xs text-[#d8d1e0] hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={ARTIST_PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#18151d] border border-[#2a2630] hover:border-[#f59e0b] text-xs text-[#d8d1e0] hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#f59e0b]" />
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
  );
};

export default DigitalArtistPage;
