import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';

function getChats() {
  return JSON.parse(localStorage.getItem('shockbyte_chats') || '[]');
}
function saveChats(chats) {
  localStorage.setItem('shockbyte_chats', JSON.stringify(chats));
}
function getChat(sessionId) {
  return getChats().find(c => c.sessionId === sessionId) || null;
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

export default function Chat() {
  const { sessionId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const itemName = searchParams.get('name') || 'Item';
  const itemId = searchParams.get('item') || '';

  const [chat, setChat] = useState(null);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [usernameSet, setUsernameSet] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Poll for updates (simulates real-time via localStorage)
  useEffect(() => {
    const load = () => {
      const c = getChat(sessionId);
      if (c) setChat({ ...c });
    };
    load();
    const interval = setInterval(load, 1000);
    return () => clearInterval(interval);
  }, [sessionId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  const handleSetUsername = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    updateChat(sessionId, c => ({ ...c, username: username.trim(), status: 'active' }));
    setUsernameSet(true);

    // Auto admin welcome message after 1.5s
    setTimeout(() => {
      updateChat(sessionId, c => ({
        ...c,
        messages: [...(c.messages || []), {
          id: Date.now(),
          sender: 'admin',
          text: `👋 Welcome to ShockByte MC! I'm an admin here to help you purchase **${itemName}**. Please confirm your Minecraft username and which payment method you prefer (eSewa, PhonePe, PayPal, Bank Transfer, or UPI).`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }],
        adminOnline: true,
      }));
    }, 1500);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !chat) return;

    const msg = {
      id: Date.now(),
      sender: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    updateChat(sessionId, c => ({ ...c, messages: [...(c.messages || []), msg], lastActivity: Date.now() }));
    setInput('');
    setIsTyping(false);

    // Simulate admin typing indicator
    setTimeout(() => {
      updateChat(sessionId, c => ({ ...c, adminTyping: true }));
      setIsTyping(true);
    }, 800);
    setTimeout(() => {
      updateChat(sessionId, c => ({ ...c, adminTyping: false }));
      setIsTyping(false);
    }, 3000);
  };

  // Rank colors
  const rankColors = {
    elite: '#00aa00', champion: '#ffaa00', master: '#55ffff',
    noble: '#ffffff', custom: '#ff55ff', exotic: '#ffdd00', shadow: '#aa00ff',
  };
  const itemColor = rankColors[itemId] || '#00ff88';

  if (!chat) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', color: '#888' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>⏳</div>
          <p style={{ fontFamily: "'Exo 2', sans-serif" }}>Loading chat session...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: 'relative', zIndex: 1,
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: 700 }}>

        {/* Username setup screen */}
        {!usernameSet && !chat.username && (
          <div className="animate-bounce-in" style={{
            background: 'rgba(10,10,15,0.95)',
            border: `2px solid ${itemColor}`,
            borderRadius: 24,
            padding: '48px 40px',
            textAlign: 'center',
            boxShadow: `0 0 40px ${itemColor}33`,
          }}>
            <div style={{ fontSize: 56, marginBottom: 20 }}>🛒</div>
            <h2 style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 14, color: itemColor,
              textShadow: `0 0 15px ${itemColor}`,
              margin: '0 0 12px 0',
            }}>
              Purchase: {itemName}
            </h2>
            <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.7, marginBottom: 32, fontFamily: "'Exo 2', sans-serif" }}>
              You'll be connected to a live admin who will process your order. Please enter your <strong style={{ color: '#fff' }}>Minecraft username</strong> to begin.
            </p>

            <form onSubmit={handleSetUsername} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Your Minecraft Username"
                maxLength={30}
                style={{
                  width: '100%', maxWidth: 340,
                  padding: '14px 18px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.05)',
                  border: `2px solid ${itemColor}44`,
                  color: '#fff', fontSize: 16,
                  fontFamily: "'Exo 2', sans-serif",
                  outline: 'none',
                  transition: 'all 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = itemColor}
                onBlur={e => e.target.style.borderColor = `${itemColor}44`}
              />
              <button
                type="submit"
                style={{
                  padding: '14px 40px', borderRadius: 12,
                  background: `linear-gradient(135deg, ${itemColor}, ${itemColor}bb)`,
                  border: 'none', color: '#000',
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: 10, fontWeight: 700,
                  cursor: 'pointer', letterSpacing: 1,
                  boxShadow: `0 0 20px ${itemColor}55`,
                  transition: 'all 0.2s',
                }}
              >
                START CHAT →
              </button>
            </form>

            <div style={{ marginTop: 24, padding: '12px 20px', borderRadius: 10, background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.15)' }}>
              <p style={{ color: '#555', fontSize: 11, margin: 0, fontFamily: "'Exo 2', sans-serif" }}>
                🔒 Your chat is private and secure. Only you and the admin can see this conversation.
              </p>
            </div>
          </div>
        )}

        {/* Chat interface */}
        {(usernameSet || chat.username) && (
          <div className="animate-slide-up" style={{
            background: 'rgba(10,10,15,0.97)',
            border: `2px solid ${itemColor}44`,
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: `0 0 40px ${itemColor}22, 0 20px 60px rgba(0,0,0,0.5)`,
            display: 'flex', flexDirection: 'column',
            height: '80vh', minHeight: 500,
          }}>
            {/* Chat header */}
            <div style={{
              padding: '16px 24px',
              borderBottom: `1px solid ${itemColor}22`,
              background: `linear-gradient(135deg, rgba(10,10,15,0.9), rgba(20,20,30,0.9))`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${itemColor}, ${itemColor}77)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, boxShadow: `0 0 12px ${itemColor}55`,
                }}>
                  🛡
                </div>
                <div>
                  <div style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 15, color: '#fff' }}>
                    ShockByte Admin
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: chat.adminOnline ? '#00ff88' : '#666',
                      boxShadow: chat.adminOnline ? '0 0 6px #00ff88' : 'none',
                    }} />
                    <span style={{ fontSize: 11, color: chat.adminOnline ? '#00ff88' : '#666', fontFamily: "'Exo 2', sans-serif" }}>
                      {chat.adminOnline ? 'Online' : 'Connecting...'}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  background: `${itemColor}22`, border: `1px solid ${itemColor}44`,
                  borderRadius: 10, padding: '4px 12px',
                  fontFamily: "'Press Start 2P', monospace", fontSize: 8,
                  color: itemColor,
                }}>
                  {itemName}
                </div>
                <div style={{ fontSize: 10, color: '#555', marginTop: 4, fontFamily: "'Exo 2', sans-serif" }}>
                  🔒 Private & Secure
                </div>
              </div>
            </div>

            {/* Messages area */}
            <div
              className="chat-scroll"
              style={{
                flex: 1, overflowY: 'auto',
                padding: '20px',
                display: 'flex', flexDirection: 'column', gap: 12,
              }}
            >
              {/* System message */}
              <div style={{ textAlign: 'center', margin: '0 0 8px' }}>
                <span style={{
                  background: 'rgba(0,255,136,0.08)',
                  border: '1px solid rgba(0,255,136,0.15)',
                  borderRadius: 20, padding: '6px 16px',
                  fontSize: 11, color: '#666',
                  fontFamily: "'Exo 2', sans-serif",
                }}>
                  🔒 Chat started — Purchase: {itemName} | User: {chat.username || username}
                </span>
              </div>

              {(chat.messages || []).map((msg) => (
                <div
                  key={msg.id}
                  className="chat-bubble-anim"
                  style={{
                    display: 'flex',
                    flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                    alignItems: 'flex-end',
                    gap: 10,
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    background: msg.sender === 'admin'
                      ? `linear-gradient(135deg, ${itemColor}, ${itemColor}77)`
                      : 'linear-gradient(135deg, #444, #222)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14,
                  }}>
                    {msg.sender === 'admin' ? '🛡' : '👤'}
                  </div>

                  <div style={{ maxWidth: '70%', display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                    <div style={{
                      background: msg.sender === 'admin'
                        ? `rgba(${itemColor === '#55ffff' ? '85,255,255' : itemColor === '#00aa00' ? '0,170,0' : itemColor === '#ffaa00' ? '255,170,0' : itemColor === '#ffffff' ? '200,200,200' : itemColor === '#ff55ff' ? '255,85,255' : itemColor === '#ffdd00' ? '255,221,0' : '170,0,255'},0.12)`
                        : 'rgba(255,255,255,0.08)',
                      border: `1px solid ${msg.sender === 'admin' ? itemColor + '33' : 'rgba(255,255,255,0.1)'}`,
                      borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      padding: '12px 16px',
                      color: '#e0e0e0',
                      fontSize: 14, lineHeight: 1.6,
                      fontFamily: "'Exo 2', sans-serif",
                      wordBreak: 'break-word',
                    }}>
                      {msg.text.split('**').map((part, i) =>
                        i % 2 === 1 ? <strong key={i} style={{ color: itemColor }}>{part}</strong> : part
                      )}
                    </div>
                    <div style={{ fontSize: 10, color: '#444', marginTop: 4, fontFamily: "'Exo 2', sans-serif" }}>
                      {msg.sender === 'admin' ? 'Admin' : (chat.username || username)} · {msg.time}
                    </div>
                  </div>
                </div>
              ))}

              {/* Admin typing indicator */}
              {(chat.adminTyping || isTyping) && (
                <div className="chat-bubble-anim" style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${itemColor}, ${itemColor}77)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🛡</div>
                  <div style={{
                    background: `rgba(0,255,136,0.08)`,
                    border: '1px solid rgba(0,255,136,0.2)',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '14px 20px',
                    display: 'flex', gap: 5, alignItems: 'center',
                  }}>
                    {[0, 0.2, 0.4].map((d, i) => (
                      <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: itemColor, animation: `twinkle 1s ease-in-out ${d}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input area */}
            <div style={{
              padding: '16px 20px',
              borderTop: `1px solid ${itemColor}22`,
              background: 'rgba(0,0,0,0.3)',
            }}>
              <form onSubmit={sendMessage} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Type your message..."
                  style={{
                    flex: 1, padding: '12px 18px', borderRadius: 12,
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${itemColor}33`,
                    color: '#fff', fontSize: 14,
                    fontFamily: "'Exo 2', sans-serif",
                    outline: 'none', transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = itemColor}
                  onBlur={e => e.target.style.borderColor = `${itemColor}33`}
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: input.trim() ? `linear-gradient(135deg, ${itemColor}, ${itemColor}bb)` : 'rgba(255,255,255,0.05)',
                    border: 'none',
                    color: input.trim() ? '#000' : '#444',
                    fontSize: 20, cursor: input.trim() ? 'pointer' : 'not-allowed',
                    transition: 'all 0.2s', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  ➤
                </button>
              </form>
              <div style={{ fontSize: 10, color: '#333', marginTop: 8, textAlign: 'center', fontFamily: "'Exo 2', sans-serif" }}>
                🔒 Messages are private. Only you and ShockByte admins can see this chat.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
