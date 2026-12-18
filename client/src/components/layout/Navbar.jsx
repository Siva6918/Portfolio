import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Gamepad2, Flame, ChevronDown, Code2, Palette } from 'lucide-react';
import { useScrollDirection } from '../../hooks/useScrollDirection';

const ROLE_PORTFOLIOS = [
  {
    emoji: '💻',
    title: 'Software Engineer',
    subtitle: 'MERN · Cloud · AI Architecture',
    href: '/',
    icon: Code2,
  },
  {
    emoji: '🎨',
    title: 'Digital Imaging & 2D/3D Artist',
    subtitle: 'Photoshop · C4D · 3ds Max · NPR',
    href: '/digital-artist',
    icon: Palette,
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rolesOpen, setRolesOpen] = useState(false);
  const rolesRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setRolesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (rolesRef.current && !rolesRef.current.contains(e.target)) {
        setRolesOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setRolesOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const allNavLinks = [
    { name: 'ABOUT', href: '/about' },
    { name: 'WORK', href: '/work', badge: 'PRO' },
    { name: 'EXPERIENCE', href: '/experience' },
    { name: 'SKILLS', href: '/skills' },
    { name: 'CERTIFICATIONS', href: '/certifications' },
    { name: 'ACHIEVEMENTS', href: '/achievements' },
    { name: 'PLAYGROUND', href: '/playground', icon: Gamepad2, badge: 'GAMES' },
    { name: 'NOTES', href: '/notes' },
    { name: 'NOW', href: '/now' },
    { name: 'RESUME', href: '/resume' },
    { name: 'CONTACT', href: '/contact', isCta: true },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  const isArtist =
    location.pathname.startsWith('/digital-artist') ||
    location.pathname.startsWith('/role/digital-artist');

  const [activeArtistSection, setActiveArtistSection] = useState('gallery');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    if (!isArtist) return;
    const sectionIds = ['hero', 'viewport3d', 'gallery', 'retouching', 'variants', 'skills', 'experience', 'workflow', 'credentials', 'contact'];
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0);
      const offset = window.scrollY + 140;
      let current = 'gallery';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveArtistSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isArtist]);

  const { scrollDirection, isScrolled } = useScrollDirection();

  // Navbar background (Atelier navbar stays pinned so clicking sections never hides it)
  const navTransform = isArtist
    ? 'translate-y-0'
    : scrollDirection === 'down' && isScrolled
      ? '-translate-y-full'
      : 'translate-y-0';
  const navBackground = isArtist
    ? isScrolled
      ? 'bg-[#F6F1E7]/95 shadow-[0_4px_24px_rgba(30,27,24,0.08)] backdrop-blur-xl border-[#D8CEBE]'
      : 'bg-[#F6F1E7]/88 backdrop-blur-md border-[#D8CEBE]'
    : isScrolled
      ? 'bg-[#08080a]/95 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl border-[#242834]'
      : 'bg-[#08080a]/75 backdrop-blur-md border-[#242834]/60';

  if (isArtist) {
    const artistSections = [
      { name: '3D Viewport', href: '#viewport3d' },
      { name: 'Plates', href: '#gallery' },
      { name: 'Retouch Wipe', href: '#retouching' },
      { name: 'Colorways', href: '#variants' },
      { name: 'Tool Rack', href: '#skills' },
      { name: 'Credits', href: '#experience' },
      { name: 'Training', href: '#credentials' },
    ];

    return (
      <nav
        className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ease-editorial flex items-center ${isScrolled ? 'h-14' : 'h-16'
          } ${navTransform} ${navBackground}`}
      >
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Portfolio Switcher Dropdown (Left of Name - All Views) */}
            <div className="relative" ref={rolesRef}>
              <button
                type="button"
                onClick={() => setRolesOpen((prev) => !prev)}
                aria-expanded={rolesOpen}
                aria-haspopup="menu"
                aria-label="Switch portfolio"
                title="Switch portfolio"
                className="px-2 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 border border-[#C2593F]/50 bg-[#EFE8DA] text-[#C2593F] hover:bg-[#E7DEC9] transition-colors"
              >
                <span aria-hidden="true">🎨</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${rolesOpen ? 'rotate-180' : ''}`} />
              </button>

              {rolesOpen && (
                <div
                  role="menu"
                  aria-label="Portfolios"
                  className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#F6F1E7] border border-[#D8CEBE] shadow-xl p-2 z-50"
                >
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-[#6B6257] border-b border-[#D8CEBE] mb-1 font-semibold">
                    ✨ Portfolios
                  </div>
                  {ROLE_PORTFOLIOS.map((item) => {
                    const current = item.href !== '/';
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        role="menuitem"
                        onClick={() => setRolesOpen(false)}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl transition-colors ${current
                            ? 'bg-[#EFE8DA] border border-[#C2593F]/40 text-[#1E1B18]'
                            : 'hover:bg-[#EFE8DA]/70 text-[#1E1B18]'
                          }`}
                      >
                        <span className="text-base leading-none mt-0.5 shrink-0" aria-hidden="true">{item.emoji}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold leading-tight">{item.title}</div>
                          <div className="text-[11px] text-[#6B6257] mt-0.5 truncate">{item.subtitle}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="#hero"
              className="flex items-center gap-2 text-[#1E1B18] hover:text-[#C2593F] transition-colors shrink-0"
            >
              <div className="p-1.5 rounded-full bg-[#C2593F] text-[#F6F1E7] shadow-sm hidden sm:flex">
                <Palette className="w-4 h-4" />
              </div>
              <span
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                className="text-lg sm:text-2xl font-semibold tracking-tight"
              >
                Siva Reddy <span className="italic text-[#C2593F] font-normal">Atelier</span>
              </span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            {artistSections.map((sec) => {
              const secId = sec.href.replace('#', '');
              const isCurrent = activeArtistSection === secId;
              return (
                <a
                  key={sec.href}
                  href={sec.href}
                  onClick={() => setActiveArtistSection(secId)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${isCurrent
                      ? 'bg-[#C2593F] text-[#F6F1E7] font-semibold shadow-sm'
                      : 'text-[#5C544B] hover:text-[#1E1B18] hover:bg-[#EFE8DA]'
                    }`}
                >
                  {sec.name}
                </a>
              );
            })}

            <a
              href="#contact"
              className="ml-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#C2593F] text-[#F6F1E7] hover:bg-[#a94931] transition-colors"
            >
              Commission
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="#contact"
              className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C2593F] text-[#F6F1E7]"
            >
              Contact
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#1E1B18] p-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#F6F1E7] border-b border-[#D8CEBE] lg:hidden flex flex-col px-6 py-5 space-y-4 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="text-[11px] uppercase tracking-widest text-[#6B6257] border-b border-[#D8CEBE] pb-2 font-semibold">
              ✨ Portfolios
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ROLE_PORTFOLIOS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="p-2.5 rounded-xl border border-[#D8CEBE] bg-[#EFE8DA] text-[#1E1B18] flex items-center gap-2.5"
                >
                  <span className="text-base leading-none shrink-0" aria-hidden="true">{item.emoji}</span>
                  <div>
                    <div className="text-xs font-semibold">{item.title}</div>
                    <div className="text-[10px] text-[#6B6257]">{item.subtitle}</div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {artistSections.map((sec) => (
                <a
                  key={sec.href}
                  href={sec.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-xl border border-[#D8CEBE] bg-[#EFE8DA]/60 text-xs font-medium text-[#1E1B18]"
                >
                  {sec.name}
                </a>
              ))}
            </div>
          </div>
        )}
        {/* Subtle Atelier scroll progress hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D8CEBE]/40 pointer-events-none">
          <div
            className="h-full bg-[#C2593F] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </nav>
    );
  }

  return (
    <nav className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ease-editorial flex items-center ${isScrolled ? 'h-14' : 'h-16 lg:h-18'} ${navTransform} ${navBackground}`}>
      <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Portfolio Switcher Dropdown (Left of Name - All Views) */}
          <div className="relative" ref={rolesRef}>
            <button
              type="button"
              onClick={() => setRolesOpen((prev) => !prev)}
              aria-expanded={rolesOpen}
              aria-haspopup="menu"
              aria-label="Switch portfolio"
              title="Switch portfolio"
              className={`px-2 py-1 rounded-md text-[11px] xl:text-xs font-mono flex items-center gap-1 border transition-colors ${location.pathname.startsWith('/digital-artist') || location.pathname.startsWith('/role')
                  ? 'border-marigold/60 bg-marigold/10 text-marigold font-bold'
                  : 'border-[#242834] bg-[#101016] text-iceSilver hover:text-white hover:border-marigold/50'
                }`}
            >
              <span aria-hidden="true">💻</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${rolesOpen ? 'rotate-180' : ''}`} />
            </button>

            {rolesOpen && (
              <div
                role="menu"
                aria-label="Portfolios"
                className="absolute left-0 mt-2 w-72 rounded-xl bg-[#101016] border border-[#242834] shadow-2xl p-2 z-50"
              >
                <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-widest text-iceSilver-dark border-b border-[#242834] mb-1">
                  ✨ Portfolios
                </div>
                {ROLE_PORTFOLIOS.map((item) => {
                  const current =
                    item.href === '/'
                      ? !location.pathname.startsWith('/digital-artist') && !location.pathname.startsWith('/role')
                      : location.pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      role="menuitem"
                      onClick={() => setRolesOpen(false)}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${current
                          ? 'bg-marigold/10 border border-marigold/40 text-white'
                          : 'hover:bg-[#181822] text-iceSilver'
                        }`}
                    >
                      <span className="text-base leading-none mt-0.5 shrink-0" aria-hidden="true">{item.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-grotesk font-semibold leading-tight">{item.title}</div>
                        <div className="text-[10px] font-mono text-iceSilver-dark mt-0.5 truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Logo with Free Fire Flame Vibe */}
          <Link to="/" className="text-sm sm:text-lg font-bold font-grotesk tracking-widest text-iceSilver hover:text-marigold transition-colors flex items-center gap-2 shrink-0 group">
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-marigold to-neonRose text-black shadow-md shadow-marigold/20 group-hover:scale-110 transition-transform hidden sm:flex">
              <Flame className="w-4 h-4 fill-black" />
            </div>
            <span className="bg-gradient-to-r from-iceSilver via-white to-marigold bg-clip-text text-transparent font-extrabold">
              SIVA REDDY
            </span>
          </Link>
        </div>

        {/* Desktop Nav - Displaying ALL Sections directly with Theme Colors */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 py-1">
          <div className="flex items-center gap-1 xl:gap-1.5 overflow-x-auto no-scrollbar">
            {allNavLinks.filter((l) => !l.isCta).map(link => {
              const active = isActive(link.href);
              const Icon = link.icon;

              if (link.isCta) {
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`ml-2 px-3.5 py-1.5 rounded-md text-[11px] xl:text-xs font-mono uppercase tracking-wider font-bold transition-all duration-200 shadow-md ${active
                        ? 'bg-gradient-to-r from-marigold to-neonRose text-black shadow-marigold/30'
                        : 'bg-gradient-to-r from-marigold to-neonRose text-black hover:opacity-90 hover:scale-105 active:scale-95'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-2 xl:px-2.5 py-1 text-[11px] xl:text-xs font-mono uppercase tracking-wider transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 ${active
                      ? 'text-white font-bold'
                      : 'text-iceSilver-dark hover:text-iceSilver'
                    }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 text-neonRose" />}
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${link.badge === 'PRO'
                        ? 'bg-marigold/15 text-marigold border border-marigold/40'
                        : 'bg-neonRose/15 text-neonRose border border-neonRose/40'
                      }`}>
                      {link.badge}
                    </span>
                  )}
                  {/* Active Underline Indicator with Marigold to Neon Rose gradient */}
                  <span
                    className={`absolute -bottom-1 left-2 right-2 h-[2px] transition-all duration-200 ${active ? 'bg-gradient-to-r from-marigold to-neonRose opacity-100 scale-x-100 shadow-[0_0_8px_rgba(245,158,11,0.6)]' : 'bg-transparent opacity-0 scale-x-0'
                      }`}
                  />
                </Link>
              );
            })}
          </div>

          <Link
            to="/contact"
            className={`ml-1.5 px-3.5 py-1.5 rounded-md text-[11px] xl:text-xs font-mono uppercase tracking-wider font-bold transition-all duration-200 shadow-md ${isActive('/contact')
                ? 'bg-gradient-to-r from-marigold to-neonRose text-black shadow-marigold/30'
                : 'bg-gradient-to-r from-marigold to-neonRose text-black hover:opacity-90 hover:scale-105 active:scale-95'
              }`}
          >
            CONTACT
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            to="/contact"
            className="px-3 py-1 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-marigold to-neonRose text-black"
          >
            CONTACT
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-iceSilver hover:text-white p-1"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-iceSilver" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu - All 11 Sections Visible */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#08080a] border-b border-[#242834] lg:hidden flex flex-col px-6 py-6 space-y-4 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="text-xs font-mono text-iceSilver-dark uppercase tracking-widest border-b border-[#242834] pb-2 flex items-center justify-between">
            <span>✨ Portfolios</span>
            <span className="text-marigold font-bold">SWITCH</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ROLE_PORTFOLIOS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="p-2.5 rounded-lg border border-[#242834] bg-[#101016] text-iceSilver hover:border-marigold flex items-center gap-2.5"
              >
                <span className="text-base leading-none shrink-0" aria-hidden="true">{item.emoji}</span>
                <div>
                  <div className="text-xs font-grotesk font-semibold">{item.title}</div>
                  <div className="text-[10px] font-mono text-iceSilver-dark">{item.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-xs font-mono text-iceSilver-dark uppercase tracking-widest border-b border-[#242834] pb-2 flex items-center justify-between">
            <span>Portfolio Sections</span>
            <span className="text-marigold font-bold">11 SECTIONS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {allNavLinks.map((link, idx) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`p-2.5 rounded-lg border text-xs font-mono tracking-wider uppercase flex items-center justify-between transition-all ${active
                      ? 'border-marigold bg-marigold/10 text-marigold font-bold shadow-sm'
                      : 'border-[#242834] bg-[#101016] text-iceSilver hover:text-white hover:border-iceSilver-dark'
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] text-iceSilver-dark font-mono">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    {Icon && <Icon className="w-3.5 h-3.5 text-neonRose" />}
                    <span>{link.name}</span>
                  </div>
                  {link.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border font-mono ${link.badge === 'PRO'
                        ? 'bg-marigold/15 text-marigold border-marigold/40'
                        : 'bg-neonRose/15 text-neonRose border-neonRose/40'
                      }`}>
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
