import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/store', label: 'Store' },
    { to: '/discord', label: 'Discord' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Ticker bar */}
      <div style={{ background: 'linear-gradient(90deg, #00ff88, #00aa44)', height: 32, overflow: 'hidden', position: 'relative', zIndex: 60 }}>
        <div className="ticker-wrap" style={{ lineHeight: '32px' }}>
          <span className="ticker-move" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 9, color: '#000', fontWeight: 700 }}>
            {Array(4).fill('⚡ ShockByte MC — play.shockbyte.network  •  Ranks On Sale!  •  Join Discord  •  Custom Ranks & Crate Keys Available  •  ').join('')}
          </span>
        </div>
      </div>

      <nav
        className="nav-blur sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.7)',
          borderBottom: '1px solid rgba(0,255,136,0.15)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,255,136,0.1)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 8,
              background: 'linear-gradient(135deg, #00ff88, #00aa44)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 15px rgba(0,255,136,0.5)',
              fontSize: 20,
            }}>
              ⚡
            </div>
            <div>
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 11, color: '#00ff88', textShadow: '0 0 10px rgba(0,255,136,0.8)', lineHeight: 1 }}>
                ShockByte
              </div>
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 7, color: '#ffffff', opacity: 0.7, marginTop: 2 }}>
                MC
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden md:flex">
            {links.map(link => (
              link.to === '/discord' ? (
                <a
                  key={link.to}
                  href="https://discord.gg/q7xQxAPVw"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '8px 18px',
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: "'Exo 2', sans-serif",
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 6,
                    background: 'rgba(88,101,242,0.15)',
                    color: '#7289da',
                    border: '1px solid rgba(88,101,242,0.3)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.114 18.1.128 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                  </svg>
                  Discord
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: "'Exo 2', sans-serif",
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    background: isActive(link.to) ? 'rgba(0,255,136,0.15)' : 'transparent',
                    color: isActive(link.to) ? '#00ff88' : '#cccccc',
                    border: `1px solid ${isActive(link.to) ? 'rgba(0,255,136,0.4)' : 'transparent'}`,
                  }}
                >
                  {link.label}
                </Link>
              )
            ))}
            <Link
              to="/store"
              style={{
                padding: '8px 20px',
                borderRadius: 8,
                fontWeight: 800,
                fontSize: 13,
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #00ff88, #00aa44)',
                color: '#000',
                boxShadow: '0 0 15px rgba(0,255,136,0.4)',
                transition: 'all 0.2s',
                fontFamily: "'Exo 2', sans-serif",
                marginLeft: 8,
              }}
            >
              🛒 Buy Ranks
            </Link>
            <Link
              to="/admin"
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 13,
                textDecoration: 'none',
                background: 'rgba(255,50,50,0.1)',
                color: '#ff5555',
                border: '1px solid rgba(255,50,50,0.3)',
                fontFamily: "'Exo 2', sans-serif",
                marginLeft: 4,
              }}
            >
              🛡 Admin
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: '#00ff88', fontSize: 24, cursor: 'pointer', padding: 8 }}
            className="flex md:hidden"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            background: 'rgba(10,10,15,0.98)',
            borderTop: '1px solid rgba(0,255,136,0.15)',
            padding: '16px 24px',
            display: 'flex', flexDirection: 'column', gap: 8,
          }} className="md:hidden">
            {links.map(link => (
              link.to === '/discord' ? (
                <a key={link.to} href="https://discord.gg/q7xQxAPVw" target="_blank" rel="noopener noreferrer"
                  style={{ padding: '12px 16px', borderRadius: 8, color: '#7289da', fontWeight: 700, textDecoration: 'none', background: 'rgba(88,101,242,0.1)' }}
                  onClick={() => setMobileOpen(false)}>
                  Discord
                </a>
              ) : (
                <Link key={link.to} to={link.to}
                  style={{ padding: '12px 16px', borderRadius: 8, color: isActive(link.to) ? '#00ff88' : '#ccc', fontWeight: 700, textDecoration: 'none', background: isActive(link.to) ? 'rgba(0,255,136,0.1)' : 'transparent' }}
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              )
            ))}
            <Link to="/store" style={{ padding: '12px 16px', borderRadius: 8, color: '#000', fontWeight: 800, textDecoration: 'none', background: 'linear-gradient(135deg, #00ff88, #00aa44)', textAlign: 'center' }} onClick={() => setMobileOpen(false)}>
              🛒 Buy Ranks
            </Link>
            <Link to="/admin" style={{ padding: '12px 16px', borderRadius: 8, color: '#ff5555', fontWeight: 700, textDecoration: 'none', background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.3)' }} onClick={() => setMobileOpen(false)}>
              🛡 Admin Panel
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
