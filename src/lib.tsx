import React, {createContext, useContext} from 'react';
import {Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {FPS, W, H} from './data';

export const {fontFamily: FONT} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});
export {W, H, FPS};
export const INK = '#222222';

const SceneCtx = createContext(0);
export const SceneProvider = SceneCtx.Provider;
/** পুরো ভিডিওর অ্যাবসলিউট সময় (সেকেন্ড) — SRT-র সময়ের সাথে সরাসরি মেলে */
export const useT = () => {
  const f = useCurrentFrame();
  const s = useContext(SceneCtx);
  return f / FPS + s;
};
export const ip = (t: number, a: number[], b: number[]) =>
  interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const wi = (t: number, a: number, b: number) => t >= a && t < b;

export const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
    {children}
  </svg>
);

export const Camera: React.FC<{keys: number[][]; shake?: number[][]; flash?: boolean; children: React.ReactNode}> = ({keys, shake = [], flash = false, children}) => {
  const t = useT();
  const ts = keys.map((k) => k[0]);
  const g = (i: number) =>
    interpolate(t, ts, keys.map((k) => k[i]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const s = g(1), x = g(2), y = g(3);
  let sx = 0, sy = 0;
  for (const [a, b, amp] of shake) if (t >= a && t < b) { sx = Math.sin(t * 90) * amp; sy = Math.cos(t * 77) * amp; }
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${W / 2 - x * s + sx}px, ${H / 2 - y * s + sy}px) scale(${s})`, filter: flash ? 'sepia(0.28) saturate(1.1)' : undefined}}>
      {children}
    </div>
  );
};

export const FadeLayer: React.FC<{from: number; to: number; fin?: number; fout?: number; children: React.ReactNode}> = ({from, to, fin = 0.3, fout = 0.01, children}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const o = Math.max(0, Math.min(1, (t - from) / fin, (to - t) / fout));
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>{children}</div>;
};

/** নির্দিষ্ট সময়ে পপ-আপ হয়ে আসা এলিমেন্ট (x,y = কেন্দ্র) */
export const Pop: React.FC<{from: number; to: number; x: number; y: number; rot?: number; kind?: 'pop' | 'up' | 'fade'; children: React.ReactNode}> = ({from, to, x, y, rot = 0, kind = 'pop', children}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const f = (t - from) * FPS;
  const s = spring({frame: f, fps: FPS, config: {damping: 12, stiffness: 170}});
  const out = Math.min(1, ((to - t) * FPS) / 6);
  const sc = kind === 'pop' ? 0.5 + 0.5 * s : 1;
  const ty = kind === 'up' ? (1 - s) * 50 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${ty}px) scale(${sc}) rotate(${rot}deg)`, opacity: Math.min(1, f / 5) * out}}>
      {children}
    </div>
  );
};

export const Fly: React.FC<{from: number; to: number; x0: number; y0: number; x1: number; y1: number; arc?: number; children: React.ReactNode}> = ({from, to, x0, y0, x1, y1, arc = -120, children}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const p = Easing.inOut(Easing.quad)((t - from) / (to - from));
  const x = x0 + (x1 - x0) * p;
  const y = y0 + (y1 - y0) * p + arc * Math.sin(Math.PI * p);
  const o = Math.min(1, (t - from) * 8, (to - t) * 8);
  return <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: o}}>{children}</div>;
};

export const Pill: React.FC<{from: number; to: number; text: string; color?: string}> = ({from, to, text, color = '#FF7A59'}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const f = (t - from) * FPS;
  const s = spring({frame: f, fps: FPS, config: {damping: 14}});
  const out = Math.min(1, ((to - t) * FPS) / 6);
  return (
    <div style={{position: 'absolute', left: 56, top: 52, transform: `translateY(${(1 - s) * -90}px)`, opacity: out, background: color, color: '#fff', border: `3px solid ${INK}`, borderRadius: 999, padding: '6px 32px 12px', fontFamily: FONT, fontWeight: 700, fontSize: 38, boxShadow: '0 5px 0 rgba(0,0,0,.2)'}}>
      {text}
    </div>
  );
};

/** [[শব্দ]] দিয়ে চিহ্নিত অংশ হাইলাইট হয় */
export const Rich: React.FC<{text: string; hl?: string}> = ({text, hl = '#E0457B'}) => (
  <>
    {text.split(/(\[\[.*?\]\])/g).map((p, i) =>
      p.startsWith('[[') ? <b key={i} style={{color: hl}}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>
    )}
  </>
);

export const Bubble: React.FC<{text: string; w?: number; size?: number; tailX?: number; tail?: boolean}> = ({text, w = 760, size = 44, tailX = 0, tail = true}) => (
  <div style={{position: 'relative', width: w}}>
    <div style={{background: '#fff', border: `4px solid ${INK}`, borderRadius: 40, padding: '24px 34px 30px', fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1.4, color: INK, textAlign: 'center', boxShadow: '0 8px 0 rgba(0,0,0,.14)'}}>
      <Rich text={text} />
    </div>
    {tail && (
      <svg width={60} height={50} viewBox="0 0 60 50" style={{position: 'absolute', left: `calc(50% + ${tailX}px - 30px)`, top: '100%', marginTop: -4}}>
        <path d="M5 0 L30 48 L55 0Z" fill="#fff" />
        <path d="M5 0 L30 48 L55 0" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </svg>
    )}
  </div>
);

export const Thought: React.FC<{w?: number; tailX?: number; children: React.ReactNode}> = ({w = 360, tailX = 0, children}) => (
  <div style={{position: 'relative', width: w}}>
    <div style={{background: '#fff', border: `4px solid ${INK}`, borderRadius: 90, padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,.14)'}}>{children}</div>
    <svg width={80} height={90} viewBox="0 0 80 90" style={{position: 'absolute', left: `calc(50% + ${tailX}px - 40px)`, top: '100%'}}>
      <circle cx={40} cy={14} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={30} cy={46} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={22} cy={72} r={6} fill="#fff" stroke={INK} strokeWidth={4} />
    </svg>
  </div>
);

export const Stamp: React.FC<{color?: string; size?: number; children: React.ReactNode}> = ({color = '#D64545', size = 110, children}) => (
  <div style={{fontFamily: FONT, fontWeight: 700, fontSize: size, color, border: `10px solid ${color}`, borderRadius: 24, padding: '0 40px 14px', background: 'rgba(255,255,255,.6)', whiteSpace: 'nowrap'}}>{children}</div>
);

export const PaperCard: React.FC<{w?: number; size?: number; bg?: string; children: React.ReactNode}> = ({w = 1200, size = 56, bg = '#FFFDF6', children}) => (
  <div style={{width: w, background: bg, border: `4px solid ${INK}`, borderRadius: 28, padding: '44px 60px 52px', fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1.5, color: INK, textAlign: 'center', boxShadow: '0 14px 0 rgba(0,0,0,.14)'}}>{children}</div>
);
