import { useMemo } from 'react';

// SVG Minecraft blocks rendered as colored pixel art
const BlockTypes = {
  grass: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="5" fill="#5D8A3C"/>
      <rect y="5" width="16" height="11" fill="#8B5E3C"/>
      <rect width="16" height="1" fill="#6AAF45" opacity="0.6"/>
    </svg>
  ),
  diamond: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#1EB5D3"/>
      <rect x="4" y="4" width="3" height="3" fill="#6DFFFF" opacity="0.8"/>
      <rect x="2" y="2" width="2" height="2" fill="#6DFFFF" opacity="0.4"/>
      <rect x="9" y="9" width="4" height="4" fill="#0A8AA3" opacity="0.6"/>
    </svg>
  ),
  gold: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#FAAE10"/>
      <rect x="3" y="3" width="4" height="4" fill="#FFD94A" opacity="0.8"/>
      <rect x="9" y="8" width="4" height="4" fill="#C88000" opacity="0.7"/>
      <rect x="1" y="1" width="2" height="2" fill="#FFE97A" opacity="0.6"/>
    </svg>
  ),
  stone: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#8A8A8A"/>
      <rect x="2" y="2" width="5" height="4" fill="#9E9E9E"/>
      <rect x="8" y="6" width="6" height="5" fill="#767676"/>
      <rect x="3" y="10" width="4" height="4" fill="#9A9A9A"/>
    </svg>
  ),
  tnt: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="5" fill="#CC2222"/>
      <rect y="5" width="16" height="6" fill="#F5F5F5"/>
      <rect y="11" width="16" height="5" fill="#CC2222"/>
      <rect x="3" y="6" width="10" height="4" fill="#808080"/>
      <text x="1" y="10" fontSize="5" fill="#CC2222" fontFamily="monospace" fontWeight="bold">TNT</text>
    </svg>
  ),
  emerald: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#17B550"/>
      <rect x="4" y="3" width="3" height="4" fill="#5FFF8A" opacity="0.9"/>
      <rect x="9" y="8" width="4" height="4" fill="#0A7A30" opacity="0.7"/>
      <rect x="2" y="10" width="3" height="3" fill="#40CC66" opacity="0.5"/>
    </svg>
  ),
  obsidian: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#1A0A2E"/>
      <rect x="3" y="3" width="4" height="4" fill="#6620A0" opacity="0.6"/>
      <rect x="9" y="7" width="5" height="5" fill="#3310A0" opacity="0.4"/>
      <rect x="1" y="10" width="3" height="3" fill="#8830C0" opacity="0.3"/>
    </svg>
  ),
  netherrack: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#7A2020"/>
      <rect x="3" y="3" width="5" height="4" fill="#9A3535"/>
      <rect x="9" y="7" width="4" height="5" fill="#5A1515"/>
      <rect x="2" y="11" width="4" height="3" fill="#8A2A2A"/>
    </svg>
  ),
  creeper: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#4CAF50" opacity="0.9"/>
      <rect x="3" y="4" width="4" height="4" fill="#1B1B1B"/>
      <rect x="9" y="4" width="4" height="4" fill="#1B1B1B"/>
      <rect x="5" y="9" width="6" height="2" fill="#1B1B1B"/>
      <rect x="5" y="11" width="2" height="2" fill="#1B1B1B"/>
      <rect x="9" y="11" width="2" height="2" fill="#1B1B1B"/>
    </svg>
  ),
  lapis: (
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{imageRendering:'pixelated'}}>
      <rect width="16" height="16" fill="#1A3BB5"/>
      <rect x="4" y="4" width="4" height="4" fill="#4488FF" opacity="0.7"/>
      <rect x="9" y="8" width="4" height="4" fill="#0A2080" opacity="0.8"/>
      <rect x="1" y="9" width="3" height="3" fill="#3366DD" opacity="0.6"/>
    </svg>
  ),
};

const blockList = Object.keys(BlockTypes);

function generateBlocks(count = 25) {
  return Array.from({ length: count }, (_, i) => {
    const type = blockList[i % blockList.length];
    const size = 28 + Math.random() * 56; // 28–84px
    return {
      id: i,
      type,
      size,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 10}s`,
      delay: `${Math.random() * 8}s`,
      rotate: Math.random() * 360,
    };
  });
}

export default function FloatingBackground() {
  const blocks = useMemo(() => generateBlocks(28), []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Deep space gradient */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 20% 50%, #0d1a33 0%, #0a0a0f 60%), radial-gradient(ellipse at 80% 10%, #100a1a 0%, transparent 60%)',
        }}
      />
      {/* Stars */}
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={`star-${i}`}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            background: 'white',
            borderRadius: '50%',
            '--duration': `${2 + Math.random() * 4}s`,
            '--delay': `${Math.random() * 5}s`,
            animation: `twinkle ${2 + Math.random() * 4}s ease-in-out ${Math.random() * 5}s infinite`,
          }}
        />
      ))}
      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      {/* Floating Minecraft blocks */}
      {blocks.map((b) => (
        <div
          key={b.id}
          className="mc-block"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
            '--duration': b.duration,
            '--delay': b.delay,
            transform: `rotate(${b.rotate}deg)`,
          }}
        >
          {BlockTypes[b.type]}
        </div>
      ))}
      {/* Glowing orbs */}
      <div style={{ position:'absolute', top:'20%', left:'10%', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)', animation:'float 8s ease-in-out infinite' }} />
      <div style={{ position:'absolute', bottom:'30%', right:'15%', width:200, height:200, borderRadius:'50%', background:'radial-gradient(circle, rgba(85,255,255,0.06) 0%, transparent 70%)', animation:'float 6s ease-in-out 2s infinite' }} />
      <div style={{ position:'absolute', top:'60%', left:'60%', width:250, height:250, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,85,255,0.04) 0%, transparent 70%)', animation:'float 10s ease-in-out 1s infinite' }} />
    </div>
  );
}
