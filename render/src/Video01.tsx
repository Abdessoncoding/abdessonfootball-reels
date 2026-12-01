import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from './theme';
import {
  AMark, AOFWordmark, BrandBG, Captions, CornerBug, CredentialBadge, Dot, DrawArrow, LowerThird,
  PitchSVG, Plate, Player, Punch, SectionChip, clamp, ease, posAt,
} from './components';
import script from './script01.json';

const SEGS = script.segments;

/* ================= HOOK 0–74 ================= */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const whip = interpolate(f, [12, 16], [0, 1], clamp);
  const mins = Math.floor(interpolate(f, [16, 48], [0, 90], {...clamp, easing: ease}));
  const secs = Math.floor(interpolate(f, [16, 48], [0, 59], clamp));
  const snap = f >= 50;
  return (
    <AbsoluteFill>
      {f < 16 && (
        <AbsoluteFill style={{transform: `translateX(${-whip * 900}px)`, filter: `blur(${whip * 28}px)`}}>
          <Plate src="plate_wide.png" label="C-CAM WIDE 24mm" dur={16} zoomFrom={1.04} zoomTo={1.12} />
        </AbsoluteFill>
      )}
      {f >= 12 && (
        <AbsoluteFill style={{transform: `translateX(${(1 - whip) * 900}px)`, filter: `blur(${(1 - whip) * 28}px)`}}>
          <BrandBG />
          <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: snap ? 150 : 210, color: snap ? C.yellow : C.text, letterSpacing: 2, transform: `scale(${snap ? interpolate(f, [50, 56], [1.25, 1], clamp) : 1})`}}>
            {snap ? '60 SEC' : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`}
          </div>
          <div style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 64, color: C.muted, opacity: f > 20 ? 1 : 0}}>
            {snap ? '90 MIN → 60 SEC' : '90 MINUTES OF FOOTBALL'}
          </div>
          {/* progress bar */}
          <div style={{position: 'absolute', left: 140, right: 140, top: 960, height: 10, borderRadius: 5, background: 'rgba(120,170,255,0.16)'}}>
            <div style={{height: 10, borderRadius: 5, width: `${interpolate(f, [16, 48], [0, 100], clamp)}%`, background: snap ? C.yellow : C.cyan}} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================= STAKES 75–199 ================= */
const StakesA: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 62], [5, 88], clamp);
  return (
    <AbsoluteFill>
      <BrandBG pitchGlow={false} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 470, height: 500, borderRadius: 24, background: '#020611', border: '2px solid rgba(120,170,255,0.16)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={150} height={150} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill="none" stroke={C.muted} strokeWidth={4} /><polygon points="40,30 72,50 40,70" fill={C.muted} /></svg>
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 34, height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 4}}>
          <div style={{width: `${x}%`, height: 8, background: C.muted, borderRadius: 4}} />
        </div>
        <div style={{position: 'absolute', left: 30, bottom: 56, fontFamily: F.body, fontWeight: 600, fontSize: 26, color: C.slate}}>▶ 1×  · MATCH REPLAY</div>
      </div>
      <Punch text="WATCHING ≠ ANALYSING" delay={4} size={78} y={1040} />
    </AbsoluteFill>
  );
};

const StakesB: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <BrandBG pitchGlow={false} />
      <div style={{position: 'absolute', top: 470, width: '100%', display: 'flex', justifyContent: 'center', gap: 30}}>
        {[0, 1, 2].map((i) => {
          const p = spring({frame: f - i * 12, fps, config: {damping: 12, stiffness: 220}});
          return (
            <div key={i} style={{width: 270, height: 360, borderRadius: 20, background: C.navy800, border: '2px solid rgba(120,170,255,0.2)', transform: `scale(${1.4 - 0.4 * p})`, opacity: p, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 52, color: C.text}}>SAT</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 120, color: C.red, lineHeight: 1}}>✕</div>
              <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 22, color: C.muted, textAlign: 'center', padding: '0 14px'}}>Conceded from a turnover</div>
            </div>
          );
        })}
      </div>
      <Punch text="SAME MISTAKE. EVERY WEEKEND." delay={24} size={70} y={900} />
    </AbsoluteFill>
  );
};

/* ================= AUTHORITY 200–299 ================= */
const Authority: React.FC = () => {
  const f = useCurrentFrame();
  const bcam = f >= 60; // 10.4s punch to B-cam
  return (
    <AbsoluteFill>
      {!bcam ? (
        <Plate src="plate_suit.jpg" label="A-CAM MCU 35mm" dur={60} zoomFrom={1.0} zoomTo={1.04} dim={0.75} />
      ) : (
        <Sequence from={60} layout="none">
          <Plate src="plate_suit.jpg" label="B-CAM CU 85mm" dur={40} zoomFrom={1.55} zoomTo={1.62} originX="42%" originY="22%" dim={0.75} />
        </Sequence>
      )}
      <Sequence from={4}><LowerThird name="ABDESS" role="Video & Tactical Analyst" /></Sequence>
      <Sequence from={10}><CredentialBadge line1="AFC C LICENCE · 7 YRS COACHING IN UAE" line2="Video Analysis Specialist (Nacsport)" line2Delay={30} /></Sequence>
    </AbsoluteFill>
  );
};

/* ================= BEAT 1: CODE WINDOW 300–499 ================= */
const BUTTONS = ['BUILD-UP', 'HIGH PRESS', 'BALL WON', 'BALL LOST', 'TRANSITION +', 'TRANSITION −', 'CORNER FOR', 'CORNER AGAINST', 'SHOT', 'KEY PASS'];
const BTN_COL = [C.cyan, C.yellow, C.blue, C.red, C.cyan, C.orange, C.gold, C.orange, C.blue, C.ice];

const PiP: React.FC = () => (
  <div style={{position: 'absolute', right: 50, top: 300, width: 190, height: 190, borderRadius: 95, overflow: 'hidden', border: `5px solid ${C.blue}`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
    <Img src={staticFile('plate_suit.jpg')} style={{width: 420, position: 'absolute', left: -110, top: -40}} />
  </div>
);

const CodeWindow: React.FC<{revealStart?: number; clickAt?: number}> = ({revealStart = 70, clickAt = 125}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const winP = spring({frame: f, fps, config: {damping: 18}});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 520, height: 620, borderRadius: 22, background: C.navy800, border: '2px solid rgba(120,170,255,0.22)', transform: `translateY(${(1 - winP) * 80}px)`, opacity: winP, overflow: 'hidden'}}>
      <div style={{height: 64, background: '#0A1C44', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12}}>
        {[C.red, C.yellow, '#3BD16F'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
        <div style={{marginLeft: 16, fontFamily: F.body, fontWeight: 700, fontSize: 24, color: C.muted}}>CODE WINDOW · Matchday 14 · Game model v3</div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 24}}>
        {BUTTONS.map((b, i) => {
          const p = spring({frame: f - revealStart - i * 5, fps, config: {damping: 13, stiffness: 220}});
          const clicked = b === 'HIGH PRESS' && f >= clickAt;
          const flash = b === 'HIGH PRESS' ? interpolate(f, [clickAt, clickAt + 3, clickAt + 14], [0, 1, 0.35], clamp) : 0;
          return (
            <div key={b} style={{height: 86, borderRadius: 14, border: `3px solid ${BTN_COL[i]}`, background: clicked ? `rgba(245,197,24,${0.2 + flash * 0.5})` : 'rgba(4,11,28,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.body, fontWeight: 800, fontSize: 30, color: C.text, transform: `scale(${p})`, opacity: p}}>
              {b}
            </div>
          );
        })}
      </div>
      {/* cursor */}
      {f >= clickAt - 18 && (
        <svg width={44} height={44} viewBox="0 0 24 24" style={{position: 'absolute', left: interpolate(f, [clickAt - 18, clickAt], [700, 760], {...clamp, easing: ease}), top: interpolate(f, [clickAt - 18, clickAt], [420, 130], {...clamp, easing: ease})}}>
          <path d="M3 2 L3 20 L8 15 L11 22 L14 21 L11 14 L18 14 Z" fill="#fff" stroke="#000" strokeWidth={1.2} />
        </svg>
      )}
    </div>
  );
};

const Beat1: React.FC = () => (
  <AbsoluteFill>
    <BrandBG />
    <SectionChip num="01" text="CODE WINDOW" />
    <CodeWindow />
    <PiP />
  </AbsoluteFill>
);

/* ================= BEAT 2: TAGGING 500–699 ================= */
const ROWS = [
  {n: 'HIGH PRESS', c: C.yellow, count: 46},
  {n: 'BALL WON', c: C.blue, count: 38},
  {n: 'BALL LOST', c: C.red, count: 41},
  {n: 'TRANSITION', c: C.cyan, count: 52},
  {n: 'SET PIECE', c: C.gold, count: 37},
]; // total 214
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const TAGS = ROWS.flatMap((r, ri) => Array.from({length: r.count}, (_, k) => ({row: ri, t: hash(ri * 100 + k + 1) * 90, c: r.c})));

const MiniBoard: React.FC = () => {
  const f = useCurrentFrame();
  const k = 5.2, y0 = 70, y1 = 105;
  const st: [number, number][] = [[34, 84], [36, 97]];
  const p = interpolate(f, [8, 26], [0, 1], {...clamp, easing: ease});
  const sx = st[0][0] + (st[1][0] - st[0][0]) * p, sy = st[0][1] + (st[1][1] - st[0][1]) * p;
  return (
    <div style={{position: 'absolute', right: 60, top: 300, width: 68 * k + 8, borderRadius: 14, border: `3px solid ${C.yellow}`, overflow: 'hidden', background: C.navy900}}>
      <svg width={68 * k} height={(y1 - y0) * k} style={{display: 'block', margin: 4}}>
        <PitchSVG y0={y0} y1={y1} scale={k} />
        <Dot x={34 * k} y={(101 - y0) * k} team="opp" num={1} r={10} />
        <Dot x={24 * k} y={(94 - y0) * k} team="opp" num={4} r={10} />
        <Dot x={44 * k} y={(94 - y0) * k} team="opp" num={5} r={10} />
        <Dot x={sx * k} y={(sy - y0) * k} team="us" num={9} r={10} />
        <circle cx={33 * k} cy={(100 - y0) * k} r={5} fill="#fff" stroke="#000" />
      </svg>
    </div>
  );
};

const Beat2: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const minute = interpolate(f, [8, 136], [0, 90], clamp);
  const shown = TAGS.filter((t) => t.t <= minute).length;
  const barsP = spring({frame: f - 138, fps, config: {damping: 16}});
  const L = 120, R = 1020, top = 640;
  const tagFly = interpolate(f, [92, 104], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <BrandBG />
      <SectionChip num="02" text="TAGGING" />
      <div style={{position: 'absolute', left: 60, top: 450, fontFamily: F.head, fontWeight: 800, fontSize: 110, color: C.yellow, lineHeight: 1}}>
        {f < 138 ? shown : 214}<span style={{fontSize: 44, color: C.muted, marginLeft: 16}}>TAGS</span>
      </div>
      {f < 138 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: top - 30, height: 520, borderRadius: 22, background: C.navy800, border: '2px solid rgba(120,170,255,0.22)'}}>
          {ROWS.map((r, ri) => (
            <div key={r.n} style={{position: 'absolute', left: 20, top: 40 + ri * 90, fontFamily: F.body, fontWeight: 700, fontSize: 20, color: r.c, width: 200}}>{r.n}</div>
          ))}
          <svg width={960} height={520} style={{position: 'absolute', left: 0, top: 0}}>
            {ROWS.map((_, ri) => <line key={ri} x1={L - 60 + 140} x2={R - 80} y1={80 + ri * 90} y2={80 + ri * 90} stroke="rgba(120,170,255,0.14)" strokeWidth={2} />)}
            {TAGS.filter((t) => t.t <= minute).map((t, i) => {
              const x = L + 80 + (t.t / 90) * (R - L - 180);
              return <rect key={i} x={x} y={64 + t.row * 90} width={6} height={32} rx={2} fill={t.c} />;
            })}
            <line x1={L + 80 + (minute / 90) * (R - L - 180)} x2={L + 80 + (minute / 90) * (R - L - 180)} y1={40} y2={500} stroke={C.white} strokeWidth={3} />
            <text x={L + 80 + (minute / 90) * (R - L - 180)} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={24} fill={C.white}>{Math.floor(minute)}′</text>
          </svg>
          {f >= 60 && f < 110 && (
            <div style={{position: 'absolute', left: interpolate(tagFly, [0, 1], [560, 300]), top: interpolate(tagFly, [0, 1], [-120, 54]), padding: '8px 16px', borderRadius: 10, background: C.yellow, color: C.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 24, opacity: interpolate(f, [60, 66], [0, 1], clamp)}}>
              HIGH PRESS · 23:41
            </div>
          )}
        </div>
      ) : (
        <div style={{position: 'absolute', left: 60, right: 60, top: top - 30}}>
          {ROWS.map((r, ri) => (
            <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 26}}>
              <div style={{width: 250, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: C.text}}>{r.n}</div>
              <div style={{height: 54, width: r.count * 12 * barsP, background: r.c, borderRadius: 10}} />
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: r.c, opacity: barsP}}>{r.count}</div>
            </div>
          ))}
        </div>
      )}
      {f >= 60 && f < 110 && <Sequence from={60} layout="none"><MiniBoard /></Sequence>}
    </AbsoluteFill>
  );
};

/* ================= INTERRUPT 700–749 ================= */
const Interrupt: React.FC = () => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [0, 2, 4], [1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Plate src="plate_suit.jpg" label="B-CAM TIGHT CU 85mm" dur={50} zoomFrom={1.85} zoomTo={2.0} originX="42%" originY="20%" dim={0.7} />
      <Punch text="THE REAL SKILL ↓" delay={6} size={84} color={C.yellow} y={880} />
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};

/* ================= BEAT 3a: 214 → 8 (750–799) ================= */
const KEEP = [17, 48, 73, 101, 122, 150, 177, 203];
const Collapse: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [12, 38], [0, 1], {...clamp, easing: ease});
  const cols = 18, tw = 46, th = 40, gap = 4, x0 = 540 - (cols * (tw + gap)) / 2, y0 = 520;
  return (
    <AbsoluteFill>
      <BrandBG />
      <SectionChip num="03" text="CUT" />
      {Array.from({length: 214}, (_, i) => {
        const ki = KEEP.indexOf(i);
        const gx = x0 + (i % cols) * (tw + gap), gy = y0 + Math.floor(i / cols) * (th + gap);
        if (ki < 0) return <div key={i} style={{position: 'absolute', left: gx, top: gy, width: tw, height: th, borderRadius: 5, background: 'rgba(120,170,255,0.22)', opacity: 1 - t, transform: `scale(${1 - t * 0.5})`}} />;
        const tx = 120 + (ki % 4) * 215, ty = 600 + Math.floor(ki / 4) * 230;
        return (
          <div key={i} style={{position: 'absolute', left: gx + (tx - gx) * t, top: gy + (ty - gy) * t, width: tw + (195 - tw) * t, height: th + (200 - th) * t, borderRadius: 5 + 9 * t, background: C.navy800, border: `${2 + t * 2}px solid ${C.yellow}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 20 + 40 * t, color: C.yellow}}>
            {t > 0.6 ? ki + 1 : ''}
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1100, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 96, color: C.text}}>
        {Math.round(214 - 206 * t)} <span style={{color: C.muted, fontSize: 56}}>CLIPS</span>
      </div>
    </AbsoluteFill>
  );
};

/* ================= BEAT 3b: TACTICS BOARD clip 3/8 (800–924) ================= */
const K = 12, Y0 = 40, Y1 = 105, BX = 132, BY = 430;
const px = (x: number, y: number): [number, number] => [x * K, (y - Y0) * K];

const PLAYERS: Player[] = [
  // US (blue) 4-3-3, facing down; GK 1 is off-board at (34,5)
  {id: 'u2', team: 'us', num: 2, path: [[0, 12, 46]]},
  {id: 'u5', team: 'us', num: 5, path: [[40, 27, 44], [58, 30, 47]]},
  {id: 'u4', team: 'us', num: 4, path: [[40, 41, 44], [58, 46, 48]]},
  {id: 'u3', team: 'us', num: 3, path: [[40, 56, 46], [58, 60, 60]]},
  {id: 'u8', team: 'us', num: 8, path: [[40, 22, 64], [58, 30, 66]]},
  {id: 'u6', team: 'us', num: 6, path: [[40, 34, 58], [58, 42, 64]]},
  {id: 'u10', team: 'us', num: 10, path: [[40, 46, 64], [58, 58, 72], [70, 59, 72]]},
  {id: 'u7', team: 'us', num: 7, path: [[40, 16, 82], [58, 22, 84]]},
  {id: 'u9', team: 'us', num: 9, path: [[40, 34, 84], [56, 46, 90], [98, 46, 90], [118, 40, 98]]},
  {id: 'u11', team: 'us', num: 11, path: [[26, 52, 82], [44, 60, 86]]},
  // OPP (orange) 4-4-2, facing up
  {id: 'o1', team: 'opp', num: 1, path: [[0, 34, 101]]},
  {id: 'o3', team: 'opp', num: 3, path: [[0, 7, 88]]},
  {id: 'o4', team: 'opp', num: 4, path: [[0, 24, 94]]},
  {id: 'o5', team: 'opp', num: 5, path: [[0, 44, 94]]},
  {id: 'o2', team: 'opp', num: 2, path: [[0, 61, 88]]},
  {id: 'o11', team: 'opp', num: 11, path: [[0, 8, 70]]},
  {id: 'o6', team: 'opp', num: 6, path: [[0, 27, 76]]},
  {id: 'o8', team: 'opp', num: 8, path: [[0, 41, 76]]},
  {id: 'o7', team: 'opp', num: 7, path: [[40, 60, 70], [58, 62, 73]]},
  {id: 'o9', team: 'opp', num: 9, path: [[0, 28, 58]]},
  {id: 'o10', team: 'opp', num: 10, path: [[0, 40, 58]]},
];
const BALL: [number, number, number][] = [[12, 44, 94], [24, 61, 88], [58, 61, 88], [68, 59, 72], [86, 59, 72], [96, 46, 90], [98, 46, 90], [118, 40, 98]];

const Chip: React.FC<{text: string; color: string; at: number; until?: number; top: number}> = ({text, color, at, until = 9999, top}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 5, until, until + 5], [0, 1, 1, 0], clamp);
  return <div style={{position: 'absolute', left: 60, top, opacity: o, transform: `translateY(${(1 - Math.min(1, o)) * 14}px)`, padding: '10px 18px', borderRadius: 10, background: color, color: C.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 30}}>{text}</div>;
};

export const TacticsClip: React.FC = () => {
  const f = useCurrentFrame();
  const sIn = interpolate(f, [0, 10], [0.92, 1], {...clamp, easing: ease});
  const ball = posAt(BALL, f);
  const lw = posAt(PLAYERS.find((p) => p.id === 'u11')!.path, f);
  const trap = interpolate(f, [44, 44 + 8], [0, 1], {...clamp, easing: ease});
  const shadow = interpolate(f, [30, 38], [0, 1], clamp);
  const ring = 1 + 0.15 * Math.abs(Math.sin(f / 5));
  const burst = interpolate(f, [70, 84], [0, 1], clamp);
  const [lx, ly] = px(lw[0], lw[1]);
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 40, color: C.text}}>
        CLIP <span style={{color: C.yellow}}>3/8</span> · SIDELINE PRESS TRAP
      </div>
      <Chip text="TRIGGER: PASS TO FULL-BACK" color={C.white} at={12} until={66} top={362} />
      <Chip text="BALL WON · 4 s" color={C.yellow} at={72} top={362} />
      <div style={{position: 'absolute', left: BX, top: BY, transform: `scale(${sIn})`, transformOrigin: '50% 50%', borderRadius: 10, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
        <svg width={68 * K} height={(Y1 - Y0) * K} style={{display: 'block'}}>
          <PitchSVG y0={Y0} y1={Y1} scale={K} />
          {/* trap zone */}
          <rect x={50 * K} y={(66 - Y0) * K} width={18 * K} height={30 * K} fill={C.red} fillOpacity={0.35 * trap} stroke={C.red} strokeWidth={3} strokeOpacity={trap} transform={`translate(${59 * K * (1 - trap)} ${(81 - Y0) * K * (1 - trap)}) scale(${trap || 0.0001})`} />
          {trap > 0.9 && <text x={66 * K} y={(69 - Y0) * K} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill={C.red}>TRAP</text>}
          {/* cover shadow LW11 -> RCM 8 */}
          <polygon points={`${lx},${ly} ${px(37, 74)[0]},${px(37, 74)[1]} ${px(45, 78)[0]},${px(45, 78)[1]}`} fill={C.cyan} fillOpacity={0.18 * shadow} />
          {/* arrows */}
          <DrawArrow from={px(44, 94)} to={px(60, 88.5)} start={12} />
          <DrawArrow from={px(52, 82)} to={px(59.5, 85.5)} ctrl={px(60, 79)} start={26} dashed />
          <DrawArrow from={px(46, 64)} to={px(57.5, 71.5)} start={40} dashed />
          <DrawArrow from={px(56, 46)} to={px(59.8, 59)} start={40} dashed />
          <DrawArrow from={px(34, 84)} to={px(45.5, 89.5)} start={40} dashed />
          <DrawArrow from={px(61, 87.5)} to={px(59.3, 73)} start={58} />
          <DrawArrow from={px(59, 72)} to={px(46.5, 89.3)} start={86} />
          <DrawArrow from={px(46, 90)} to={px(40.5, 97.5)} start={96} dashed />
          {/* key player ring */}
          {f >= 26 && <circle cx={lx} cy={ly} r={24 * ring} fill="none" stroke={C.yellow} strokeWidth={4} />}
          {/* players */}
          {PLAYERS.map((p) => {
            const [x, y] = posAt(p.path, f);
            const [sx, sy] = px(x, y);
            return <Dot key={p.id} x={sx} y={sy} team={p.team} num={p.num} />;
          })}
          {/* ball won burst */}
          {burst > 0 && burst < 1 && <circle cx={px(59, 72)[0]} cy={px(59, 72)[1]} r={20 + burst * 60} fill="none" stroke={C.yellow} strokeWidth={5} strokeOpacity={1 - burst} />}
          <circle cx={px(ball[0] + 1.4, ball[1] + 1.4)[0]} cy={px(ball[0] + 1.4, ball[1] + 1.4)[1]} r={7} fill="#fff" stroke="#000" strokeWidth={2} />
          {/* off-board GK indicator */}
          <g transform={`translate(${34 * K} 6)`}>
            <rect x={-46} y={0} width={92} height={30} rx={8} fill="rgba(4,11,28,0.8)" stroke={C.blue} strokeWidth={2} />
            <text x={0} y={21} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={18} fill={C.text}>GK 1 ↑</text>
          </g>
          <text x={10} y={(Y1 - Y0) * K - 12} fontFamily="Inter" fontWeight={700} fontSize={18} fill={C.muted}>11 v 11 · half-pitch view</text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* ================= BEAT 4: REPORT 925–1029 + MEETING 1030–1149 ================= */
const Report: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f, fps, config: {damping: 17}});
  const good = ['Sideline press trap: 6 regains', 'Third-man runs vs mid block', 'Rest defence on our corners'];
  const bad = ['Second balls after goal kicks', 'Late shift to the weak side', 'Box occupation on crosses'];
  return (
    <AbsoluteFill>
      <BrandBG />
      <SectionChip num="04" text="REPORT + MEETING" />
      <div style={{position: 'absolute', left: 110, right: 110, top: 470, height: 680, borderRadius: 18, background: '#F4F6FB', transform: `translateY(${(1 - p) * 900}px) rotate(${(1 - p) * 6 - 1.2}deg)`, padding: 40, boxShadow: '0 30px 80px rgba(0,0,0,0.5)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: C.navy900}}>MATCH REPORT · MD 14</div>
          <AMark size={44} />
        </div>
        <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 18, color: C.red, marginTop: 6}}>EXAMPLE DATA · illustration only</div>
        <div style={{marginTop: 26, fontFamily: F.body, fontWeight: 800, fontSize: 24, color: '#167A4B'}}>WHAT WE DO WELL</div>
        {good.map((g, i) => <div key={g} style={{fontFamily: F.body, fontWeight: 600, fontSize: 27, color: C.navy900, marginTop: 12, opacity: interpolate(f, [14 + i * 8, 20 + i * 8], [0, 1], clamp)}}>✓ {g}</div>)}
        <div style={{marginTop: 26, fontFamily: F.body, fontWeight: 800, fontSize: 24, color: '#C0392B'}}>WHAT WE FIX</div>
        {bad.map((g, i) => <div key={g} style={{fontFamily: F.body, fontWeight: 600, fontSize: 27, color: C.navy900, marginTop: 12, opacity: interpolate(f, [40 + i * 8, 46 + i * 8], [0, 1], clamp)}}>✕ {g}</div>)}
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 34, display: 'flex', justifyContent: 'space-between', fontFamily: F.body, fontWeight: 800, fontSize: 24, color: C.btnBot}}>
          <span>8 CLIPS ATTACHED</span><span>10-MIN STAFF MEETING</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Meeting: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = [['3', '✓', '#3BD16F'], ['3', '✕', C.red], ['1', 'CLIP EACH', C.yellow]];
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', right: 40, top: 262, padding: '8px 14px', borderRadius: 8, background: 'rgba(255,77,79,0.88)', color: '#fff', fontFamily: F.body, fontWeight: 700, fontSize: 22}}>PLACEHOLDER · L4 STAFF ROOM GIMBAL</div>
      {/* TV frame */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 380, height: 470, borderRadius: 18, border: '10px solid #1A1D24', background: C.navy900, overflow: 'hidden'}}>
        <div style={{transform: 'scale(0.46)', transformOrigin: '0 0', position: 'absolute', left: 120, top: -150, width: 1080, height: 1920}}>
          <TacticsClip />
        </div>
      </div>
      <div style={{position: 'absolute', top: 900, width: '100%', display: 'flex', justifyContent: 'center', gap: 40}}>
        {items.map(([n, l, c], i) => {
          const p = spring({frame: f - 6 - i * 12, fps, config: {damping: 12, stiffness: 200}});
          return (
            <div key={l} style={{textAlign: 'center', transform: `scale(${p})`}}>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 120, color: c, lineHeight: 1}}>{n}</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: C.text}}>{l}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================= TAKEAWAY 1150–1349 ================= */
const Takeaway: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 4, fps, config: {damping: 18}});
  const rule = "If a clip won't change Monday's session, cut it.";
  const chars = Math.floor(interpolate(f, [20, 80], [0, rule.length], clamp));
  const bcam = f >= 112;
  return (
    <AbsoluteFill>
      {!bcam ? (
        <Plate src="plate_suit.jpg" label="A-CAM MCU 35mm" dur={112} zoomFrom={1.0} zoomTo={1.05} dim={0.85} />
      ) : (
        <Sequence from={112} layout="none"><Plate src="plate_suit.jpg" label="B-CAM CU 85mm" dur={88} zoomFrom={1.5} zoomTo={1.58} originX="42%" originY="22%" dim={0.85} /></Sequence>
      )}
      <div style={{position: 'absolute', left: 60, right: 60, top: 330, padding: '34px 40px', borderRadius: 22, background: 'rgba(4,11,28,0.88)', borderLeft: `10px solid ${C.yellow}`, transform: `translateX(${(1 - p) * -120}px)`, opacity: p}}>
        <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 28, color: C.yellow, letterSpacing: 2}}>COACH'S TAKEAWAY · MONDAY MORNING</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 58, color: C.text, marginTop: 14, lineHeight: 1.1, minHeight: 200}}>
          {rule.slice(0, chars)}<span style={{opacity: f % 12 < 6 ? 1 : 0, color: C.yellow}}>|</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================= CTA / END CARD 1350–1499 ================= */
export const EndCard: React.FC<{cta?: string}> = ({cta = 'REQUEST AN ANALYSIS'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 16}});
  const b = spring({frame: f - 10, fps, config: {damping: 16}});
  const c = spring({frame: f - 22, fps, config: {damping: 14}});
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', top: 330, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * a})`, opacity: a}}>
        <AOFWordmark size={190} />
      </div>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: C.muted, opacity: a}}>ABDESS ON FOOTBALL</div>
      <div style={{position: 'absolute', top: 650, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: b}}>
        <div style={{width: 210, height: 210, borderRadius: 105, overflow: 'hidden', border: `6px solid ${C.blue}`}}>
          <Img src={staticFile('headshot.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 74, color: C.text, transform: `translateY(${(1 - b) * 30}px)`, opacity: b}}>{cta}</div>
      <div style={{position: 'absolute', top: 1010, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${c})`}}>
        <div style={{padding: '24px 54px', borderRadius: 999, background: `linear-gradient(${C.btnTop}, ${C.btnBot})`, fontFamily: F.body, fontWeight: 700, fontSize: 44, color: '#fff', boxShadow: '0 12px 40px rgba(47,123,255,0.45)'}}>
          abdesson.com/football →
        </div>
      </div>
      <div style={{position: 'absolute', top: 1500, width: '100%', textAlign: 'center', fontFamily: F.body, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.cyan, opacity: c}}>ANALYSE · PERFORM · INNOVATE.</div>
    </AbsoluteFill>
  );
};

/* ================= MASTER ================= */
export const Video01: React.FC<{showCaptions?: boolean}> = ({showCaptions = true}) => (
  <AbsoluteFill style={{background: C.navy900}}>
    <Sequence from={0} durationInFrames={75}><Hook /></Sequence>
    <Sequence from={75} durationInFrames={63}><StakesA /></Sequence>
    <Sequence from={138} durationInFrames={62}><StakesB /></Sequence>
    <Sequence from={200} durationInFrames={100}><Authority /></Sequence>
    <Sequence from={300} durationInFrames={200}><Beat1 /></Sequence>
    <Sequence from={500} durationInFrames={200}><Beat2 /></Sequence>
    <Sequence from={700} durationInFrames={50}><Interrupt /></Sequence>
    <Sequence from={750} durationInFrames={50}><Collapse /></Sequence>
    <Sequence from={800} durationInFrames={125}><TacticsClip /></Sequence>
    <Sequence from={925} durationInFrames={105}><Report /></Sequence>
    <Sequence from={1030} durationInFrames={120}><Meeting /></Sequence>
    <Sequence from={1150} durationInFrames={200}><Takeaway /></Sequence>
    <Sequence from={1350} durationInFrames={150}><EndCard /></Sequence>
    <Sequence from={75} durationInFrames={1275}><CornerBug /></Sequence>
    {showCaptions && <Captions segs={SEGS} />}
  </AbsoluteFill>
);

/* ================= 15s TEASER ================= */
const TEASER_SEGS = [
  {id: 'T1', start: 0.0, end: 2.9, en: 'A full match, broken down.'},
  {id: 'T2', start: 3.0, end: 7.8, en: 'Tag everything. Every press, every turnover.'},
  {id: 'T3', start: 8.0, end: 11.8, en: 'Then show the staff eight clips.'},
  {id: 'T4', start: 12.0, end: 14.8, en: 'Full breakdown on the page.'},
];
export const Teaser01: React.FC = () => (
  <AbsoluteFill style={{background: C.navy900}}>
    <Sequence from={0} durationInFrames={75}><Hook /></Sequence>
    <Sequence from={75} durationInFrames={60}><Sequence from={-60}><Beat1 /></Sequence></Sequence>
    <Sequence from={135} durationInFrames={65}><Sequence from={-40}><Beat2 /></Sequence></Sequence>
    <Sequence from={200} durationInFrames={100}><Sequence from={-12}><TacticsClip /></Sequence></Sequence>
    <Sequence from={300} durationInFrames={75}><Sequence from={-30}><EndCard cta="FULL BREAKDOWN" /></Sequence></Sequence>
    <Sequence from={75} durationInFrames={225}><CornerBug /></Sequence>
    <Captions segs={TEASER_SEGS} />
  </AbsoluteFill>
);

/* ================= 3s ALT HOOK ================= */
export const AltHook01: React.FC = () => {
  const f = useCurrentFrame();
  const big = f < 30 ? '214' : '8';
  const s = interpolate(f, [30, 36], [1.4, 1], clamp);
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 300, color: f < 30 ? C.text : C.yellow, transform: `scale(${f < 30 ? 1 : s})`}}>{big}</div>
      <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 70, color: C.muted}}>{f < 30 ? 'TAGS' : 'CLIPS'}</div>
      {f < 2 && <AbsoluteFill style={{background: '#fff'}} />}
      {f >= 30 && f < 32 && <AbsoluteFill style={{background: '#fff'}} />}
      <Captions segs={[{id: 'A1', start: 0, end: 2.9, en: 'Two hundred tags. Eight clips. Here’s why.'}]} />
    </AbsoluteFill>
  );
};

/* ================= LinkedIn 1080×1350 ================= */
export const LinkedIn01: React.FC = () => (
  <AbsoluteFill style={{background: C.navy900}}>
    <BrandBG />
    <div style={{position: 'absolute', left: (1080 - 1080 * 0.703) / 2, top: 0, width: 1080, height: 1920, transform: 'scale(0.703)', transformOrigin: '0 0', borderRadius: 0, overflow: 'hidden'}}>
      <Video01 />
    </div>
  </AbsoluteFill>
);

/* ================= COVER ================= */
export const Cover01: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile('plate_suit.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 50%'}} />
    <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(4,11,28,0.97) 0%, rgba(4,11,28,0.85) 38%, rgba(4,11,28,0) 62%)'}} />
    <div style={{position: 'absolute', left: 60, top: 280}}><AOFWordmark size={92} /></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1090, fontFamily: F.head, fontWeight: 800, fontSize: 104, lineHeight: 1.0, color: C.text}}>
      HOW ANALYSTS <span style={{color: C.yellow}}>BREAK DOWN</span> MATCHES
    </div>
    <div style={{position: 'absolute', left: 60, top: 1470, fontFamily: F.body, fontWeight: 700, fontSize: 30, color: C.cyan, letterSpacing: 3}}>90 MIN → 8 CLIPS</div>
  </AbsoluteFill>
);
