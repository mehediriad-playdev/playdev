import React from 'react';
import {Character, Expr} from './Character';
import {Camera, FadeLayer, Pop, Fly, Pill, Bubble, Thought, Stamp, PaperCard, Stage, useT, ip, wi, FONT, INK} from './lib';
import {BookG, LetterG, PencilG, PhoneG, UmbrellaG, SuitcaseG, PackG, CoinIcon, ClockIcon, CapIcon, CalendarIcon, PlaneIcon, BulbIcon, SpeechIcon, HourglassIcon, EnvelopeIcon, CheckCircle, CrossMark, CheckMark, LetterIcon, Rain, Ic} from './Icons';
import {BookshopBack, BookshopFront, TeaBack, LibraryBack, LibraryFront, NightBack, NightFront, VerandaBack, AirportBack, CleanBack} from './Bg';

const IDLE = [[0, 1, 960, 540], [9999, 1, 960, 540]];
const GREEN = '#6B8E4E';
const cardBox: React.CSSProperties = {background: '#FFFDF6', border: `4px solid ${INK}`, borderRadius: 32, boxShadow: '0 12px 0 rgba(0,0,0,.14)', fontFamily: FONT, color: INK};

const IconCard: React.FC<{icon: React.ReactNode; title: string; sub?: string}> = ({icon, title, sub}) => (
  <div style={{...cardBox, display: 'flex', alignItems: 'center', gap: 30, padding: '26px 52px'}}>
    {icon}
    <div><div style={{fontSize: 72, fontWeight: 700}}>{title}</div>{sub && <div style={{fontSize: 44, fontWeight: 600, color: '#E0457B'}}>{sub}</div>}</div>
  </div>
);

/* ===================== সিন ১ — নীলক্ষেতের দোকান (০:০০–০:৪১) ===================== */
export const Scene1: React.FC = () => {
  const t = useT();
  const paperOpen = ip(t, [12.2, 13.98], [0, 1]);
  const aArmR = ip(t, [8.5, 9.6], [12, -62]);
  const aExpr: Expr = wi(t, 19.4, 22.3) ? 'surprised' : wi(t, 22.3, 35) ? 'worry' : 'neutral';
  const rExpr: Expr = wi(t, 30.84, 34.46) ? 'think' : wi(t, 0, 8.8) ? 'worry' : 'neutral';
  const letter = t >= 8.9 ? <g transform="translate(0 -62)"><LetterG open={paperOpen} s={0.9} /></g> : null;
  return (
    <>
      <Camera keys={[[0, 1, 960, 540], [19.4, 1, 960, 540], [20.4, 1.45, 1260, 480], [22.3, 1.45, 1260, 480], [23.2, 1, 960, 540], [9999, 1, 960, 540]]}>
        <FadeLayer from={0} to={37.25} fin={0.01}>
          <Stage>
            <BookshopBack />
            <Character kind="rahim" x={800} y={905} expr={rExpr} speaking={wi(t, 0.22, 8.8)} armL={-48} armR={wi(t, 0.22, 8.8) ? 40 : 12} look={0.6} seed={2} />
            <Character kind="arif28" x={1300} y={900} expr={aExpr} armL={14} propL={<g transform="translate(0 -30)"><BookG s={0.55} c={GREEN} /></g>} armR={aArmR} propR={letter} look={-0.6} />
            <BookshopFront />
          </Stage>
        </FadeLayer>
        <FadeLayer from={37.0} to={42} fin={0.25}>
          <Stage>
            <TeaBack steam />
            <Character kind="arif28" pose="bench" x={640} y={900} expr="sad" armL={-52} armR={-52} propR={<g transform="translate(-14 -44)"><BookG s={0.6} c={GREEN} /></g>} />
          </Stage>
        </FadeLayer>
      </Camera>
      <Pill from={0.3} to={6.5} text="নীলক্ষেত, ঢাকা · এখন" color="#2E86AB" />
      <Pop from={0.22} to={8.8} x={800} y={250} kind="up"><Bubble w={920} size={42} tailX={0} text="বাবা, এই বইয়ের ভেতরে কিন্তু একটা [[কাগজ]] ঢোকানো আছে। বইটা নিলে কাগজটা আমি আর ফেরত দিতে পারব না।" /></Pop>
      <Pop from={7.6} to={9.0} x={1300} y={330}><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 150, color: '#E0457B'}}>!</div></Pop>
      <Pop from={22.3} to={25.5} x={960} y={270} rot={-2}><PaperCard w={1150} size={66}>“নুসরাত, তোমাকে একটা [[কথা]] বলার ছিল।”</PaperCard></Pop>
      <Pop from={25.5} to={28.1} x={960} y={300} rot={-6}><Stamp>৭ বছর আগে</Stamp></Pop>
      <Pop from={28.86} to={31.1} x={960} y={300} rot={5}><Stamp color="#2E6FB3">কখনো পৌঁছায়নি</Stamp></Pop>
      <Fly from={35.3} to={36.9} x0={1260} y0={520} x1={900} y1={650}><CoinIcon /></Fly>
    </>
  );
};

/* ===================== সিন ২ — লাইব্রেরি, ফ্ল্যাশব্যাক (০:৪১–১:১৮) ===================== */
const MarginCard: React.FC = () => {
  const t = useT();
  const p = ip(t, [65.9, 68.8], [0, 1]);
  return (
    <div style={{...cardBox, padding: '20px 30px'}}>
      <Ic w={420} h={260}>
        <rect x={-200} y={-110} width={196} height={220} rx={8} fill="#FFFBEA" stroke={INK} strokeWidth={3} />
        <rect x={4} y={-110} width={196} height={220} rx={8} fill="#FFFBEA" stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-170} x2={-34} y1={-70 + i * 44} y2={-70 + i * 44} stroke="#B9AC8C" strokeWidth={4} />)}
        {[0, 1, 2].map((i) => {
          const q = Math.max(0, Math.min(1, p * 3 - i));
          return <line key={i} x1={34} x2={170} y1={-50 + i * 50} y2={-50 + i * 50} stroke="#5B6B8C" strokeWidth={6} strokeLinecap="round" strokeDasharray={136} strokeDashoffset={136 * (1 - q)} />;
        })}
        <g transform={`translate(${60 + p * 90} ${40 - p * 40})`}><PencilG /></g>
      </Ic>
    </div>
  );
};

export const Scene2: React.FC = () => {
  const t = useT();
  const bookX = ip(t, [61.28, 63.6, 64.0, 65.6], [700, 1180, 1180, 700]);
  const writing = wi(t, 48.7, 53.9);
  const shuttle = wi(t, 69.22, 74.94);
  const ph = (t - 69.22) * 2.4;
  const nSpeak = wi(t, 74.94, 78.22);
  return (
    <>
      <Camera flash keys={[[41.38, 1, 960, 540], [74.5, 1.05, 1000, 550], [74.94, 1.4, 1280, 520], [78.2, 1.4, 1280, 520], [78.45, 1, 960, 540], [9999, 1, 960, 540]]}>
        <FadeLayer from={41.38} to={79} fin={0.01}>
          <Stage>
            <LibraryBack />
            <Character kind="arif21" pose="table" x={640} y={960} expr={wi(t, 55.2, 61.3) ? 'think' : 'neutral'} armL={-56} armR={-56} look={0.5} />
            <Character kind="nusrat" pose="table" x={1280} y={960} expr="smile" speaking={nSpeak} armL={-56} armR={writing ? -56 + Math.sin(t * 8) * 5 : -56}
              propR={writing ? <g transform="translate(0 -10)"><PencilG /></g> : null} look={-0.5} seed={3} />
            <LibraryFront />
            <g transform="translate(1340 700)"><BookG s={0.8} c="#7D4E9F" /></g>
            <g transform={`translate(${bookX} 700)`}><BookG s={0.8} c="#2E86AB" /></g>
            {shuttle && <g transform={`translate(${960 + 310 * Math.sin(ph)} ${640 - Math.abs(Math.cos(ph)) * 40})`}><BookG s={0.6} c="#E0A526" /></g>}
          </Stage>
        </FadeLayer>
        <Pop from={74.94} to={78.22} x={1280} y={300} kind="up"><Bubble w={820} size={44} text="তোমার এই লাইনটার সাথে আমি একমত না। কাল বলব [[কেন]]।" /></Pop>
      </Camera>
      <Pill from={41.5} to={48.5} text="৭ বছর আগে · বিশ্ববিদ্যালয় লাইব্রেরি" color="#8E6BBF" />
      <Pop from={55.26} to={58.8} x={960} y={300}>
        <div style={{...cardBox, display: 'flex', alignItems: 'center', gap: 30, padding: '20px 50px'}}>
          <ClockIcon s={190} p={-(t - 55.26) * 0.25} />
          <div style={{fontSize: 70, fontWeight: 700}}>১০ মিনিট আগে</div>
        </div>
      </Pop>
      <Pop from={65.7} to={69.2} x={960} y={330}><MarginCard /></Pop>
    </>
  );
};

/* ===================== সিন ৩ — স্কলারশিপ ও চিঠি (১:১৮–১:৩৯) ===================== */
const Attempts: React.FC = () => {
  const t = useT();
  const marks = [{a: 87.4, ok: false}, {a: 88.0, ok: false}, {a: 88.6, ok: false}, {a: 89.6, ok: true}];
  return (
    <div style={{...cardBox, padding: '24px 44px 30px', textAlign: 'center'}}>
      <div style={{fontSize: 46, fontWeight: 700}}>চিঠি লেখার চেষ্টা</div>
      <div style={{display: 'flex', gap: 22, justifyContent: 'center', marginTop: 20}}>
        {marks.map((m, i) => {
          const on = t >= m.a;
          return (
            <div key={i} style={{width: 96, height: 96, borderRadius: 48, border: `4px solid ${INK}`, background: on ? (m.ok ? '#4CB782' : '#E0576A') : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, fontWeight: 700}}>
              {on ? (m.ok ? <CheckMark /> : <CrossMark />) : i + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Scene3: React.FC = () => {
  const t = useT();
  const open = ip(t, [90.64, 91.6], [1, 0]);
  const lx = ip(t, [91.7, 93.3], [700, 1000]);
  const ly = ip(t, [91.7, 93.3], [664, 690]);
  const lop = ip(t, [93.2, 93.5], [1, 0]);
  const balls = [87.6, 88.2, 88.7];
  return (
    <>
      <Camera flash keys={IDLE}>
        <FadeLayer from={78.45} to={84.75} fin={0.01}>
          <Stage>
            <CleanBack ground />
            <Character kind="nusrat" x={520} y={900} expr="smile" speaking={wi(t, 78.68, 81)} armR={wi(t, 79, 80.6) ? 105 + Math.sin(t * 10) * 12 : 8} seed={3} look={0.4} />
            <Character kind="arif21" x={1400} y={900} expr={t < 81.8 ? 'surprised' : 'worry'} look={-0.4} />
          </Stage>
        </FadeLayer>
        <FadeLayer from={84.45} to={96.55} fin={0.3}>
          <Stage>
            <NightBack />
            <Character kind="arif21" pose="table" x={700} y={960} expr={t < 89.6 ? 'worry' : 'smile'} armL={-56} armR={-56 + (t < 90.6 ? Math.sin(t * 9) * 5 : 0)} propR={t < 90.6 ? <g transform="translate(0 -10)"><PencilG /></g> : null} look={0.3} />
            <NightFront />
            {balls.map((b, i) => t >= b && <circle key={i} cx={930 + i * 58} cy={702} r={20 * ip(t, [b, b + 0.2], [0, 1])} fill="#F3EBD2" stroke={INK} strokeWidth={2.5} />)}
            {t >= 85 && t < 93.5 && <g transform={`translate(${t < 91.7 ? 700 : lx} ${t < 91.7 ? 664 : ly})`} opacity={t < 91.7 ? 1 : lop}><LetterG open={open} s={0.75} /></g>}
            <g transform="translate(1030 690)"><BookG s={0.9} c="#C0392B" /></g>
          </Stage>
        </FadeLayer>
        <FadeLayer from={96.3} to={99.6} fin={0.25}>
          <Stage>
            <CleanBack ground />
            <Character kind="arif21" bag walk x={ip(t, [96.3, 99.4], [300, 1500])} y={900} expr="smile" look={1} />
          </Stage>
        </FadeLayer>
      </Camera>
      <Pop from={79.0} to={81.8} x={960} y={300}><IconCard icon={<CapIcon s={200} />} title="স্কলারশিপ" sub="কানাডা" /></Pop>
      <Pop from={81.8} to={84.7} x={960} y={300}>
        <div style={{...cardBox, display: 'flex', alignItems: 'center', gap: 20, padding: '20px 50px'}}>
          <CalendarIcon s={200} label="১" sub="মাস" />
          <div style={{transform: `translateX(${ip(t, [81.8, 84.5], [-40, 60])}px)`}}><PlaneIcon s={240} /></div>
        </div>
      </Pop>
      <Pop from={87.3} to={90.8} x={1450} y={300}><Attempts /></Pop>
    </>
  );
};

/* ===================== সিন ৪ — অপেক্ষা ও এয়ারপোর্ট (১:৩৯–২:৩১) ===================== */
const FRIENDS = [{x: 520, c: '#E86A92', s: 0}, {x: 700, c: '#6FB1E0', s: 1}, {x: 1330, c: '#7BC67E', s: 2}, {x: 1500, c: '#F2A65A', s: 3}, {x: 1680, c: '#B38BD9', s: 4}];
const HAIRS = ['#1E1E1E', '#4A2E1E', '#1E1E1E', '#2B2B2B', '#5A3A28'];

export const Scene4: React.FC = () => {
  const t = useT();
  const packA = wi(t, 133.78, 142.4);
  const packN = wi(t, 142.4, 149.3);
  const aArmL = ip(t, [133.78, 134.8, 141.4, 142.4], [14, 84, 84, 14]);
  const nArmR = ip(t, [141.6, 142.3], [8, 80]);
  const nx = ip(t, [144.6, 149.4], [780, -250]);
  const nExpr: Expr = wi(t, 142, 145.8) ? 'smile' : 'worry';
  const aExpr: Expr = wi(t, 133.78, 141.4) ? 'smile' : wi(t, 146.28, 151) ? 'sad' : 'worry';
  const um = t >= 107.6;
  const run = wi(t, 108.5, 110.5);
  return (
    <>
      <Camera flash
        keys={[[99.44, 1, 960, 540], [121.6, 1, 960, 540], [122.2, 1.3, 780, 500], [125.7, 1.3, 780, 500], [126.2, 1.3, 1180, 500], [129.5, 1.3, 1180, 500], [130.2, 1, 960, 540], [146.2, 1, 960, 540], [146.5, 1.12, 1180, 520], [150.9, 1.12, 1180, 520], [9999, 1, 960, 540]]}
        shake={[[146.28, 147.14, 3]]}>
        {/* সোমবার */}
        <FadeLayer from={99.44} to={106.3} fin={0.01}>
          <Stage>
            <LibraryBack />
            {FRIENDS.map((f, i) => <Character key={i} kind="extra" x={f.x} y={905} scale={0.9} color={f.c} hairColor={HAIRS[i]} seed={f.s} expr="smile" speaking={Math.sin(t * 3 + i * 2) > 0.3} />)}
            <Character kind="nusrat" pose="table" x={1000} y={960} expr="smile" speaking={Math.sin(t * 2.5) > 0.4} armL={-56} armR={-56} seed={3} />
            <Character kind="arif21" bag x={240} y={910} scale={1.05} expr={t < 103 ? 'worry' : 'sad'} armL={20 + Math.sin(t * 8) * 10} look={0.9} />
            <LibraryFront />
          </Stage>
        </FadeLayer>
        {/* বুধবার — বৃষ্টি */}
        <FadeLayer from={106.0} to={114.55} fin={0.3}>
          <Stage>
            <VerandaBack />
            <Character kind="arif21" x={620} y={900} expr="sad" look={1} cry={t > 112} />
            <Character kind="nusrat" x={run ? ip(t, [108.5, 110.4], [950, 2100]) : 950} y={900} walk={run} expr="smile" look={0.8} seed={3}
              armR={ip(t, [107.5, 108.2], [10, 100])} propR={um ? <UmbrellaG /> : null} />
            <Rain />
          </Stage>
        </FadeLayer>
        {/* শুক্রবার */}
        <FadeLayer from={114.3} to={122.2} fin={0.3}>
          <Stage>
            <LibraryBack />
            <Character kind="arif21" pose="table" x={640} y={960} expr={t < 118.66 ? 'smile' : 'sad'} armL={-56} armR={-56} look={0.6} />
            <rect x={1240} y={560} width={80} height={170} rx={10} fill="#8C5D36" stroke={INK} strokeWidth={2.5} />
            <LibraryFront />
          </Stage>
        </FadeLayer>
        {/* এয়ারপোর্ট */}
        <FadeLayer from={121.98} to={151.5} fin={0.3}>
          <Stage>
            <AirportBack />
            <Character kind="nusrat" x={nx} y={905} walk={wi(t, 144.6, 149.4)} expr={nExpr} speaking={wi(t, 121.98, 125.74)} seed={3} look={wi(t, 144.6, 149.4) ? -1 : 0.5}
              armL={10} propL={<g transform="translate(-6 0)"><SuitcaseG /></g>} armR={nArmR} propR={packN ? <g transform="translate(0 -22)"><PackG /></g> : null} />
            <Character kind="arif21" bag x={1180} y={905} expr={aExpr} speaking={wi(t, 126.24, 129.46)} look={-0.6} cry={t > 148} tremble={wi(t, 146.28, 151) ? 1.5 : 0}
              armL={aArmL} propL={packA ? <g transform="translate(0 -20)"><PackG /></g> : null}
              armR={t >= 147.14 ? -50 : 8} propR={t >= 147.14 ? <g transform="translate(-12 -44)"><BookG s={0.6} c={GREEN} /></g> : null} />
          </Stage>
        </FadeLayer>
        <Pop from={118.66} to={121.98} x={1280} y={420}><LetterIcon s={1.1} /></Pop>
        <Pop from={121.98} to={125.74} x={780} y={300} kind="up"><Bubble w={700} size={42} text="আরিফ, আমি তোমাকে একটা [[কথা]] বলতাম, কিন্তু..." /></Pop>
        <Pop from={126.24} to={129.46} x={1180} y={300} kind="up"><Bubble w={680} size={42} text="দেরি হয়ে যাচ্ছে তোমার... গেটের [[লাইনটা]] বড় হচ্ছে।" /></Pop>
        <Pop from={130.14} to={133.1} x={780} y={320} kind="up"><div style={{fontFamily: FONT, fontWeight: 700, fontSize: 100, color: '#6E7B8B'}}>কিন্তু…</div></Pop>
        <Pop from={149.0} to={150.9} x={1180} y={330}><LetterIcon s={0.9} /></Pop>
      </Camera>
      <Pill from={99.5} to={106} text="সোমবার" color="#2E86AB" />
      <Pill from={106.1} to={114.3} text="বুধবার" color="#5B6B8C" />
      <Pill from={114.4} to={121.9} text="শুক্রবার" color="#E08A3C" />
      <Pill from={122} to={128} text="এয়ারপোর্ট · ফ্লাইটের দিন" color="#2A9D8F" />
    </>
  );
};

/* ===================== সিন ৫ — আজকের আরিফ, ফোনের মেসেজ (২:৩১–৩:১৭) ===================== */
const Msg: React.FC<{at: number; me?: boolean; text: string}> = ({at, me = false, text}) => {
  const t = useT();
  if (t < at) return null;
  const f = Math.min(1, (t - at) * 6);
  return (
    <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 690, background: me ? '#CFE8FF' : '#fff', border: `3px solid ${INK}`, borderRadius: me ? '30px 30px 6px 30px' : '30px 30px 30px 6px', padding: '14px 26px 18px', fontFamily: FONT, fontWeight: 600, fontSize: 34, lineHeight: 1.45, color: INK, transform: `scale(${0.88 + 0.12 * f})`, transformOrigin: me ? '100% 100%' : '0 100%', opacity: f}}>
      {text}
    </div>
  );
};

const ChatPanel: React.FC<{from: number; to: number}> = ({from, to}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const o = Math.min(1, (t - from) * 4, (to - t) * 5);
  const typing = wi(t, 169.9, 170.78);
  return (
    <div style={{position: 'absolute', left: 1000, top: 100, width: 860, background: '#F4F7FB', border: `4px solid ${INK}`, borderRadius: 36, boxShadow: '0 14px 0 rgba(0,0,0,.15)', opacity: o, overflow: 'hidden', paddingBottom: 24}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 28px', background: '#fff', borderBottom: `3px solid ${INK}`, fontFamily: FONT}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: '#F2A65A', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 34}}>ন</div>
        <div><div style={{fontWeight: 700, fontSize: 38, lineHeight: 1.1}}>নুসরাত</div><div style={{fontSize: 24, color: '#4CB782', fontWeight: 600}}>অনলাইন</div></div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, padding: '22px 24px 0'}}>
        <Msg at={168.4} me text="নুসরাত, কেমন আছো? সাত বছর আগে এয়ারপোর্টে তুমি আমাকে একটা কথা বলতে চেয়েছিলে। আমি শুনিনি।" />
        {typing && (
          <div style={{alignSelf: 'flex-start', display: 'flex', gap: 10, padding: '18px 26px', background: '#fff', border: `3px solid ${INK}`, borderRadius: 30}}>
            {[0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: '#8A94A6', transform: `translateY(${Math.sin(t * 12 + i) * 5}px)`}} />)}
          </div>
        )}
        <Msg at={170.78} text="আমি জিজ্ঞেস করতে চেয়েছিলাম, ফিরে এলে তুমি কি অপেক্ষা করবে।" />
        <Msg at={176.9} text="তুমি এমনভাবে লাইনের কথা বললে... আমি ভাবলাম তুমি শুনতে চাও না।" />
        <Msg at={183.16} text="এখন আমার একটা ছোট মেয়ে আছে, আরিফ। কিন্তু ভালো লাগল, তুমি জিজ্ঞেস করলে।" />
      </div>
    </div>
  );
};

export const Scene5: React.FC = () => {
  const t = useT();
  const expr: Expr = t < 160.78 ? 'sad' : t < 165.96 ? 'surprised' : t < 176.9 ? 'think' : t < 183.16 ? 'worry' : t < 186.2 ? 'sad' : 'smile';
  const phone = wi(t, 166.5, 197.2);
  return (
    <>
      <Camera keys={[[150.94, 1, 960, 540], [165.9, 1, 960, 540], [167.6, 1.35, 620, 500], [168.3, 1.35, 620, 500], [169.0, 1, 960, 540], [9999, 1, 960, 540]]}>
        <FadeLayer from={150.94} to={197.2} fin={0.01}>
          <Stage>
            <TeaBack />
            <Character kind="arif28" pose="bench" x={620} y={900} expr={expr} cry={wi(t, 183.16, 186.2)} look={0.3}
              armL={t < 189 ? -58 : 8} propL={t < 189 ? <g transform="translate(0 -46)"><LetterG open={1} s={0.7} /></g> : null}
              armR={phone ? -58 : 8} propR={phone ? <g transform="translate(0 -34)"><PhoneG /></g> : null} />
          </Stage>
        </FadeLayer>
        <Pop from={155.6} to={160.78} x={620} y={235}><Thought w={300}><SpeechIcon s={110} /></Thought></Pop>
        <Pop from={160.78} to={165.96} x={620} y={235}><Thought w={300}><BulbIcon s={110} /></Thought></Pop>
        <Pop from={165.96} to={168.4} x={620} y={235}><Thought w={300}><span style={{fontSize: 110, lineHeight: 1.1}}>?</span></Thought></Pop>
      </Camera>
      <Pill from={151} to={157} text="এখন · চায়ের দোকান" color="#2E86AB" />
      <ChatPanel from={168.4} to={188.9} />
      <Fly from={189.7} to={192.0} x0={680} y0={620} x1={1500} y1={420} arc={-160}><LetterIcon s={1.1} /></Fly>
      <Pop from={194.82} to={197.1} x={1300} y={420}><Bubble w={820} size={64} tail={false} text="দেরি হলো, কিন্তু [[পৌঁছাল]]।" /></Pop>
      <Pop from={195.6} to={197.1} x={1300} y={640}><CheckCircle s={110} /></Pop>
    </>
  );
};

/* ===================== সিন ৬ — শেষ শিক্ষা (৩:১৭–৩:৩৫) ===================== */
export const Scene6: React.FC = () => {
  const t = useT();
  const cards: [number, number, string][] = [
    [197.1, 202.54, 'সব [[ভালোবাসা]] সংসার পর্যন্ত পৌঁছায় না, আর আরিফের গল্পটাও পৌঁছায়নি।'],
    [202.54, 209.46, 'কিন্তু যে [[কথাটা]] সময়মতো বলা হয় না, সেটা সাত বছর ধরে মানুষের ভেতরে অপেক্ষা করে বসে থাকে।'],
    [209.46, 216, 'আর [[অপেক্ষা]] শেষ হয় তখনই, যখন সে কথাটা শেষ পর্যন্ত বলে ফেলে, উত্তর যা-ই হোক।'],
  ];
  return (
    <>
      <FadeLayer from={197.1} to={216} fin={0.01}><Stage><CleanBack /></Stage></FadeLayer>
      {cards.map(([a, b, tx], i) => <Pop key={i} from={a} to={b} x={960} y={380} kind="up"><PaperCard w={1400} size={62}><span><span dangerouslySetInnerHTML={{__html: tx.replace(/\[\[(.*?)\]\]/g, '<b style="color:#E0457B">$1</b>')}} /></span></PaperCard></Pop>)}
      <Fly from={197.4} to={202.4} x0={560} y0={800} x1={1360} y1={800} arc={-90}><EnvelopeIcon s={190} /></Fly>
      <Pop from={202.7} to={209.4} x={960} y={810}><HourglassIcon s={190} p={ip(t, [202.7, 209.2], [0, 1])} /></Pop>
      <Pop from={209.7} to={216} x={960} y={810}><div style={{display: 'flex', alignItems: 'center', gap: 30}}><EnvelopeIcon s={200} open /><CheckCircle s={100} /></div></Pop>
    </>
  );
};
