import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { RANKS, KEYS } from '../data/products';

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

function RevealCard({ children, delay = 0 }) {
  const [ref, visible] = useIntersect({ threshold: 0.1 });
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

const CURRENCY_LABELS = { usd: 'USD $', npr: 'NPR रू', inr: 'INR ₹' };
const CURRENCY_SYMBOLS = { usd: '$', npr: 'रू', inr: '₹' };

function RankCard({ rank, currency, onBuy }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`rank-card ${rank.glowClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `2px solid ${rank.color}`,
        borderRadius: 20,
        background: hovered
          ? rank.gradient.replace('0.2', '0.35').replace('0.1', '0.2')
          : rank.gradient,
        backdropFilter: 'blur(12px)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
      }}
    >
      {/* Popular badge */}
      {rank.popular && (
        <div style={{
          position: 'absolute', top: 16, right: 16,
          background: rank.color, color: '#000',
          fontFamily: "'Press Start 2P', monospace", fontSize: 7,
          padding: '5px 10px', borderRadius: 20, fontWeight: 700,
          boxShadow: `0 0 12px ${rank.color}`,
          zIndex: 2,
        }}>
          🔥 POPULAR
        </div>
      )}

      {/* Tier badge */}
      <div style={{
        position: 'absolute', top: 16, left: 16,
        background: 'rgba(0,0,0,0.5)',
        border: `1px solid ${rank.color}44`,
        color: rank.color, fontSize: 10,
        fontFamily: "'Exo 2', sans-serif", fontWeight: 700,
        padding: '3px 10px', borderRadius: 20,
        zIndex: 2,
      }}>
        {rank.badge}
      </div>

      {/* Header */}
      <div style={{
        padding: '52px 24px 20px',
        textAlign: 'center',
        borderBottom: `1px solid ${rank.color}22`,
      }}>
        <div style={{ fontSize: 42, marginBottom: 8 }}>{rank.emoji}</div>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: rank.rainbow ? 14 : 16,
          color: rank.color,
          textShadow: `0 0 20px ${rank.color}`,
          marginBottom: 6,
          ...(rank.rainbow ? {
            background: 'linear-gradient(90deg,#ff55ff,#aa00ff,#5599ff,#55ffff,#ff55ff)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'shimmer 3s linear infinite',
          } : {}),
        }}>
          {rank.name}
        </div>
        <div style={{ color: '#aaa', fontSize: 11, fontFamily: "'Exo 2', sans-serif" }}>
          Color: {rank.colorName}
        </div>
      </div>

      {/* Price */}
      <div style={{ padding: '20px 24px', textAlign: 'center', borderBottom: `1px solid ${rank.color}22` }}>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: currency === 'npr' || currency === 'inr' ? 20 : 26,
          color: rank.color,
          textShadow: `0 0 15px ${rank.color}`,
        }}>
          {CURRENCY_SYMBOLS[currency]}{rank.prices[currency]}
        </div>
        <div style={{ color: '#666', fontSize: 11, marginTop: 4, fontFamily: "'Exo 2', sans-serif" }}>
          {currency === 'usd' && `रू${rank.prices.npr} / ₹${rank.prices.inr}`}
          {currency === 'npr' && `$${rank.prices.usd} / ₹${rank.prices.inr}`}
          {currency === 'inr' && `$${rank.prices.usd} / रू${rank.prices.npr}`}
        </div>
      </div>

      {/* Perks */}
      <div style={{ padding: '20px 24px', flex: 1 }}>
        <div style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 12, color: '#888', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 }}>
          Perks Included
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rank.perks.map((perk, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: '#ccc', fontFamily: "'Exo 2', sans-serif" }}>
              <span style={{ color: rank.color, fontSize: 14, marginTop: 1, flexShrink: 0 }}>✦</span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Buy button */}
      <div style={{ padding: '20px 24px' }}>
        <button
          onClick={() => onBuy(rank)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 12,
            border: `2px solid ${rank.color}`,
            background: hovered ? rank.color : 'transparent',
            color: hovered ? '#000' : rank.color,
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 10,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: hovered ? `0 0 25px ${rank.color}` : 'none',
            letterSpacing: 1,
          }}
        >
          BUY NOW →
        </button>
      </div>
    </div>
  );
}

function KeyCard({ keyItem, currency, onBuy }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`rank-card ${keyItem.glowClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `2px solid ${keyItem.color}`,
        borderRadius: 20,
        background: hovered
          ? keyItem.gradient.replace('0.2', '0.35').replace('0.1', '0.2')
          : keyItem.gradient,
        backdropFilter: 'blur(12px)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
      }}
    >
      {/* Rarity */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        background: `${keyItem.color}22`,
        border: `1px solid ${keyItem.color}66`,
        color: keyItem.color,
        fontFamily: "'Exo 2', sans-serif", fontWeight: 800,
        fontSize: 11, padding: '4px 12px', borderRadius: 20,
        boxShadow: `0 0 10px ${keyItem.color}44`,
      }}>
        {keyItem.rarity}
      </div>

      {/* Header */}
      <div style={{ padding: '48px 24px 20px', textAlign: 'center', borderBottom: `1px solid ${keyItem.color}22` }}>
        <div style={{ fontSize: 52, marginBottom: 10 }}>{keyItem.emoji}</div>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 13,
          color: keyItem.color,
          textShadow: `0 0 20px ${keyItem.color}`,
          marginBottom: 8,
        }}>
          {keyItem.name}
        </div>
        <p style={{ color: '#999', fontSize: 12, lineHeight: 1.7, margin: 0, fontFamily: "'Exo 2', sans-serif" }}>
          {keyItem.description}
        </p>
      </div>

      {/* Price */}
      <div style={{ padding: '20px 24px', textAlign: 'center', borderBottom: `1px solid ${keyItem.color}22` }}>
        <div style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 24,
          color: keyItem.color,
          textShadow: `0 0 15px ${keyItem.color}`,
        }}>
          {CURRENCY_SYMBOLS[currency]}{keyItem.prices[currency]}
        </div>
        <div style={{ color: '#666', fontSize: 11, marginTop: 4 }}>per key</div>
      </div>

      {/* Rewards */}
      <div style={{ padding: '20px 24px', flex: 1 }}>
        <div style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 12, color: '#888', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 }}>
          Possible Rewards
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {keyItem.rewards.map((r, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#ccc', fontFamily: "'Exo 2', sans-serif" }}>
              <span style={{ color: keyItem.color }}>◆</span>
              {r}
            </li>
          ))}
        </ul>
      </div>

      {/* Buy Button */}
      <div style={{ padding: '20px 24px' }}>
        <button
          onClick={() => onBuy(keyItem)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 12,
            border: `2px solid ${keyItem.color}`,
            background: hovered ? keyItem.color : 'transparent',
            color: hovered ? '#000' : keyItem.color,
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 10,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: hovered ? `0 0 25px ${keyItem.color}` : 'none',
            letterSpacing: 1,
          }}
        >
          BUY KEY →
        </button>
      </div>
    </div>
  );
}

export default function Store() {
  const [currency, setCurrency] = useState('usd');
  const [tab, setTab] = useState('ranks');
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  const handleBuy = (item) => {
    // Store selected item and redirect to chat
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const chatData = {
      sessionId,
      item: { id: item.id, name: item.name, type: item.id in RANKS.reduce((a, r) => ({ ...a, [r.id]: true }), {}) ? 'rank' : 'key', price: item.prices },
      messages: [],
      createdAt: Date.now(),
      status: 'pending',
      username: '',
    };
    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('shockbyte_chats') || '[]');
    existing.push(chatData);
    localStorage.setItem('shockbyte_chats', JSON.stringify(existing));
    localStorage.setItem('shockbyte_current_session', sessionId);
    navigate(`/chat/${sessionId}?item=${item.id}&name=${encodeURIComponent(item.name)}`);
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', padding: '40px 24px' }}>
      {/* Notification */}
      {notification && (
        <div className="notif-slide" style={{
          position: 'fixed', top: 90, right: 24, zIndex: 1000,
          background: 'rgba(0,255,136,0.15)',
          border: '1px solid #00ff88',
          borderRadius: 12, padding: '14px 20px',
          color: '#00ff88', fontFamily: "'Exo 2', sans-serif",
          fontWeight: 700, boxShadow: '0 0 20px rgba(0,255,136,0.3)',
          maxWidth: 300,
        }}>
          {notification}
        </div>
      )}

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 50 }} className="animate-slide-up">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)',
            borderRadius: 30, padding: '6px 20px', marginBottom: 20,
            fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 12,
            color: '#00ff88', letterSpacing: 3, textTransform: 'uppercase',
          }}>
            🛒 ShockByte MC Store
          </div>
          <h1 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 'clamp(18px, 4vw, 36px)',
            margin: '0 0 16px 0',
            background: 'linear-gradient(135deg, #fff 0%, #00ff88 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Rank & Key Shop
          </h1>
          <p style={{ color: '#888', fontSize: 15, maxWidth: 500, margin: '0 auto 8px' }}>
            Purchase a rank or crate key to unlock exclusive perks. After clicking Buy, you'll be connected to an admin via live chat to complete your order.
          </p>
          <p style={{ color: '#00ff88', fontSize: 12, fontFamily: "'Exo 2', sans-serif", opacity: 0.8 }}>
            ⚡ All purchases processed manually via secure admin chat
          </p>
        </div>

        {/* Currency selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {Object.entries(CURRENCY_LABELS).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCurrency(key)}
              style={{
                padding: '10px 22px', borderRadius: 10,
                fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 13,
                cursor: 'pointer', transition: 'all 0.2s',
                background: currency === key ? 'rgba(0,255,136,0.2)' : 'rgba(255,255,255,0.05)',
                border: `2px solid ${currency === key ? '#00ff88' : 'rgba(255,255,255,0.1)'}`,
                color: currency === key ? '#00ff88' : '#888',
                boxShadow: currency === key ? '0 0 15px rgba(0,255,136,0.3)' : 'none',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 50 }}>
          {[
            { key: 'ranks', label: '🏅 Ranks', count: RANKS.length },
            { key: 'keys', label: '🗝️ Crate Keys', count: KEYS.length },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: '12px 32px', borderRadius: 12,
                fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 15,
                cursor: 'pointer', transition: 'all 0.3s',
                background: tab === t.key
                  ? 'linear-gradient(135deg, rgba(0,255,136,0.2), rgba(0,200,100,0.1))'
                  : 'rgba(255,255,255,0.05)',
                border: `2px solid ${tab === t.key ? '#00ff88' : 'rgba(255,255,255,0.1)'}`,
                color: tab === t.key ? '#00ff88' : '#888',
                boxShadow: tab === t.key ? '0 0 20px rgba(0,255,136,0.3)' : 'none',
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              {t.label}
              <span style={{
                background: tab === t.key ? '#00ff88' : 'rgba(255,255,255,0.1)',
                color: tab === t.key ? '#000' : '#666',
                borderRadius: 20, padding: '2px 8px', fontSize: 12, fontWeight: 800,
              }}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* RANKS GRID */}
        {tab === 'ranks' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 24,
            marginBottom: 60,
          }}>
            {RANKS.map((rank, i) => (
              <RevealCard key={rank.id} delay={i * 100}>
                <RankCard rank={rank} currency={currency} onBuy={handleBuy} />
              </RevealCard>
            ))}
          </div>
        )}

        {/* KEYS GRID */}
        {tab === 'keys' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 24,
            maxWidth: 800,
            margin: '0 auto 60px',
          }}>
            {KEYS.map((key, i) => (
              <RevealCard key={key.id} delay={i * 150}>
                <KeyCard keyItem={key} currency={currency} onBuy={handleBuy} />
              </RevealCard>
            ))}
          </div>
        )}

        {/* How it works */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <RevealCard>
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(0,255,136,0.15)',
              borderRadius: 24, padding: '40px 32px',
              maxWidth: 800, margin: '0 auto',
            }}>
              <h3 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 14, color: '#00ff88', margin: '0 0 30px 0' }}>
                How to Purchase
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
                {[
                  { step: '01', icon: '🛒', title: 'Select a Rank', desc: 'Choose the rank or key you want and click Buy Now.' },
                  { step: '02', icon: '💬', title: 'Live Admin Chat', desc: 'You\'ll be connected to an admin who will guide your purchase.' },
                  { step: '03', icon: '💸', title: 'Payment Info', desc: 'Admin will provide secure payment instructions.' },
                  { step: '04', icon: '⚡', title: 'Rank Applied', desc: 'Your rank is applied to your Minecraft account instantly!' },
                ].map((s) => (
                  <div key={s.step} style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 8, color: '#00ff8844', marginBottom: 8 }}>{s.step}</div>
                    <div style={{ fontSize: 30, marginBottom: 10 }}>{s.icon}</div>
                    <div style={{ fontWeight: 700, color: '#fff', fontSize: 14, fontFamily: "'Exo 2', sans-serif", marginBottom: 6 }}>{s.title}</div>
                    <div style={{ color: '#777', fontSize: 12, lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </RevealCard>
        </div>
      </div>
    </div>
  );
}
