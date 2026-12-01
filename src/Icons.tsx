import React from 'react';
import {FONT, INK, W, H, useT} from './lib';

const S = {stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** কেন্দ্র-অরিজিন SVG র‍্যাপার */
export const Ic: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{overflow: 'visible'}}>{children}</svg>
);

// ---------- হাতে ধরার প্রপস (কেন্দ্র = অরিজিন) ----------
export const BookG: React.FC<{c?: string; s?: number}> = ({c = '#C0392B', s = 0.6}) => (
  <g transform={`scale(${s}) translate(-60 -48)`}>
    <rect x={4} y={4} width={112} height={88} rx={8} fill={c} {...S} />
    <rect x={4} y={4} width={24} height={88} rx={6} fill="rgba(0,0,0,.22)" {...S} />
    <rect x={44} y={26} width={52} height={10} rx={3} fill="#FFF3D6" />
    <rect x={44} y={46} width={36} height={8} rx={3} fill="#FFF3D6" />
  </g>
);
export const LetterG: React.FC<{open?: number; s?: number}> = ({open = 1, s = 1}) => {
  const w = 50 + 60 * open, h = 34 + 90 * open;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="#FFFBEA" {...S} />
      {open < 0.5 ? (
        <>
          <line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke={INK} strokeWidth={2} />
          <circle cx={0} cy={0} r={7} fill="#D64545" {...S} />
        </>
      ) : (
        [-44, -26, -8, 10, 28, 44].map((yy) => (
          <line key={yy} x1={-w / 2 + 12} x2={w / 2 - 12 - (yy === 44 ? 30 : 0)} y1={(yy / 124) * h} y2={(yy / 124) * h} stroke="#8A7A5A" strokeWidth={2.5} opacity={open} />
        ))
      )}
    </g>
  );
};
export const PencilG: React.FC = () => (
  <g transform="rotate(35)">
    <rect x={-4} y={-40} width={8} height={64} fill="#F2C230" {...S} strokeWidth={2.5} />
    <path d="M-4,24 L0,38 L4,24Z" fill="#F5D7B0" {...S} strokeWidth={2.5} />
    <rect x={-4} y={-46} width={8} height={8} fill="#E58BA0" {...S} strokeWidth={2.5} />
  </g>
);
export const PhoneG: React.FC = () => (
  <g>
    <rect x={-22} y={-40} width={44} height={80} rx={9} fill="#2B2B2B" {...S} />
    <rect x={-16} y={-32} width={32} height={62} rx={3} fill="#9AD2F5" />
  </g>
);
export const UmbrellaG: React.FC = () => (
  <g transform="rotate(-41) translate(0 -190)">
    <path d="M-110,0 Q-110,-100 0,-110 Q110,-100 110,0 Q80,-24 55,0 Q28,-24 0,0 Q-28,-24 -55,0 Q-80,-24 -110,0Z" fill="#E0576A" {...S} />
    <line x1={0} y1={-110} x2={0} y2={190} stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const SuitcaseG: React.FC = () => (
  <g>
    <line x1={0} y1={0} x2={0} y2={30} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <rect x={-42} y={28} width={84} height={128} rx={12} fill="#2E86AB" {...S} />
    <line x1={-42} y1={70} x2={42} y2={70} stroke={INK} strokeWidth={3} />
    <circle cx={-26} cy={160} r={7} fill={INK} /><circle cx={26} cy={160} r={7} fill={INK} />
  </g>
);
export const PackG: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-28,-24 L28,-24 L24,26 L-24,26Z" fill="#C0392B" {...S} />
    <path d="M-28,-24 L-22,-30 L-14,-24 L-6,-30 L2,-24 L10,-30 L18,-24 L26,-30 L28,-24" fill="#C0392B" {...S} strokeWidth={2.5} />
    <circle cx={0} cy={2} r={11} fill="#E8A33D" {...S} strokeWidth={2.5} />
  </g>
);
export const CoinG: React.FC = () => (
  <g><circle r={28} fill="#F2C230" {...S} /><circle r={18} fill="none" stroke="#C9971C" strokeWidth={4} /></g>
);

// ---------- ওভারলে আইকন (HTML) ----------
export const CoinIcon: React.FC = () => <Ic w={70} h={70}><CoinG /></Ic>;
export const BookIcon: React.FC<{w?: number; c?: string}> = ({w = 140, c = '#C0392B'}) => <Ic w={w} h={w * 0.8}><BookG c={c} s={w / 120} /></Ic>;
export const LetterIcon: React.FC<{s?: number}> = ({s = 1}) => <Ic w={140 * s} h={170 * s}><LetterG open={1} s={s * 1.2} /></Ic>;
export const PackIcon: React.FC<{s?: number}> = ({s = 2}) => <Ic w={90 * s / 2} h={90 * s / 2}><PackG s={s} /></Ic>;

export const ClockIcon: React.FC<{s?: number; p?: number}> = ({s = 200, p = 0}) => (
  <Ic w={s} h={s}>
    <g transform={`scale(${s / 200})`}>
      <circle r={90} fill="#fff" {...S} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={-78} x2={0} y2={-64} transform={`rotate(${i * 90})`} stroke={INK} strokeWidth={5} />)}
      <line x1={0} y1={0} x2={0} y2={-66} transform={`rotate(${p * 360})`} stroke={INK} strokeWidth={6} />
      <line x1={0} y1={0} x2={0} y2={-44} transform={`rotate(${p * 30})`} stroke="#E0576A" strokeWidth={8} strokeLinecap="round" />
      <circle r={8} fill={INK} />
    </g>
  </Ic>
);
export const CapIcon: React.FC<{s?: number}> = ({s = 200}) => (
  <Ic w={s} h={s}>
    <g transform={`scale(${s / 200})`}>
      <path d="M-56,0 L-56,50 Q0,80 56,50 L56,0 L0,22Z" fill="#3B4F7A" {...S} />
      <polygon points="0,-60 100,-20 0,20 -100,-20" fill="#2B3A55" {...S} />
      <line x1={86} y1={-14} x2={86} y2={46} stroke={INK} strokeWidth={4} />
      <circle cx={86} cy={52} r={8} fill="#E0A526" {...S} />
    </g>
  </Ic>
);
export const CalendarIcon: React.FC<{s?: number; label: string; sub: string}> = ({s = 220, label, sub}) => (
  <Ic w={s} h={s * 1.09}>
    <g transform={`scale(${s / 220}) translate(-110 -120)`}>
      <rect x={10} y={30} width={200} height={200} rx={24} fill="#fff" {...S} />
      <path d="M10,54 Q10,30 34,30 L186,30 Q210,30 210,54 L210,90 L10,90Z" fill="#E0576A" {...S} />
      <circle cx={60} cy={30} r={10} fill="#fff" {...S} /><circle cx={160} cy={30} r={10} fill="#fff" {...S} />
      <text x={110} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill={INK}>{label}</text>
      <text x={110} y={214} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={34} fill={INK}>{sub}</text>
    </g>
  </Ic>
);
export const PlaneIcon: React.FC<{s?: number}> = ({s = 200}) => (
  <Ic w={s} h={s * 0.6}>
    <g transform={`scale(${s / 220})`}>
      <polygon points="-10,-8 -56,-64 -34,-64 30,-8" fill="#6FA8DC" {...S} />
      <polygon points="-10,8 -56,64 -34,64 30,8" fill="#6FA8DC" {...S} />
      <polygon points="-76,-6 -96,-36 -74,-36 -52,-6" fill="#6FA8DC" {...S} />
      <ellipse rx={90} ry={16} fill="#fff" {...S} />
      <circle cx={64} cy={-2} r={5} fill="#9AD2F5" stroke={INK} strokeWidth={2} />
    </g>
  </Ic>
);
export const BulbIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic w={s} h={s}>
    <g transform={`scale(${s / 120})`}>
      {[-60, -30, 0, 30, 60].map((a) => <line key={a} x1={0} y1={-52} x2={0} y2={-62} transform={`rotate(${a} 0 0) translate(0 -2)`} stroke="#E0A526" strokeWidth={5} strokeLinecap="round" />)}
      <circle cy={-10} r={34} fill="#FFE066" {...S} />
      <rect x={-16} y={22} width={32} height={22} rx={5} fill="#BBB" {...S} />
    </g>
  </Ic>
);
export const SpeechIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic w={s} h={s * 0.8}>
    <g transform={`scale(${s / 120})`}>
      <path d="M-50,-30 Q-50,-44 -36,-44 L36,-44 Q50,-44 50,-30 L50,14 Q50,28 36,28 L-8,28 L-30,46 L-26,28 L-36,28 Q-50,28 -50,14Z" fill="#fff" {...S} />
      <circle cx={-20} cy={-8} r={5} fill={INK} /><circle cx={0} cy={-8} r={5} fill={INK} /><circle cx={20} cy={-8} r={5} fill={INK} />
    </g>
  </Ic>
);
export const HourglassIcon: React.FC<{s?: number; p: number}> = ({s = 200, p}) => {
  const yt = -90 + 86 * p;
  const wt = 50 - ((yt + 90) / 86) * 45;
  const hb = 86 * p;
  const yb = 90 - hb;
  const wb = 5 + ((yb - 4) / 86) * 45;
  return (
    <Ic w={s} h={s * 1.2}>
      <g transform={`scale(${s / 200})`}>
        {p < 0.98 && <polygon points={`${-wt},${yt} ${wt},${yt} 5,-4 -5,-4`} fill="#E8B84A" />}
        {p > 0.02 && <polygon points={`${-wb},${yb} ${wb},${yb} 50,90 -50,90`} fill="#E8B84A" />}
        {p > 0.02 && p < 0.98 && <line x1={0} y1={-4} x2={0} y2={yb} stroke="#E8B84A" strokeWidth={3} />}
        <polygon points="-50,-90 50,-90 5,-4 -5,-4" fill="rgba(255,255,255,.25)" {...S} />
        <polygon points="-5,4 5,4 50,90 -50,90" fill="rgba(255,255,255,.25)" {...S} />
        <rect x={-62} y={-104} width={124} height={16} rx={6} fill="#8C5D36" {...S} />
        <rect x={-62} y={88} width={124} height={16} rx={6} fill="#8C5D36" {...S} />
      </g>
    </Ic>
  );
};
export const EnvelopeIcon: React.FC<{s?: number; open?: boolean}> = ({s = 200, open = false}) => (
  <Ic w={s} h={s * 0.8}>
    <g transform={`scale(${s / 200})`}>
      {open && <rect x={-60} y={-90} width={120} height={110} rx={5} fill="#FFFBEA" {...S} />}
      <rect x={-80} y={-52} width={160} height={104} rx={10} fill="#F6E3B4" {...S} />
      <path d={open ? 'M-80,-52 L0,-96 L80,-52' : 'M-80,-52 L0,16 L80,-52'} fill="#F2D49B" {...S} />
      {!open && <circle cx={0} cy={14} r={9} fill="#D64545" {...S} />}
    </g>
  </Ic>
);
export const CheckCircle: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic w={s} h={s}>
    <circle r={s / 2 - 4} fill="#4CB782" {...S} />
    <path d={`M${-s * 0.22},${s * 0.02} L${-s * 0.06},${s * 0.18} L${s * 0.24},${-s * 0.16}`} fill="none" stroke="#fff" strokeWidth={s / 10} strokeLinecap="round" strokeLinejoin="round" />
  </Ic>
);
export const CrossMark: React.FC<{s?: number}> = ({s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 56 56"><path d="M12 12 L44 44 M44 12 L12 44" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></svg>
);
export const CheckMark: React.FC<{s?: number}> = ({s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 56 56"><path d="M10 30 L24 44 L48 12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Rain: React.FC = () => {
  const t = useT();
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={W} height={H} fill="rgba(30,45,70,.22)" />
      {Array.from({length: 110}).map((_, i) => {
        const sp = 900 + ((i * 37) % 300);
        const y = ((i * 97 + t * sp) % (H + 120)) - 60;
        const x = ((i * 173) % W) - y * 0.12;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="rgba(255,255,255,.55)" strokeWidth={2.5} strokeLinecap="round" />;
      })}
    </svg>
  );
};
