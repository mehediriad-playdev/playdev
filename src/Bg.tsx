import React from 'react';
import {FONT, INK, W, H, useT} from './lib';

const ol = {stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round' as const};
const COLS = ['#C0392B', '#2E86AB', '#E0A526', '#3F8F5E', '#7D4E9F', '#D9662B', '#2B3A55', '#B5838D'];

const Books: React.FC<{x: number; y: number; w: number; h: number; seed: number}> = ({x, y, w, h, seed}) => {
  const els: React.ReactNode[] = [];
  let cx = x + 8, i = 0;
  while (cx < x + w - 30) {
    const bw = 22 + ((i * 37 + seed * 11) % 20);
    const bh = h * (0.7 + ((i * 53 + seed * 7) % 30) / 100);
    els.push(<rect key={i} x={cx} y={y + h - bh} width={bw} height={bh} fill={COLS[(i + seed) % COLS.length]} {...ol} />);
    cx += bw + 2; i++;
  }
  return <g>{els}</g>;
};
const Shelf: React.FC<{x: number; y: number; w: number; h: number; rows: number; seed: number}> = ({x, y, w, h, rows, seed}) => {
  const rh = (h - 24) / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#8A5A3B" {...ol} />
      {Array.from({length: rows}).map((_, r) => (
        <g key={r}>
          <rect x={x + 12} y={y + 12 + r * rh} width={w - 24} height={rh - 4} fill="#6E4630" />
          <Books x={x + 12} y={y + 12 + r * rh + 4} w={w - 24} h={rh - 14} seed={seed + r} />
          <rect x={x + 12} y={y + 12 + r * rh + rh - 10} width={w - 24} height={8} fill="#A8744B" {...ol} />
        </g>
      ))}
    </g>
  );
};

// ---------- ১. নীলক্ষেতের বইয়ের দোকান ----------
export const BookshopBack: React.FC = () => (
  <g>
    <rect width={W} height={900} fill="#E9D4B0" />
    <rect y={860} width={W} height={220} fill="#B98F5E" />
    {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={900 + i * 36} x2={W} y2={900 + i * 36} stroke="#A57D4E" strokeWidth={2} />)}
    <Shelf x={0} y={110} w={540} h={760} rows={4} seed={1} />
    <Shelf x={1380} y={110} w={540} h={760} rows={4} seed={5} />
    <Shelf x={600} y={250} w={580} h={380} rows={2} seed={3} />
    <line x1={700} y1={0} x2={700} y2={90} stroke={INK} strokeWidth={4} /><line x1={1100} y1={0} x2={1100} y2={90} stroke={INK} strokeWidth={4} />
    <rect x={620} y={80} width={560} height={100} rx={14} fill="#2E5E4E" {...ol} />
    <text x={900} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#FFF3D6">নীলক্ষেত বইপত্র</text>
  </g>
);
export const BookshopFront: React.FC = () => (
  <g>
    <rect x={500} y={700} width={640} height={36} rx={6} fill="#A8744B" {...ol} />
    <rect x={520} y={736} width={600} height={360} fill="#7C5133" {...ol} />
    <rect x={560} y={766} width={240} height={120} rx={8} fill="#6B4429" {...ol} />
    {[0, 1, 2].map((i) => <rect key={i} x={580 + i * 4} y={668 - i * 24} width={150} height={24} fill={COLS[i + 2]} {...ol} />)}
    <rect x={900} y={676} width={120} height={24} fill="#FFF3D6" {...ol} />
    <rect x={1030} y={640} width={60} height={60} fill="#E9D4B0" {...ol} />
  </g>
);

// ---------- চায়ের দোকান ----------
export const TeaBack: React.FC<{steam?: boolean}> = ({steam = false}) => {
  const t = useT();
  return (
    <g>
      <rect width={W} height={H} fill="#CFE5F3" />
      <rect x={1300} y={420} width={200} height={480} fill="#B7A99C" {...ol} />
      <rect x={1500} y={520} width={260} height={380} fill="#C4B5A5" {...ol} />
      <rect y={900} width={W} height={180} fill="#C8B79A" />
      <rect x={300} y={330} width={800} height={570} fill="#E8D9BE" {...ol} />
      <polygon points="260,250 1140,250 1180,360 220,360" fill="#D9534F" {...ol} />
      {Array.from({length: 8}).map((_, i) => (
        <polygon key={i} points={`${260 + i * 110},250 ${315 + i * 110},250 ${280 + i * 120},360 ${220 + i * 120},360`} fill="#fff" stroke={INK} strokeWidth={2} />
      ))}
      <rect x={380} y={450} width={420} height={14} fill="#8C5D36" {...ol} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={400 + i * 76} y={400} width={52} height={50} rx={8} fill={COLS[i + 1]} {...ol} />)}
      <rect x={880} y={700} width={170} height={200} rx={10} fill="#5B5B5B" {...ol} />
      <ellipse cx={965} cy={672} rx={70} ry={42} fill="#C9CED6" {...ol} />
      <path d="M1030,662 L1090,630" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {steam && [0, 1, 2].map((i) => <path key={i} d={`M${1090 + i * 12},${620 - ((t * 40 + i * 20) % 40)} q10,-20 0,-40`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}
      <rect x={380} y={732} width={640} height={28} rx={6} fill="#8C5D36" {...ol} />
      <rect x={410} y={760} width={30} height={140} fill="#7C5133" {...ol} /><rect x={960} y={760} width={30} height={140} fill="#7C5133" {...ol} />
      <path d="M910,690 L910,732 L970,732 L970,690Z" fill="#fff" {...ol} />
      <path d="M970,700 q22,6 0,24" fill="none" {...ol} />
      {steam && [0, 1].map((i) => <path key={i} d={`M${928 + i * 20},${678 - ((t * 30 + i * 15) % 30)} q8,-14 0,-28`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

// ---------- লাইব্রেরি ----------
export const LibraryBack: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#F1E3C8" />
    <rect y={880} width={W} height={200} fill="#C9A06F" />
    <Shelf x={0} y={110} w={360} h={780} rows={4} seed={2} />
    <Shelf x={1560} y={110} w={360} h={780} rows={4} seed={7} />
    <polygon points="760,560 1160,560 1360,900 560,900" fill="rgba(255,244,200,.35)" />
    <rect x={700} y={150} width={520} height={410} fill="#BFE3F5" {...ol} strokeWidth={6} />
    <line x1={960} y1={150} x2={960} y2={560} stroke={INK} strokeWidth={5} /><line x1={700} y1={355} x2={1220} y2={355} stroke={INK} strokeWidth={5} />
    <circle cx={800} cy={230} r={34} fill="#FFE98A" /><path d="M1040,470 q40,-50 90,0 q40,-40 80,0Z" fill="#fff" opacity={0.8} />
    <rect x={680} y={560} width={560} height={24} fill="#A8744B" {...ol} />
  </g>
);
export const LibraryFront: React.FC = () => (
  <g>
    <rect x={340} y={720} width={1240} height={40} rx={8} fill="#C58B55" {...ol} />
    <rect x={380} y={760} width={1160} height={330} fill="#8C5D36" {...ol} />
  </g>
);

// ---------- রাতের ঘর ----------
export const NightBack: React.FC = () => (
  <g>
    <defs><radialGradient id="glow"><stop offset="0%" stopColor="#FFD86B" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFD86B" stopOpacity={0} /></radialGradient></defs>
    <rect width={W} height={H} fill="#2B3A55" />
    <rect y={900} width={W} height={180} fill="#1E2940" />
    <rect x={1250} y={140} width={400} height={380} fill="#162038" {...ol} strokeWidth={6} />
    <line x1={1450} y1={140} x2={1450} y2={520} stroke={INK} strokeWidth={5} />
    <circle cx={1560} cy={250} r={46} fill="#F7EBC0" />
    {[[1300, 200], [1380, 310], [1520, 420], [1340, 440], [1600, 180]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill="#fff" />)}
    <circle cx={1180} cy={640} r={380} fill="url(#glow)" />
    <rect x={120} y={200} width={360} height={14} fill="#8C5D36" {...ol} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 80} y={150} width={60} height={50} fill={COLS[i + 3]} {...ol} />)}
  </g>
);
export const NightFront: React.FC = () => (
  <g>
    <rect x={300} y={720} width={1000} height={40} rx={8} fill="#8C5D36" {...ol} />
    <rect x={340} y={760} width={920} height={330} fill="#6B4429" {...ol} />
    <ellipse cx={1180} cy={716} rx={44} ry={10} fill="#444" {...ol} />
    <path d="M1180,712 L1170,640 L1130,600" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    <polygon points="1086,600 1180,572 1200,624 1110,646" fill="#FFD86B" {...ol} />
  </g>
);

// ---------- বারান্দা ----------
export const VerandaBack: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#AEBBC7" />
    <rect x={0} y={90} width={1300} height={770} fill="#D8C3A2" {...ol} />
    <rect x={0} y={0} width={1300} height={90} fill="#6B5B4B" {...ol} />
    {[140, 560, 980].map((x) => <path key={x} d={`M${x},860 L${x},420 Q${x + 110},300 ${x + 220},420 L${x + 220},860Z`} fill="#6E5C48" {...ol} />)}
    {[0, 460, 880, 1240].map((x) => <rect key={x} x={x} y={90} width={60} height={770} fill="#EFE3CB" {...ol} />)}
    <rect x={0} y={860} width={1300} height={220} fill="#9B8D7B" {...ol} />
    {[0, 1, 2].map((i) => <rect key={i} x={1300 + i * 200} y={860 + i * 60} width={620 - i * 200} height={60} fill="#B1A28D" {...ol} />)}
    <ellipse cx={1500} cy={1000} rx={120} ry={16} fill="#9AB8CF" opacity={0.7} /><ellipse cx={900} cy={1010} rx={160} ry={18} fill="#9AB8CF" opacity={0.7} />
  </g>
);

// ---------- এয়ারপোর্ট ----------
export const AirportBack: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#E3EAF2" />
    <rect y={850} width={W} height={230} fill="#CCD4DD" />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={i * 280} y1={850} x2={i * 280 - 120} y2={1080} stroke="#B8C2CE" strokeWidth={3} />)}
    <rect x={130} y={110} width={770} height={450} fill="#BFE0F5" {...ol} strokeWidth={6} />
    <rect x={130} y={450} width={770} height={110} fill="#9AA5B1" />
    <polygon points="360,380 640,360 700,330 730,336 700,376 640,394 360,404" fill="#fff" {...ol} />
    <polygon points="520,368 470,300 500,300 580,364" fill="#9DB6CC" {...ol} />
    <line x1={515} y1={110} x2={515} y2={560} stroke={INK} strokeWidth={4} />
    <rect x={1060} y={90} width={700} height={210} rx={12} fill="#1F2D3F" {...ol} />
    <rect x={1060} y={90} width={700} height={52} fill="#2F4A6B" {...ol} />
    {[0, 1, 2].map((i) => (
      <g key={i}><rect x={1090} y={160 + i * 44} width={150} height={20} rx={4} fill="#F2C230" /><rect x={1260} y={160 + i * 44} width={300} height={20} rx={4} fill="#9AD2F5" /><rect x={1590} y={160 + i * 44} width={130} height={20} rx={4} fill={i === 0 ? '#4CB782' : '#E0576A'} /></g>
    ))}
    {[1520, 1670, 1820].map((x) => <g key={x}><rect x={x - 7} y={740} width={14} height={130} fill="#B08D57" {...ol} /><circle cx={x} cy={736} r={14} fill="#B08D57" {...ol} /></g>)}
    <path d="M1520,760 Q1595,790 1670,760 M1670,760 Q1745,790 1820,760" stroke="#C0392B" strokeWidth={8} fill="none" />
  </g>
);

// ---------- পরিষ্কার মোশন গ্রাফিক্স ব্যাকগ্রাউন্ড ----------
export const CleanBack: React.FC<{ground?: boolean}> = ({ground = false}) => (
  <g>
    <defs><radialGradient id="vg" cx="50%" cy="45%" r="75%"><stop offset="55%" stopColor="#FFF8EA" stopOpacity={0} /><stop offset="100%" stopColor="#C89B5A" stopOpacity={0.4} /></radialGradient></defs>
    <rect width={W} height={H} fill="#FFF1D6" />
    {ground && <rect y={900} width={W} height={180} fill="#F3D9A8" />}
    <rect width={W} height={H} fill="url(#vg)" />
  </g>
);
