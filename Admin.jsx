import { useState, useEffect, useRef } from 'react';

const ADMIN_PASSWORD = 'shockbyte_admin_2024';

function getChats() {
  return JSON.parse(localStorage.getItem('shockbyte_chats') || '[]');
}
function saveChats(chats) {
  localStorage.setItem('shockbyte_chats', JSON.stringify(chats));
}
function updateChat(sessionId, updater) {
  const chats = getChats();
  const idx = chats.findIndex(c => c.sessionId === sessionId);
  if (idx !== -1) {
    chats[idx] = updater(chats[idx]);
    saveChats(chats);
    return chats[idx];
  }
  return null;
}

const rankColors = {
  elite: '#00aa00', champion: '#ffaa00', master: '#55ffff',
  noble: '#ffffff', custom: '#ff55ff', exotic: '#ffdd00', shadow: '#aa00ff',
};

function timeAgo(ms) {
  if (!ms) return '';
  const diff = Date.now() - ms;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return `${Math.floor(diff / 3600000)}h ago`;
}

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('shockbyte_admin_auth') === '1');
  const [password, setPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [chats, setChats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState('');
  const [filter, setFilter] = useState('all');
  const [notification, setNotification] = useState(null);
  const bottomRef = useRef(null);

  // Poll chats every second
  useEffect(() => {
    if (!authed) return;
    const load = () => {
      const all = getChats();
      setChats(all.sort((a, b) => (b.lastActivity || b.createdAt || 0) - (a.lastActivity || a.createdAt || 0)));
      // Refresh selected chat
      if (selected) {
        const updated = all.find(c => c.sessionId === selected.sessionId);
        if (updated) setSelected({ ...updated });
      }
    };
    load();
    const interval = setInterval(load, 1000);
    return () => clearInterval(interval);
  }, [authed, selected?.sessionId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected?.messages]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('shockbyte_admin_auth', '1');
      setAuthed(true);
    } else {
      setPwError('Incorrect password. Try again.');
      setTimeout(() => setPwError(''), 3000);
    }
  };

  const sendAdminReply = (e) => {
    e.preventDefault();
    if (!reply.trim() || !selected) return;
    const msg = {
      id: Date.now(),
      sender: 'admin',
      text: reply.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    updateChat(selected.sessionId, c => ({
      ...c,
      messages: [...(c.messages || []), msg],
      adminOnline: true,
      adminTyping: false,
      lastActivity: Date.now(),
    }));
    setReply('');
    setNotification('✓ Message sent');
    setTimeout(() => setNotification(null), 2000);
  };

  const markResolved = (sessionId) => {
    updateChat(sessionId, c => ({ ...c, status: 'resolved' }));
    if (selected?.sessionId === sessionId) setSelected(s => ({ ...s, status: 'resolved' }));
  };

  const quickReplies = [
    'Hi! I\'m an admin. How can I help you with your purchase today?',
    'Please share your Minecraft username so I can process your order.',
    'Payment can be made via eSewa, PhonePe, PayPal, UPI, or Bank Transfer. Which do you prefer?',
    'Your rank has been applied! Relog to see your new perks. Enjoy! ⚡',
    'Thank you for your purchase! Please join our Discord for support: discord.gg/q7xQxAPVw',
    'We\'ll apply your rank within 5–10 minutes of payment confirmation.',
  ];

  const filteredChats = chats.filter(c => {
    if (filter === 'all') return true;
    if (filter === 'active') return c.status === 'active' || c.status === 'pending';
    if (filter === 'resolved') return c.status === 'resolved';
    return true;
  });

  const unreadCount = chats.filter(c => c.status !== 'resolved').length;

  // ── LOGIN SCREEN ──
  if (!authed) {
    return (
      <div style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}>
        <div className="animate-bounce-in" style={{
          background: 'rgba(10,10,15,0.97)',
          border: '2px solid rgba(255,50,50,0.4)',
          borderRadius: 24, padding: '48px 40px',
          maxWidth: 420, width: '100%', textAlign: 'center',
          boxShadow: '0 0 40px rgba(255,50,50,0.15)',
        }}>
          <div style={{ fontSize: 56, marginBottom: 20 }}>🛡</div>
          <h2 style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 14, color: '#ff5555',
            textShadow: '0 0 15px rgba(255,85,85,0.6)',
            margin: '0 0 8px 0',
          }}>
            Admin Panel
          </h2>
          <p style={{ color: '#666', fontSize: 13, marginBottom: 32, fontFamily: "'Exo 2', sans-serif" }}>
            ShockByte MC — Staff Only Access
          </p>

          {pwError && (
            <div style={{
              background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.3)',
              borderRadius: 10, padding: '10px 16px', marginBottom: 20,
              color: '#ff5555', fontSize: 13, fontFamily: "'Exo 2', sans-serif",
            }}>
              ⚠ {pwError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Admin Password"
              style={{
                padding: '14px 18px', borderRadius: 12,
                background: 'rgba(255,255,255,0.05)',
                border: '2px solid rgba(255,50,50,0.3)',
                color: '#fff', fontSize: 15,
                fontFamily: "'Exo 2', sans-serif",
                outline: 'none', textAlign: 'center',
                letterSpacing: 3,
              }}
              onFocus={e => e.target.style.borderColor = '#ff5555'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,50,50,0.3)'}
            />
            <button
              type="submit"
              style={{
                padding: '14px', borderRadius: 12,
                background: 'linear-gradient(135deg, #ff5555, #cc2222)',
                border: 'none', color: '#fff',
                fontFamily: "'Press Start 2P', monospace",
                fontSize: 10, fontWeight: 700,
                cursor: 'pointer', letterSpacing: 1,
                boxShadow: '0 0 20px rgba(255,50,50,0.4)',
              }}
            >
              ACCESS PANEL →
            </button>
          </form>

          <p style={{ color: '#333', fontSize: 11, marginTop: 24, fontFamily: "'Exo 2', sans-serif" }}>
            Unauthorized access is prohibited.
          </p>
        </div>
      </div>
    );
  }

  // ── ADMIN DASHBOARD ──
  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', padding: '24px' }}>
      {/* Notification toast */}
      {notification && (
        <div style={{
          position: 'fixed', top: 90, right: 24, zIndex: 9999,
          background: 'rgba(0,255,136,0.15)', border: '1px solid #00ff88',
          borderRadius: 10, padding: '10px 18px',
          color: '#00ff88', fontFamily: "'Exo 2', sans-serif", fontWeight: 700,
          boxShadow: '0 0 15px rgba(0,255,136,0.3)',
        }}>
          {notification}
        </div>
      )}

      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 28, flexWrap: 'wrap', gap: 12,
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 'clamp(12px, 2vw, 20px)',
              color: '#ff5555', margin: '0 0 8px 0',
              textShadow: '0 0 15px rgba(255,85,85,0.5)',
            }}>
              🛡 Admin Panel
            </h1>
            <p style={{ color: '#666', fontSize: 13, margin: 0, fontFamily: "'Exo 2', sans-serif" }}>
              ShockByte MC — Purchase Chat Management
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{
              background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.3)',
              borderRadius: 10, padding: '8px 16px',
              fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 13,
              color: '#ff5555', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5555', display: 'inline-block', animation: 'twinkle 1s ease-in-out infinite' }} />
              {unreadCount} Active
            </div>
            <button
              onClick={() => { sessionStorage.removeItem('shockbyte_admin_auth'); setAuthed(false); }}
              style={{
                padding: '8px 16px', borderRadius: 10,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                color: '#888', fontSize: 12, cursor: 'pointer',
                fontFamily: "'Exo 2', sans-serif",
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 12, marginBottom: 28,
        }}>
          {[
            { label: 'Total Chats', value: chats.length, color: '#00ff88' },
            { label: 'Active / Pending', value: chats.filter(c => c.status !== 'resolved').length, color: '#ffaa00' },
            { label: 'Resolved', value: chats.filter(c => c.status === 'resolved').length, color: '#55ffff' },
            { label: 'Today', value: chats.filter(c => new Date(c.createdAt).toDateString() === new Date().toDateString()).length, color: '#ff55ff' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)', border: `1px solid ${s.color}22`,
              borderRadius: 14, padding: '16px 20px',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}>
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 18, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: '#666', fontFamily: "'Exo 2', sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, minHeight: '60vh' }}>

          {/* LEFT — Chat list */}
          <div style={{
            background: 'rgba(10,10,15,0.95)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column',
          }}>
            {/* Filter tabs */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 6 }}>
              {['all', 'active', 'resolved'].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  flex: 1, padding: '7px 4px', borderRadius: 8, border: 'none',
                  background: filter === f ? 'rgba(255,50,50,0.15)' : 'transparent',
                  color: filter === f ? '#ff5555' : '#666',
                  fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 11,
                  cursor: 'pointer', textTransform: 'capitalize',
                  borderBottom: filter === f ? '2px solid #ff5555' : '2px solid transparent',
                }}>
                  {f}
                </button>
              ))}
            </div>

            {/* Chat items */}
            <div className="chat-scroll" style={{ flex: 1, overflowY: 'auto' }}>
              {filteredChats.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center', color: '#444' }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>💬</div>
                  <p style={{ fontSize: 12, fontFamily: "'Exo 2', sans-serif" }}>No chats yet</p>
                </div>
              ) : (
                filteredChats.map(c => {
                  const itemId = c.item?.id || '';
                  const color = rankColors[itemId] || '#00ff88';
                  const isActive = selected?.sessionId === c.sessionId;
                  const lastMsg = c.messages?.slice(-1)[0];
                  const hasUnread = c.status !== 'resolved';
                  return (
                    <div
                      key={c.sessionId}
                      onClick={() => setSelected({ ...c })}
                      style={{
                        padding: '14px 16px',
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                        cursor: 'pointer',
                        background: isActive ? 'rgba(255,50,50,0.08)' : 'transparent',
                        borderLeft: isActive ? '3px solid #ff5555' : '3px solid transparent',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {hasUnread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5555', boxShadow: '0 0 6px #ff5555', flexShrink: 0 }} />}
                          <span style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 700, fontSize: 13, color: '#ddd' }}>
                            {c.username || 'Anonymous'}
                          </span>
                        </div>
                        <span style={{
                          background: `${color}22`, border: `1px solid ${color}44`,
                          borderRadius: 8, padding: '2px 7px',
                          fontFamily: "'Press Start 2P', monospace", fontSize: 6,
                          color,
                        }}>
                          {c.item?.name || '?'}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#555', fontFamily: "'Exo 2', sans-serif", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {lastMsg ? `${lastMsg.sender === 'admin' ? '🛡 You: ' : '👤 '}${lastMsg.text}` : 'Chat started...'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                        <span style={{ fontSize: 10, color: '#333', fontFamily: "'Exo 2', sans-serif" }}>
                          {timeAgo(c.lastActivity || c.createdAt)}
                        </span>
                        <span style={{
                          fontSize: 9, fontFamily: "'Exo 2', sans-serif", fontWeight: 700,
                          color: c.status === 'resolved' ? '#555' : '#ffaa00',
                        }}>
                          {c.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT — Chat window */}
          <div style={{
            background: 'rgba(10,10,15,0.95)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column',
          }}>
            {!selected ? (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, color: '#444' }}>
                <div style={{ fontSize: 48 }}>💬</div>
                <p style={{ fontFamily: "'Exo 2', sans-serif", fontSize: 14 }}>Select a chat to respond</p>
              </div>
            ) : (
              <>
                {/* Chat header */}
                {(() => {
                  const itemId = selected.item?.id || '';
                  const color = rankColors[itemId] || '#00ff88';
                  return (
                    <div style={{
                      padding: '16px 24px',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: '50%',
                          background: 'linear-gradient(135deg, #555, #333)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                        }}>
                          👤
                        </div>
                        <div>
                          <div style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, color: '#fff', fontSize: 15 }}>
                            {selected.username || 'Anonymous'}
                          </div>
                          <div style={{ fontSize: 11, color: '#666', fontFamily: "'Exo 2', sans-serif" }}>
                            Wants to buy: <span style={{ color, fontWeight: 700 }}>{selected.item?.name}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {selected.status !== 'resolved' && (
                          <button
                            onClick={() => markResolved(selected.sessionId)}
                            style={{
                              padding: '8px 16px', borderRadius: 10,
                              background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)',
                              color: '#00ff88', fontSize: 12, cursor: 'pointer',
                              fontFamily: "'Exo 2', sans-serif", fontWeight: 700,
                            }}
                          >
                            ✓ Mark Resolved
                          </button>
                        )}
                        <span style={{
                          padding: '8px 14px', borderRadius: 10,
                          background: selected.status === 'resolved' ? 'rgba(100,100,100,0.1)' : 'rgba(255,170,0,0.1)',
                          border: `1px solid ${selected.status === 'resolved' ? 'rgba(100,100,100,0.3)' : 'rgba(255,170,0,0.3)'}`,
                          color: selected.status === 'resolved' ? '#666' : '#ffaa00',
                          fontSize: 11, fontFamily: "'Exo 2', sans-serif", fontWeight: 700,
                        }}>
                          {selected.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {/* Messages */}
                {(() => {
                  const itemId = selected.item?.id || '';
                  const color = rankColors[itemId] || '#00ff88';
                  return (
                    <>
                      <div className="chat-scroll" style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ textAlign: 'center', marginBottom: 8 }}>
                          <span style={{
                            background: 'rgba(255,50,50,0.08)', border: '1px solid rgba(255,50,50,0.15)',
                            borderRadius: 20, padding: '6px 16px',
                            fontSize: 11, color: '#555', fontFamily: "'Exo 2', sans-serif",
                          }}>
                            🛡 Admin View — Session: {selected.sessionId?.slice(-12)} | User: {selected.username || 'Anonymous'}
                          </span>
                        </div>

                        {(selected.messages || []).length === 0 && (
                          <div style={{ textAlign: 'center', color: '#444', padding: 20 }}>
                            <p style={{ fontFamily: "'Exo 2', sans-serif", fontSize: 12 }}>No messages yet. The user is connected.</p>
                          </div>
                        )}

                        {(selected.messages || []).map(msg => (
                          <div key={msg.id} className="chat-bubble-anim" style={{
                            display: 'flex',
                            flexDirection: msg.sender === 'admin' ? 'row-reverse' : 'row',
                            alignItems: 'flex-end', gap: 10,
                          }}>
                            <div style={{
                              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                              background: msg.sender === 'admin'
                                ? 'linear-gradient(135deg, #ff5555, #cc2222)'
                                : `linear-gradient(135deg, ${color}, ${color}77)`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                            }}>
                              {msg.sender === 'admin' ? '🛡' : '👤'}
                            </div>
                            <div style={{ maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'admin' ? 'flex-end' : 'flex-start' }}>
                              <div style={{
                                background: msg.sender === 'admin' ? 'rgba(255,50,50,0.12)' : 'rgba(255,255,255,0.06)',
                                border: `1px solid ${msg.sender === 'admin' ? 'rgba(255,50,50,0.3)' : 'rgba(255,255,255,0.1)'}`,
                                borderRadius: msg.sender === 'admin' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                padding: '12px 16px',
                                color: '#e0e0e0', fontSize: 14, lineHeight: 1.6,
                                fontFamily: "'Exo 2', sans-serif",
                              }}>
                                {msg.text.split('**').map((p, i) => i % 2 === 1 ? <strong key={i} style={{ color }}>{p}</strong> : p)}
                              </div>
                              <div style={{ fontSize: 10, color: '#444', marginTop: 4, fontFamily: "'Exo 2', sans-serif" }}>
                                {msg.sender === 'admin' ? '🛡 Admin' : `👤 ${selected.username}`} · {msg.time}
                              </div>
                            </div>
                          </div>
                        ))}
                        <div ref={bottomRef} />
                      </div>

                      {/* Quick replies */}
                      <div style={{ padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                        <div style={{ fontSize: 10, color: '#444', marginBottom: 8, fontFamily: "'Exo 2', sans-serif", letterSpacing: 1 }}>
                          QUICK REPLIES:
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {quickReplies.map((q, i) => (
                            <button key={i} onClick={() => setReply(q)} style={{
                              background: 'rgba(255,50,50,0.08)', border: '1px solid rgba(255,50,50,0.2)',
                              borderRadius: 8, padding: '4px 10px',
                              color: '#ff9999', fontSize: 10, cursor: 'pointer',
                              fontFamily: "'Exo 2', sans-serif",
                              maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                              transition: 'all 0.2s',
                            }}
                              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,50,50,0.15)'}
                              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,50,50,0.08)'}
                              title={q}
                            >
                              {q.slice(0, 30)}{q.length > 30 ? '...' : ''}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Reply input */}
                      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(0,0,0,0.2)' }}>
                        <form onSubmit={sendAdminReply} style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                          <textarea
                            value={reply}
                            onChange={e => setReply(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAdminReply(e); } }}
                            placeholder="Type admin reply... (Enter to send)"
                            rows={2}
                            style={{
                              flex: 1, padding: '12px 16px', borderRadius: 12,
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,50,50,0.3)',
                              color: '#fff', fontSize: 14, resize: 'none',
                              fontFamily: "'Exo 2', sans-serif",
                              outline: 'none',
                            }}
                            onFocus={e => e.target.style.borderColor = '#ff5555'}
                            onBlur={e => e.target.style.borderColor = 'rgba(255,50,50,0.3)'}
                          />
                          <button type="submit" disabled={!reply.trim()} style={{
                            padding: '12px 20px', borderRadius: 12,
                            background: reply.trim() ? 'linear-gradient(135deg, #ff5555, #cc2222)' : 'rgba(255,255,255,0.05)',
                            border: 'none', color: reply.trim() ? '#fff' : '#444',
                            fontFamily: "'Exo 2', sans-serif", fontWeight: 800,
                            cursor: reply.trim() ? 'pointer' : 'not-allowed', fontSize: 13,
                            boxShadow: reply.trim() ? '0 0 15px rgba(255,50,50,0.4)' : 'none',
                            transition: 'all 0.2s', height: 56,
                          }}>
                            Send ➤
                          </button>
                        </form>
                      </div>
                    </>
                  );
                })()}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
