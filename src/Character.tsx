import React from 'react';
import {useT, INK} from './lib';

export type Kind = 'arif28' | 'arif21' | 'nusrat' | 'rahim' | 'extra';
export type Expr = 'neutral' | 'smile' | 'sad' | 'worry' | 'angry' | 'surprised' | 'think';
export type Pose = 'stand' | 'table' | 'bench';

type P = {
  kind: Kind; x: number; y: number; scale?: number; flip?: boolean; expr?: Expr; speaking?: boolean; pose?: Pose;
  armL?: number; armR?: number; propL?: React.ReactNode; propR?: React.ReactNode; walk?: boolean; tremble?: number;
  look?: number; cry?: boolean; seed?: number; color?: string; hairColor?: string; bag?: boolean;
};

const ol = {stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const SKIN: Record<Kind, string> = {arif28: '#E9B78E', arif21: '#E9B78E', nusrat: '#D99C74', rahim: '#D6A07A', extra: '#E3AE86'};
const CFG: Record<Kind, {top: string; pants: string; shoes: string; sleeve: number; hem: number}> = {
  arif28: {top: '#A9C8EA', pants: '#262626', shoes: '#7B5438', sleeve: 78, hem: -170},
  arif21: {top: '#4D4D4D', pants: '#34506E', shoes: '#F4F4F4', sleeve: 150, hem: -170},
  nusrat: {top: '#F6DB8B', pants: '#FFFFFF', shoes: '#2B2B2B', sleeve: 150, hem: -105},
  rahim: {top: '#FFFFFF', pants: '#4E7FA8', shoes: '#6B4A3A', sleeve: 150, hem: -125},
  extra: {top: '#E86A92', pants: '#4A5A7A', shoes: '#2B2B2B', sleeve: 100, hem: -170},
};
const BROW_TILT: Record<Expr, number> = {neutral: 0, smile: 0, sad: -14, worry: -12, angry: 16, surprised: 0, think: 0};
const BROW_LIFT: Record<Expr, number> = {neutral: 0, smile: -3, sad: 2, worry: 0, angry: 3, surprised: -13, think: 0};

export const Character: React.FC<P> = ({
  kind, x, y, scale = 1, flip = false, expr = 'neutral', speaking = false, pose = 'stand', armL = 8, armR = 8, propL, propR,
  walk = false, tremble = 0, look = 0, cry = false, seed = 0, color, hairColor = '#1E1E1E', bag = false,
}) => {
  const t = useT();
  const f = t * 30;
  const c = {...CFG[kind]};
  if (color) c.top = color;
  const skin = SKIN[kind];
  const bob = Math.sin(f * 0.09 + seed) * 4;
  const tx = tremble ? Math.sin(f * 2.1) * tremble : 0;
  const ty = tremble ? Math.cos(f * 1.7) * tremble * 0.6 : 0;
  const blink = (Math.floor(f) + seed * 17) % 96 < 4;
  const sw = walk ? Math.sin(f * 0.35) * 26 : 0;
  const longTop = kind === 'nusrat' || kind === 'rahim';

  // ---------- পা ----------
  const legW = kind === 'nusrat' ? 58 : 44;
  const leg = (sx: number, ang: number) => (
    <g key={sx} transform={`rotate(${ang} ${sx} -190)`}>
      <rect x={sx - legW / 2} y={-200} width={legW} height={186} rx={legW / 2.4} fill={c.pants} {...ol} />
      <ellipse cx={sx + (sx > 0 ? 4 : -4)} cy={-9} rx={34} ry={14} fill={c.shoes} {...ol} />
    </g>
  );
  const benchLeg = (dx: number) => (
    <g key={dx}>
      <rect x={dx - 22} y={-214} width={150} height={44} rx={20} fill={c.pants} {...ol} />
      <rect x={dx + 86} y={-200} width={44} height={188} rx={18} fill={c.pants} {...ol} />
      <ellipse cx={dx + 112} cy={-8} rx={36} ry={14} fill={c.shoes} {...ol} />
    </g>
  );
  let legs: React.ReactNode = null;
  if (pose === 'bench') legs = <>{benchLeg(-18)}{benchLeg(10)}</>;
  else if (pose === 'stand' && kind === 'rahim') {
    legs = (
      <g>
        <rect x={-48} y={-60} width={30} height={46} fill={skin} {...ol} />
        <rect x={18} y={-60} width={30} height={46} fill={skin} {...ol} />
        <ellipse cx={-34} cy={-9} rx={34} ry={13} fill={c.shoes} {...ol} />
        <ellipse cx={34} cy={-9} rx={34} ry={13} fill={c.shoes} {...ol} />
        <path d="M-72,-200 L72,-200 L80,-50 L-80,-50Z" fill="url(#lungiPat)" {...ol} />
      </g>
    );
  } else if (pose === 'stand') legs = <>{leg(-30, sw)}{leg(30, -sw)}</>;

  // ---------- ধড় ----------
  const torso = (
    <g>
      <rect x={-66} y={-352} width={132} height={c.hem + 352} rx={30} fill={c.top} {...ol} />
      {kind === 'arif28' && (<>
        <rect x={-66} y={-196} width={132} height={26} rx={8} fill="#1B1B1B" {...ol} />
        <path d="M-22,-352 L0,-318 L22,-352" fill="#fff" {...ol} />
        <line x1={0} y1={-318} x2={0} y2={-198} stroke={INK} strokeWidth={2} />
        <circle cx={0} cy={-280} r={3} fill={INK} /><circle cx={0} cy={-240} r={3} fill={INK} />
      </>)}
      {kind === 'arif21' && <path d="M-26,-352 L26,-352 L26,-172 L-26,-172Z" fill="#F7F7F7" {...ol} />}
      {kind === 'nusrat' && (<>
        {[[-34, -300], [20, -280], [-10, -240], [38, -220], [-40, -200], [10, -170], [-30, -140], [30, -130]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#E9BE5C" />)}
        <path d="M-60,-346 L-16,-352 L68,-190 L56,-112 L26,-118 L-50,-250Z" fill="#fff" {...ol} />
      </>)}
      {kind === 'rahim' && (<>
        <rect x={-18} y={-352} width={36} height={14} fill="#F0F0F0" {...ol} />
        <line x1={0} y1={-338} x2={0} y2={-230} stroke={INK} strokeWidth={2.5} />
        <circle cx={0} cy={-312} r={4} fill={INK} /><circle cx={0} cy={-272} r={4} fill={INK} />
      </>)}
      {kind === 'extra' && <path d="M-24,-352 L0,-322 L24,-352" fill="none" {...ol} />}
    </g>
  );

  const bagEl = (kind === 'arif28' || bag) && (
    <g>
      <path d="M64,-346 L-84,-210" stroke="#6E5236" strokeWidth={14} strokeLinecap="round" />
      <rect x={-132} y={-236} width={96} height={82} rx={14} fill="#8B6B4A" {...ol} />
      <path d="M-132,-222 Q-84,-170 -36,-222" fill="#7A5C3E" {...ol} />
      <circle cx={-84} cy={-190} r={7} fill="#D9B56B" {...ol} />
    </g>
  );

  // ---------- হাত ----------
  const arm = (side: -1 | 1, ang: number, prop: React.ReactNode) => {
    const rot = side < 0 ? ang : -ang;
    return (
      <g transform={`translate(${side * 70} -330) rotate(${rot})`}>
        <rect x={-17} y={0} width={34} height={150} rx={17} fill={skin} {...ol} />
        <rect x={-17} y={0} width={34} height={Math.min(150, c.sleeve)} rx={17} fill={c.top} {...ol} />
        <circle cx={0} cy={150} r={20} fill={skin} {...ol} />
        {prop && <g transform={`translate(0 150) rotate(${-rot})`}>{prop}</g>}
      </g>
    );
  };

  // ---------- চুল (পেছনের) ----------
  let hairBack: React.ReactNode = null;
  if (kind === 'nusrat' || (kind === 'extra' && seed % 3 !== 1)) {
    const hc = kind === 'nusrat' ? '#1E1E1E' : hairColor;
    const bobCut = kind === 'extra' && seed % 3 === 2;
    hairBack = <path d={bobCut ? 'M-78,-440 C-96,-390 -88,-360 -74,-348 L74,-348 C88,-360 96,-390 78,-440Z' : 'M-80,-430 C-102,-360 -92,-300 -72,-268 L72,-268 C92,-300 102,-360 80,-430Z'} fill={hc} {...ol} />;
  }

  // ---------- মুখ ----------
  const mouthY = kind === 'rahim' ? 58 : 42;
  const shape = [1, 2, 0, 2, 1, 0, 2, 1][Math.floor(f / 3 + seed) % 8];
  let mouth: React.ReactNode;
  if (speaking) {
    mouth = shape === 0
      ? <path d={`M-11,${mouthY} Q0,${mouthY + 4} 11,${mouthY}`} fill="none" {...ol} />
      : <ellipse cx={0} cy={mouthY} rx={shape === 2 ? 15 : 9} ry={shape === 2 ? 13 : 6} fill="#7A2E2E" {...ol} />;
  } else {
    const m = mouthY;
    mouth = {
      neutral: <path d={`M-12,${m} L12,${m}`} fill="none" {...ol} />,
      smile: <path d={`M-20,${m - 8} Q0,${m + 14} 20,${m - 8}`} fill="none" {...ol} />,
      sad: <path d={`M-15,${m + 6} Q0,${m - 8} 15,${m + 6}`} fill="none" {...ol} />,
      worry: <path d={`M-13,${m + 4} Q0,${m - 4} 13,${m + 4}`} fill="none" {...ol} />,
      angry: <path d={`M-15,${m + 4} L15,${m - 2}`} fill="none" {...ol} />,
      surprised: <ellipse cx={0} cy={m} rx={9} ry={13} fill="#7A2E2E" {...ol} />,
      think: <path d={`M-10,${m} Q4,${m - 5} 15,${m + 2}`} fill="none" {...ol} />,
    }[expr];
  }

  const tilt = BROW_TILT[expr];
  const lift = BROW_LIFT[expr];
  const liftR = expr === 'think' ? -10 : lift;
  const browC = kind === 'rahim' ? '#B5B5B5' : INK;
  const ry = expr === 'surprised' ? 11 : 9;
  const eyes = blink
    ? <><line x1={-35} y1={0} x2={-19} y2={0} {...ol} /><line x1={19} y1={0} x2={35} y2={0} {...ol} /></>
    : <><ellipse cx={-27 + look * 5} cy={0} rx={7} ry={ry} fill={INK} /><ellipse cx={27 + look * 5} cy={0} rx={7} ry={ry} fill={INK} /></>;
  const brows = (
    <>
      <line x1={-42} y1={-26 + lift} x2={-12} y2={-26 + lift} stroke={browC} strokeWidth={5} strokeLinecap="round" transform={`rotate(${tilt} -27 ${-26 + lift})`} />
      <line x1={12} y1={-26 + liftR} x2={42} y2={-26 + liftR} stroke={browC} strokeWidth={5} strokeLinecap="round" transform={`rotate(${-tilt} 27 ${-26 + liftR})`} />
    </>
  );
  const gy = kind === 'rahim' ? 14 : 0;
  const glasses = (
    <>
      {kind === 'arif28' && (
        <g fill="rgba(255,255,255,.25)" stroke={INK} strokeWidth={3.5}>
          <rect x={-50} y={-16} width={44} height={34} rx={9} /><rect x={6} y={-16} width={44} height={34} rx={9} /><line x1={-6} y1={-2} x2={6} y2={-2} />
        </g>
      )}
      {(kind === 'arif21' || kind === 'rahim') && (
        <g transform={`translate(0 ${gy})`} fill="rgba(255,255,255,.25)" stroke={INK} strokeWidth={3}>
          <circle cx={-27} cy={0} r={22} /><circle cx={27} cy={0} r={22} /><line x1={-5} y1={0} x2={5} y2={0} />
        </g>
      )}
    </>
  );
  const tears = cry && (
    <>
      <circle cx={-27} cy={20 + ((f * 2) % 44)} r={5} fill="#6EC1F0" stroke={INK} strokeWidth={1.5} />
      <circle cx={27} cy={20 + ((f * 2 + 22) % 44)} r={5} fill="#6EC1F0" stroke={INK} strokeWidth={1.5} />
    </>
  );

  // ---------- চুল/টুপি/দাড়ি (সামনের) ----------
  const fringe = 'M-70,-6 C-76,-70 -30,-86 4,-86 C44,-86 78,-60 70,-6 C50,-44 14,-50 -4,-44 C-30,-40 -56,-30 -70,-6Z';
  let hairFront: React.ReactNode = null;
  if (kind === 'arif28') hairFront = <path d="M-68,-8 C-72,-70 -30,-84 0,-84 C34,-84 72,-70 68,-8 C60,-40 30,-46 0,-44 C-30,-46 -60,-40 -68,-8Z" fill="#1E1E1E" {...ol} />;
  if (kind === 'arif21') hairFront = <path d="M-70,-6 L-74,-60 L-50,-52 L-44,-96 L-22,-66 L-6,-104 L12,-68 L36,-98 L44,-60 L70,-70 L68,-6 C60,-38 30,-46 0,-44 C-30,-46 -60,-38 -70,-6Z" fill="#1E1E1E" {...ol} />;
  if (kind === 'nusrat') hairFront = (
    <>
      <path d={fringe} fill="#1E1E1E" {...ol} />
      <g transform="translate(64 -22) rotate(35)">
        <rect x={-3} y={-34} width={6} height={52} fill="#F2C230" {...ol} strokeWidth={2} />
        <rect x={-3} y={-34} width={6} height={9} fill="#E58BA0" {...ol} strokeWidth={2} />
      </g>
    </>
  );
  if (kind === 'extra') hairFront = (
    <>
      {seed % 3 === 1 && <circle cx={0} cy={-88} r={26} fill={hairColor} {...ol} />}
      <path d={fringe} fill={hairColor} {...ol} />
    </>
  );
  if (kind === 'rahim') hairFront = (
    <>
      <path d="M-60,-34 C-62,-92 62,-92 60,-34 L60,-22 C30,-30 -30,-30 -60,-22Z" fill="#FFFFFF" {...ol} />
      <path d="M-58,-26 C-20,-34 20,-34 58,-26" fill="none" {...ol} strokeWidth={2} />
      <path d="M-30,-70 L-30,-40 M0,-82 L0,-40 M30,-70 L30,-40" stroke="#D8D8D8" strokeWidth={2} fill="none" />
    </>
  );
  const beard = kind === 'rahim' && (
    <>
      <path d="M-60,8 C-66,76 -34,106 0,106 C34,106 66,76 60,8 C44,44 24,48 0,48 C-24,48 -44,44 -60,8Z" fill="#CFCFCF" {...ol} />
      <path d="M-30,40 Q-14,30 0,38 Q14,30 30,40 Q14,50 0,44 Q-14,50 -30,40Z" fill="#CFCFCF" {...ol} />
      <path d="M-40,22 L-48,30 M42,22 L50,30 M-12,-44 L-22,-40" stroke="#A88B6F" strokeWidth={2} />
    </>
  );

  const head = (
    <>
      <circle cx={-66} cy={6} r={13} fill={skin} {...ol} />
      <circle cx={66} cy={6} r={13} fill={skin} {...ol} />
      <ellipse cx={0} cy={0} rx={66} ry={72} fill={skin} {...ol} />
      {beard}{eyes}{brows}{glasses}{mouth}{tears}{hairFront}
    </>
  );

  const aL = armL - sw * 1.3;
  const aR = armR + sw * 1.3;
  return (
    <g transform={`translate(${x + tx} ${y + ty + bob}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <pattern id="lungiPat" width={26} height={26} patternUnits="userSpaceOnUse">
          <rect width={26} height={26} fill="#4E7FA8" /><rect width={13} height={26} fill="rgba(255,255,255,.22)" /><rect width={26} height={13} fill="rgba(20,40,80,.28)" />
        </pattern>
      </defs>
      {hairBack}{legs}{torso}{bagEl}
      {arm(-1, aL, propL)}{arm(1, aR, propR)}
      <rect x={-17} y={-364} width={34} height={46} fill={skin} {...ol} />
      <g transform={`translate(${look * 4} -420)`}>{head}</g>
    </g>
  );
};
