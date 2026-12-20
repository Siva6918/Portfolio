import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUp, Flame, Palette } from 'lucide-react';
import { useAnalytics } from '../../context/AnalyticsContext';
import { getProfile } from '../../services/api';

const Footer = () => {
  const { trackInteraction } = useAnalytics();
  const [profile, setProfile] = useState(null);
  const location = useLocation();
  const isArtist =
    location.pathname.startsWith('/digital-artist') ||
    location.pathname.startsWith('/role/digital-artist');

  useEffect(() => {
    getProfile().then(res => {
      if (res?.data?.data) {
        setProfile(res.data.data);
      }
    }).catch(console.error);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const internalLinks = [
    { name: 'About', path: '/#about' },
    { name: 'Work', path: '/work' },
    { name: 'Experience', path: '/experience' },
    { name: 'Skills', path: '/skills' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Playground', path: '/playground' },
    { name: 'Digital Artist', path: '/digital-artist' },
    { name: 'Contact', path: '/contact' }
  ];

  const rawGithub = profile?.socials?.github;
  const githubUrl =
    rawGithub && !rawGithub.toLowerCase().includes('github.com/vasanreddy')
      ? rawGithub
      : 'https://github.com/Siva6918';

  if (isArtist) {
    return (
      <footer className="w-full border-t border-[#D8CEBE] py-14 mt-16 bg-[#EFE8DA] text-[#1E1B18]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <Palette className="w-5 h-5 text-[#C2593F]" />
              <h3
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                className="font-semibold text-2xl text-[#1E1B18]"
              >
                Venkatasiva Reddy Vasantha
              </h3>
            </div>
            <p className="text-xs text-[#5C544B] mb-4">
              Digital Imaging Specialist · 2D & 3D Stylized Artist · Nandyal, India (Remote)
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-[#5C544B] font-medium">
              <a href="#gallery" className="hover:text-[#C2593F] transition-colors">Plates</a>
              <a href="#retouching" className="hover:text-[#C2593F] transition-colors">Retouch Wipe</a>
              <a href="#variants" className="hover:text-[#C2593F] transition-colors">Colorways</a>
              <a href="#contact" className="hover:text-[#C2593F] transition-colors">Contact</a>
              <Link to="/" className="text-[#C2593F] hover:underline">
                Switch to Software Engineer Portfolio →
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-5 text-[#5C544B]">
              <a
                href="https://github.com/Siva6918"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C2593F] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/venkatasiva-reddy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C2593F] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:vasanthavenkatasiva@gmail.com"
                className="hover:text-[#C2593F] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1.5 hover:border-[#C2593F] transition-colors ml-2 text-xs border border-[#D8CEBE] px-3 py-1.5 bg-[#F6F1E7] text-[#1E1B18] rounded-full font-medium"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#C2593F]" /> Top
              </button>
            </div>
            <p className="text-[11px] text-[#6B6257]">
              © {new Date().getFullYear()} Venkatasiva Reddy Vasantha · Visual Atelier
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full border-t border-[#242834] py-16 mt-20 bg-[#08080a]">
      <div className="section-container !py-0 flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-marigold fill-marigold" />
            <h3 className="font-grotesk font-bold text-iceSilver tracking-widest uppercase text-xl">
              {profile?.name || 'Venkata Siva Reddy'}
            </h3>
          </div>
          <p className="text-xs font-mono text-iceSilver-dark uppercase tracking-widest mb-6">
            Software Engineer · Free Fire Clutch Tactician · RGMCET 2027
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-mono text-iceSilver-dark uppercase">
            {internalLinks.map(link => (
              <Link key={link.path} to={link.path} className="hover:text-marigold transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex items-center gap-6 text-iceSilver-dark">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInteraction('github_click', 'Footer GitHub', 'Footer')}
              className="hover:text-marigold transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile?.socials?.linkedin || "https://www.linkedin.com/in/venkatasiva-reddy/"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInteraction('linkedin_click', 'Footer LinkedIn', 'Footer')}
              className="hover:text-marigold transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile?.email || "vasanreddy1331@gmail.com"}`}
              onClick={() => trackInteraction('email_click', 'Footer Email', 'Footer')}
              className="hover:text-marigold transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <button 
              onClick={scrollToTop} 
              className="flex items-center gap-2 hover:text-white hover:border-marigold transition-colors ml-4 font-mono text-xs uppercase border border-[#242834] px-3 py-1.5 bg-[#101016] text-iceSilver rounded-md"
            >
              <ArrowUp className="w-4 h-4 text-neonRose" /> Top
            </button>
          </div>
          
          <div className="flex items-center gap-4 text-[10px] font-mono text-iceSilver-dark uppercase tracking-widest">
            <span>© {new Date().getFullYear()} {profile?.name || 'Venkata Siva Reddy'}</span>
            <span className="w-1 h-1 rounded-full bg-marigold"></span>
            <span>MERN Stack & AI Architecture</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
