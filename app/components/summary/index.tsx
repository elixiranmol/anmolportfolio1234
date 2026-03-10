'use client';

// Summary.tsx — renders into the Drei scroll container via the Scroll component
// so the Summary is a genuine 5th page in the native scroll flow.

import { useThemeStore } from '@stores';
import { Scroll, useScroll } from '@react-three/drei';

const SummaryContent = () => {
  const { theme } = useThemeStore();
  const isDark = theme.type === 'dark';
  const bg = isDark ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.4)';
  const fg = isDark ? '#ffffff' : '#111111';
  const borderColor = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)';
  
  const scroll = useScroll();

  const links: { label: string; href: string }[] = [
    { label: 'RESUME', href: 'https://drive.google.com/file/d/14r36d_2TP9C4wZKLz6wZnvQYlqcTs0Ho/view?usp=drive_link' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/feed/' },
    { label: 'GITHUB', href: 'https://github.com/elixiranmol' },
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/anmolchandak_' },
  ];

  const handleScrollTo = (e: React.MouseEvent, targetPage: number, portalId?: string) => {
    e.stopPropagation();
    e.nativeEvent.stopPropagation();
    if (scroll.el) {
      scroll.el.scrollTo({ top: targetPage * window.innerHeight, behavior: 'smooth' });
      
      if (portalId) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('open-portal', { detail: portalId }));
        }, 800);
      }
    }
  };

  const stopProp = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    e.nativeEvent.stopPropagation();
  };

  return (
    <div 
      onPointerDown={stopProp}
      onPointerMove={stopProp}
      onPointerUp={stopProp}
      onClick={stopProp}
      style={{
      position: 'absolute',
      pointerEvents: 'auto',
      top: '400vh',   // pages 1–4 take 0–400vh; this is the 5th page
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      boxSizing: 'border-box',
    }}>
      {/* Glassmorphic Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: bg,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderRadius: '24px',
        border: `1px solid ${borderColor}`,
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        color: fg,
        fontFamily: 'var(--font-vercetti), sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '3rem 4rem',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}>
        
        {/* Subtle Noise Overlay for Glass effect */}
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.15,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3C/svg%3E\")",
          pointerEvents: 'none',
          zIndex: 0,
        }} />

        {/* Content Wrapper (above noise) */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
          
          {/* Top row with Nav Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', opacity: 0.7, textTransform: 'uppercase', fontWeight: 600 }}>
              Anmol Chandak — Portfolio
            </span>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <button 
                onClick={(e) => handleScrollTo(e, 0)}
                style={{ background: 'none', border: 'none', color: fg, fontSize: '0.75rem', letterSpacing: '0.15em', opacity: 0.6, cursor: 'pointer', textTransform: 'uppercase', padding: '0.5rem', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.6')}
              >
                Top ↟
              </button>
              <button 
                onClick={(e) => handleScrollTo(e, 1.2, 'work')}
                style={{ background: 'none', border: 'none', color: fg, fontSize: '0.75rem', letterSpacing: '0.15em', opacity: 0.6, cursor: 'pointer', textTransform: 'uppercase', padding: '0.5rem', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.6')}
              >
                Education & Work
              </button>
              <button 
                onClick={(e) => handleScrollTo(e, 3.2, 'projects')}
                style={{ background: 'none', border: 'none', color: fg, fontSize: '0.75rem', letterSpacing: '0.15em', opacity: 0.6, cursor: 'pointer', textTransform: 'uppercase', padding: '0.5rem', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.6')}
              >
                Side Projects
              </button>
            </div>
          </div>

          {/* Center Title */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <h1 style={{
              fontFamily: 'var(--font-soria), serif',
              fontSize: 'clamp(3.5rem, 10vw, 8rem)',
              lineHeight: 1, fontWeight: 700,
              letterSpacing: '-0.01em', margin: 0,
              textAlign: 'center',
              /* Liquid Glass Text Effect */
              background: isDark 
                ? 'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 30%, rgba(180,220,255,0.9) 70%, rgba(255,255,255,0.4) 100%)'
                : 'linear-gradient(135deg, rgba(10,10,10,1) 0%, rgba(40,40,40,0.8) 30%, rgba(0,90,200,0.8) 70%, rgba(10,10,10,0.5) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: isDark ? 'drop-shadow(0px 4px 12px rgba(255,255,255,0.15))' : 'drop-shadow(0px 4px 8px rgba(0,0,0,0.15))',
            }}>
              MORE TO COME
            </h1>
          </div>

          {/* Bottom row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `1px solid ${borderColor}`, paddingTop: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', opacity: 0.5, textTransform: 'uppercase' }}>
                Visionary · Creative · Pioneer
              </span>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', opacity: 0.5 }}>
                © 2025 – 2026
              </span>
            </div>
            
            <nav style={{ display: 'flex', gap: '2rem' }}>
              {links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" style={{
                  fontSize: '0.85rem', letterSpacing: '0.15em', color: fg, textDecoration: 'none',
                  opacity: 0.7, textTransform: 'uppercase',
                  position: 'relative',
                  padding: '0.5rem 0',
                  transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
                >
                  {link.label} ↗
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

// This component lives inside the Canvas so it can access useScroll()
const Summary = () => {
  return (
    <Scroll html style={{ width: '100%' }}>
      <SummaryContent />
    </Scroll>
  );
};

export default Summary;
