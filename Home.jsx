import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function useIntersect(options) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, options);
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, delay = 0, className = '' }) {
  const [ref, visible] = useIntersect({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-60px)',
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function IPDisplay() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText('play.shockbyte.network').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {copied && (
        <div className="copy-tooltip">✓ Copied!</div>
      )}
      <button
        onClick={copy}
        className="ip-highlight"
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 'clamp(10px, 2vw, 16px)',
          color: '#000',
          background: 'linear-gradient(135deg, #00ff88, #00cc66)',
          border: '3px solid #00ff88',
          borderRadius: 12,
          padding: '14px 28px',
          cursor: 'pointer',
          fontWeight: 700,
          letterSpacing: 1,
          transition: 'transform 0.2s',
          display: 'flex', alignItems: 'center', gap: 10,
        }}
      >
        <span style={{ fontSize: 18 }}>⚡</span>
        play.shockbyte.network
        <span style={{ fontSize: 12, background: 'rgba(0,0,0,0.2)', borderRadius: 6, padding: '2px 8px', fontFamily: "'Exo 2', sans-serif", fontSize: 11 }}>
          {copied ? '✓' : '📋'}
        </span>
      </button>
    </div>
  );
}

const stats = [
  { icon: '👾', label: 'Players Online', value: '127', color: '#00ff88' },
  { icon: '🏆', label: 'Ranks Sold', value: '1,843', color: '#ffaa00' },
  { icon: '🗝️', label: 'Crate Keys Sold', value: '4,290', color: '#55ffff' },
  { icon: '⭐', label: 'Server Rating', value: '4.9/5', color: '#ff55ff' },
];

const features = [
  { icon: '⚔️', title: 'Survival Mode', desc: 'Classic Minecraft survival with custom plugins, enhanced economy, and PvP arenas.', color: '#ff8800' },
  { icon: '🏠', title: 'Multiple Homes', desc: 'Set your favorite locations and teleport instantly. Higher ranks get more home slots!', color: '#00ff88' },
  { icon: '💰', title: 'Auction House', desc: 'Trade with other players! Sell your items or find rare loot in the auction house.', color: '#ffdd00' },
  { icon: '🗝️', title: 'Crate Keys', desc: 'Unlock exciting rewards from Exotic and Shadow crates — rare items await!', color: '#aa00ff' },
  { icon: '🔨', title: 'Craftable Items', desc: 'Advanced /craft command available for ranks, giving you quick access to crafting table.', color: '#55ffff' },
  { icon: '🏷️', title: 'Custom Prefixes', desc: 'Stand out from the crowd! Noble+ ranks can set custom color prefixes and names.', color: '#ff55ff' },
];

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
    // Generate floating particles
    setParticles(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${3 + Math.random() * 5}px`,
      duration: `${8 + Math.random() * 12}s`,
      delay: `${Math.random() * 10}s`,
      color: ['#00ff88', '#ffaa00', '#55ffff', '#ff55ff', '#ffdd00'][Math.floor(Math.random() * 5)],
    })));
  }, []);

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Floating particles */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        {particles.map(p => (
          <div key={p.id} style={{
            position: 'absolute', bottom: '-10px', left: p.left,
            width: p.size, height: p.size,
            borderRadius: '50%',
            background: p.color,
            boxShadow: `0 0 6px ${p.color}`,
            animation: `particleFloat ${p.duration} ${p.delay} linear infinite`,
          }} />
        ))}
      </div>

      {/* HERO SECTION */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '80px 24px',
        position: 'relative', zIndex: 2,
      }}>
        {/* Server badge */}
        <div
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'scale(1)' : 'scale(0.5)',
            transition: 'all 0.6s cubic-bezier(0.175,0.885,0.32,1.275)',
            marginBottom: 24,
          }}
        >
          <span style={{
            fontFamily: "'Exo 2', sans-serif", fontWeight: 800,
            fontSize: 12, letterSpacing: 4, textTransform: 'uppercase',
            color: '#00ff88', background: 'rgba(0,255,136,0.1)',
            border: '1px solid rgba(0,255,136,0.3)', borderRadius: 30,
            padding: '6px 20px', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 8px #00ff88', display: 'inline-block', animation: 'twinkle 1s ease-in-out infinite' }} />
            Server Online — Join Now!
          </span>
        </div>

        {/* Main title */}
        <div style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(-40px)',
          transition: 'all 0.8s ease 0.2s',
          marginBottom: 12,
        }}>
          <h1
            className="glitch"
            data-text="ShockByte MC"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 'clamp(22px, 5vw, 58px)',
              margin: 0,
              background: 'linear-gradient(135deg, #00ff88 0%, #00cc66 40%, #ffffff 70%, #00ff88 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 4s linear infinite',
              textShadow: 'none',
              lineHeight: 1.3,
            }}
          >
            ShockByte MC
          </h1>
        </div>

        {/* Subtitle with rainbow */}
        <div style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.4s',
          marginBottom: 32,
        }}>
          <p className="text-gradient-rainbow" style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(16px, 3vw, 26px)',
            letterSpacing: 2,
            marginBottom: 8,
          }}>
            The Ultimate Minecraft Experience
          </p>
          <p style={{ color: '#888', fontSize: 16, maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Join thousands of players in survival, PvP, and economy gameplay. Get exclusive ranks and unlock legendary perks!
          </p>
        </div>

        {/* IP Section */}
        <div style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.5s',
          marginBottom: 40,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
        }}>
          <p style={{ color: '#888', fontSize: 13, fontFamily: "'Press Start 2P', monospace", marginBottom: 4 }}>
            🎮 Server IP (click to copy):
          </p>
          <IPDisplay />
          <p style={{ color: '#555', fontSize: 12 }}>Java Edition • Bedrock Edition • 1.8 – 1.21+</p>
        </div>

        {/* Action buttons */}
        <div style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.6s',
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <Link to="/store" style={{
            padding: '16px 36px', borderRadius: 12,
            fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 16,
            textDecoration: 'none', color: '#000',
            background: 'linear-gradient(135deg, #00ff88, #00aa44)',
            boxShadow: '0 0 30px rgba(0,255,136,0.5)',
            transition: 'all 0.3s', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            🛒 Buy Ranks
          </Link>
          <a href="https://discord.gg/q7xQxAPVw" target="_blank" rel="noopener noreferrer" style={{
            padding: '16px 36px', borderRadius: 12,
            fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 16,
            textDecoration: 'none', color: '#fff',
            background: 'linear-gradient(135deg, #5865f2, #4752c4)',
            boxShadow: '0 0 20px rgba(88,101,242,0.4)',
            transition: 'all 0.3s', display: 'inline-flex', alignItems: 'center', gap: 8,
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.114 18.1.128 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
            Join Discord
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{ marginTop: 60, opacity: 0.5, animation: 'float 2s ease-in-out infinite' }}>
          <div style={{ color: '#00ff88', fontSize: 13, marginBottom: 8, fontFamily: "'Exo 2', sans-serif" }}>Scroll Down</div>
          <div style={{ color: '#00ff88', fontSize: 20 }}>↓</div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ position: 'relative', zIndex: 2, padding: '20px 24px' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16,
        }}>
          {stats.map((s, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid rgba(255,255,255,0.08)`,
                borderRadius: 16, padding: '20px 24px',
                display: 'flex', alignItems: 'center', gap: 16,
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = `rgba(0,0,0,0.3)`; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.boxShadow = `0 0 20px ${s.color}33`; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ fontSize: 32 }}>{s.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 14, color: s.color, textShadow: `0 0 10px ${s.color}` }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#888', marginTop: 4, fontFamily: "'Exo 2', sans-serif" }}>{s.label}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ position: 'relative', zIndex: 2, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <AnimatedSection>
            <div style={{ textAlign: 'center', marginBottom: 60 }}>
              <h2 style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 'clamp(16px, 3vw, 28px)',
                margin: '0 0 16px 0',
                background: 'linear-gradient(135deg, #ffffff, #00ff88)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                Server Features
              </h2>
              <p style={{ color: '#777', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
                Everything you need for the ultimate Minecraft experience
              </p>
            </div>
          </AnimatedSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {features.map((f, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  borderRadius: 20, padding: '28px 24px',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderColor = f.color + '44';
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = `0 10px 40px ${f.color}22`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
                  <h3 style={{ color: f.color, fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 18, margin: '0 0 10px 0' }}>{f.title}</h3>
                  <p style={{ color: '#888', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* RANKS PREVIEW */}
      <section style={{ position: 'relative', zIndex: 2, padding: '60px 24px 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <AnimatedSection>
            <h2 style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 'clamp(14px, 2.5vw, 24px)',
              margin: '0 0 16px 0',
              color: '#fff',
            }}>
              Available Ranks
            </h2>
            <p style={{ color: '#777', marginBottom: 40 }}>Click a rank to purchase and unlock exclusive perks</p>
          </AnimatedSection>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, marginBottom: 40 }}>
            {[
              { name: 'ELITE', color: '#00aa00', price: '$0.99', bg: 'rgba(0,170,0,0.1)' },
              { name: 'CHAMPION', color: '#ffaa00', price: '$1.99', bg: 'rgba(255,170,0,0.1)' },
              { name: 'MASTER', color: '#55ffff', price: '$2.99', bg: 'rgba(85,255,255,0.1)' },
              { name: 'NOBLE', color: '#ffffff', price: '$4.99', bg: 'rgba(255,255,255,0.1)' },
              { name: 'CUSTOM', color: '#ff55ff', price: '$6.99', bg: 'rgba(255,85,255,0.1)' },
            ].map((r, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <Link to="/store" style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: r.bg,
                    border: `2px solid ${r.color}`,
                    borderRadius: 16,
                    padding: '20px 28px',
                    minWidth: 140,
                    transition: 'all 0.3s ease',
                    boxShadow: `0 0 10px ${r.color}44`,
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)'; e.currentTarget.style.boxShadow = `0 0 25px ${r.color}88`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 0 10px ${r.color}44`; }}
                  >
                    <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 10, color: r.color, marginBottom: 8 }}>{r.name}</div>
                    <div style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 18, color: '#fff' }}>{r.price}</div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <Link to="/store" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '18px 48px', borderRadius: 14,
              fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 18,
              textDecoration: 'none', color: '#000',
              background: 'linear-gradient(135deg, #00ff88, #00cc55)',
              boxShadow: '0 0 40px rgba(0,255,136,0.6), 0 4px 20px rgba(0,255,136,0.3)',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(0,255,136,0.8)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 40px rgba(0,255,136,0.6)'; }}
            >
              🛒 Browse Full Store
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* DISCORD CTA */}
      <section style={{ position: 'relative', zIndex: 2, padding: '60px 24px' }}>
        <AnimatedSection>
          <div style={{
            maxWidth: 700, margin: '0 auto', textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(88,101,242,0.15), rgba(88,101,242,0.05))',
            border: '1px solid rgba(88,101,242,0.3)',
            borderRadius: 24, padding: '48px 40px',
            boxShadow: '0 0 40px rgba(88,101,242,0.15)',
          }}>
            <div style={{ fontSize: 56, marginBottom: 20 }}>💬</div>
            <h2 style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 'clamp(12px, 2vw, 20px)',
              color: '#7289da', margin: '0 0 16px 0',
            }}>
              Join Our Community
            </h2>
            <p style={{ color: '#aaa', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
              Connect with thousands of players, get announcements, report issues, and get direct support from admins on our Discord server!
            </p>
            <a href="https://discord.gg/q7xQxAPVw" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '16px 36px', borderRadius: 12,
              fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 16,
              textDecoration: 'none', color: '#fff',
              background: 'linear-gradient(135deg, #5865f2, #4752c4)',
              boxShadow: '0 0 30px rgba(88,101,242,0.5)',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 0 50px rgba(88,101,242,0.7)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 30px rgba(88,101,242,0.5)'; }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.114 18.1.128 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
              discord.gg/q7xQxAPVw
            </a>
          </div>
        </AnimatedSection>
      </section>

      {/* FOOTER */}
      <footer style={{
        position: 'relative', zIndex: 2,
        borderTop: '1px solid rgba(0,255,136,0.1)',
        padding: '40px 24px',
        textAlign: 'center',
      }}>
        <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 11, color: '#00ff88', marginBottom: 12 }}>ShockByte MC</div>
        <div style={{ color: '#444', fontSize: 12, marginBottom: 8 }}>play.shockbyte.network</div>
        <div style={{ color: '#333', fontSize: 11 }}>Not affiliated with Mojang AB or Minecraft. All purchases are for in-game items.</div>
      </footer>
    </div>
  );
}
