// Creative covers: every cover shows that episode's own tactical moment (frozen from its board scene),
// framed by one of 5 layouts and a unique colour pair per episode. No photos, no real people.
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, F} from './theme';
import {AOFWordmark} from './components';
import {Board, ShotMap, Heatmap} from './engine';
import {Radar, Network, GoalFrame} from './engine2';
import {Athlete} from './people';

type Any = any;

// 20 distinct palettes: [bgTop, bgBottom, accent, highlight]
const PAL: [string, string, string, string][] = [
  ['#0B1E5B', '#040B1C', '#2F7BFF', '#F5C518'],
  ['#3A0B1E', '#0A0410', '#FF4D4F', '#FFD9A0'],
  ['#05332A', '#02120E', '#22D3EE', '#F5C518'],
  ['#2B1A00', '#0C0700', '#F28A35', '#FFFFFF'],
  ['#1D0B3A', '#07040F', '#A06BFF', '#22D3EE'],
  ['#00303D', '#020E14', '#8FD8FF', '#F28A35'],
  ['#2E2A05', '#0B0A01', '#C9A343', '#FFFFFF'],
  ['#3B0A33', '#0D020C', '#FF5FC8', '#F5C518'],
  ['#08243F', '#030A14', '#F5C518', '#22D3EE'],
  ['#0F2F12', '#040D05', '#5BE37D', '#FFFFFF'],
  ['#3A1405', '#0E0502', '#FF7A2F', '#8FD8FF'],
  ['#0A1A3A', '#03060F', '#22D3EE', '#FF4D4F'],
  ['#2A0710', '#0A0204', '#F5C518', '#FF4D4F'],
  ['#062B33', '#010B0E', '#5BE3C8', '#F5C518'],
  ['#25103D', '#08040F', '#F28A35', '#A06BFF'],
  ['#11163A', '#04050F', '#FF4D4F', '#F5C518'],
  ['#1E2B0A', '#080C02', '#D7F25C', '#FFFFFF'],
  ['#33060A', '#0C0102', '#FFFFFF', '#F5C518'],
  ['#062038', '#020810', '#2F7BFF', '#5BE37D'],
  ['#2C1F00', '#0B0800', '#F5C518', '#2F7BFF'],
];

const hlc = (t: string, col: string) => ({__html: String(t).replace(/\*(.+?)\*/g, `<span style="color:${col}">$1</span>`)});

// Frozen tactical board from the episode's richest board scene
const FrozenBoard: React.FC<{spec: Any}> = ({spec}) => {
  const sc: Any[] = spec.scenes;
  const boards = sc.map((s, i) => ({s, i})).filter((o) => o.s.type === 'board');
  const alt = sc.map((s, i) => ({s, i})).find((o) => ['shotmap', 'radar', 'goal', 'network', 'heatmap'].includes(o.s.type));
  if (!boards.length && !alt) return null;
  const score = (s: Any) => ['arrows', 'pens', 'zones', 'lanes', 'gaps', 'shadows', 'lines', 'spot', 'trails'].filter((k) => s[k]).length;
  const best = boards.length ? boards.reduce((a, b) => (score(b.s) > score(a.s) ? b : a)) : (alt as Any);
  const next = sc[best.i + 1];
  const len = (next ? next.from : spec.durationFrames) - best.s.from;
  const s = {...best.s, header: undefined, quiz: undefined, var: undefined, freeze: undefined, shake: undefined, cam: undefined, tilt: undefined, chips: [], dataTag: false};
  const Comp: Any = {board: Board, shotmap: ShotMap, radar: Radar, goal: GoalFrame, network: Network, heatmap: Heatmap}[s.type as string];
  return (
    <Sequence from={-Math.round(len * 0.72)} durationInFrames={100000}>
      <Comp s={s} />
    </Sequence>
  );
};

// crop window of the 1080x1920 board render (board lives roughly y 420..1260)
const BoardWindow: React.FC<{spec: Any; w: number; h: number; scale: number; dy?: number; style?: React.CSSProperties}> = ({spec, w, h, scale, dy = 0, style}) => (
  <div style={{position: 'absolute', width: w, height: h, overflow: 'hidden', ...style}}>
    <div style={{position: 'absolute', width: 1080, height: 1920, left: (w - 1080 * scale) / 2, top: -420 * scale + dy, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <FrozenBoard spec={spec} />
    </div>
  </div>
);

const Top: React.FC<{n: number; acc: string}> = ({n, acc}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 150, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5}}>
    <AOFWordmark size={60} />
    <div style={{padding: '10px 22px', borderRadius: 999, border: `3px solid ${acc}`, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: 2}}>EP {String(n).padStart(2, '0')}</div>
  </div>
);

const Foot: React.FC<{acc: string; label: string}> = ({acc, label}) => (
  <div style={{position: 'absolute', left: 60, bottom: 250, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: acc, letterSpacing: 5}}>{label}</div>
);

const LABELS = ['TACTICS', 'ANALYSIS', 'COACHING', 'SCOUTING', 'PATTERNS'];

export const CreativeCover: React.FC<{spec: Any}> = ({spec}) => {
  const n = parseInt(spec.id.replace(/\D/g, ''), 10) + (spec.id.startsWith('ta') ? 57 : 0);
  const [bg1, bg2, acc, hi] = PAL[(n - 31 + 40) % PAL.length];
  const layout = n % 5;
  const title = spec.cover as string;
  const bigWord = (title.match(/\*(.+?)\*/)?.[1] ?? title.split(' ')[0]).replace(/[?.:]/g, '');
  const label = LABELS[(n * 3) % LABELS.length];
  const bg = `radial-gradient(1200px 900px at ${20 + ((n * 37) % 60)}% ${25 + ((n * 23) % 40)}%, ${bg1}, ${bg2})`;

  const Title: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
    <div style={{position: 'absolute', left: 60, right: 60, fontFamily: F.head, fontWeight: 800, fontSize: size, lineHeight: 0.98, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,0.7)', zIndex: 4, ...style}} dangerouslySetInnerHTML={hlc(title, hi)} />
  );

  let body: React.ReactNode = null;
  if (layout === 0) {
    // 3D poster: board laid back in perspective, title below
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, perspective: 1400}}>
          <div style={{position: 'absolute', left: 40, top: 300, width: 1000, height: 900, transform: 'rotateX(32deg) rotateZ(-6deg)', transformOrigin: '50% 100%', boxShadow: `0 40px 120px ${acc}55`, borderRadius: 28, overflow: 'hidden', border: `4px solid ${acc}`}}>
            <BoardWindow spec={spec} w={1000} h={900} scale={1.02} />
          </div>
        </div>
        <Title size={112} style={{bottom: 330}} />
      </>
    );
  } else if (layout === 1) {
    // diagonal split: accent slab + tilted card, title on top
    body = (
      <>
        <div style={{position: 'absolute', left: -200, top: 900, width: 1600, height: 520, background: acc, transform: 'rotate(-12deg)', opacity: 0.9}} />
        <Title size={title.length > 22 ? 96 : 108} style={{top: 290}} />
        <div style={{position: 'absolute', left: 110, top: title.length > 22 ? 800 : 720, width: 860, height: 780, transform: 'rotate(4deg)', borderRadius: 30, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <BoardWindow spec={spec} w={860} h={780} scale={0.9} />
        </div>
      </>
    );
  } else if (layout === 2) {
    // giant outlined keyword behind the board
    body = (
      <>
        <div style={{position: 'absolute', left: -20, right: -20, top: 260, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: Math.min(300, Math.floor(1120 / Math.max(3, Math.max(...bigWord.split(' ').map((w) => w.length))))), whiteSpace: 'pre-line', lineHeight: 0.9, color: 'transparent', WebkitTextStroke: `5px ${acc}`, opacity: 0.85}}>{bigWord.split(' ').join('\n')}</div>
        <div style={{position: 'absolute', left: 140, top: 620, width: 800, height: 760, borderRadius: '50%', overflow: 'hidden', border: `6px solid ${acc}`, boxShadow: `0 0 90px ${acc}88`}}>
          <BoardWindow spec={spec} w={840} h={760} scale={0.95} />
        </div>
        <Title size={100} style={{bottom: 320, textAlign: 'center'}} />
      </>
    );
  } else if (layout === 3) {
    // tablet / analyst screen with a running athlete stepping out of it
    body = (
      <>
        <Title size={104} style={{top: 290}} />
        <div style={{position: 'absolute', left: 70, top: 700, width: 940, height: 760, borderRadius: 44, background: '#0A0F1E', border: '16px solid #1B2236', boxShadow: `0 0 0 3px ${acc}, 0 40px 100px rgba(0,0,0,0.7)`, overflow: 'hidden'}}>
          <BoardWindow spec={spec} w={908} h={728} scale={0.98} />
          <div style={{position: 'absolute', top: 18, left: 22, padding: '6px 14px', background: acc, color: C.navy900, fontFamily: F.body, fontWeight: 900, fontSize: 22, borderRadius: 8}}>● ANALYSIS</div>
        </div>
        <svg width={1080} height={1920} style={{position: 'absolute', zIndex: 3}}>
          <g transform={`translate(${n % 2 ? 860 : 220} 1560) scale(${n % 2 ? -1.15 : 1.15} 1.15)`}>
            <Athlete kind={n % 3 ? 'run' : 'dribble'} t={n * 0.7} color={hi} ball />
          </g>
        </svg>
      </>
    );
  } else {
    // spotlight + stripes, left-stacked title
    body = (
      <>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{position: 'absolute', left: -300, top: 260 + i * 70, width: 1700, height: 24, background: i % 2 ? hi : acc, transform: 'rotate(-28deg)', opacity: 0.35}} />
        ))}
        <div style={{position: 'absolute', left: 0, top: 380, width: 1080, height: 900, WebkitMaskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)', maskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)'}}>
          <BoardWindow spec={spec} w={1080} h={900} scale={1.05} />
        </div>
        <div style={{position: 'absolute', left: 60, bottom: 560, width: 18, height: 200, background: acc}} />
        <Title size={title.length > 26 ? 92 : 116} style={{bottom: 320, left: 100}} />
      </>
    );
  }

  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {body}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0) 14%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.45))', pointerEvents: 'none'}} />
      <Top n={n} acc={acc} />
      <Foot acc={acc} label={`ABDESS ON FOOTBALL · ${label}`} />
    </AbsoluteFill>
  );
};
