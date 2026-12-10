import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, F, DRAW_ON, CAPTION_Y} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/* ---------- Background (matches site hero: navy + blue glow + pitch glow) ---------- */
export const ThemeCtx = React.createContext<{v2: boolean}>({v2: false});

const AnimatedLayer: React.FC = () => {
  const f = useCurrentFrame();
  const lines = [];
  // drifting perspective pitch lines
  for (let i = 0; i < 9; i++) {
    const y = ((i * 230 + f * 2.2) % 2070) - 150;
    lines.push(<line key={'h' + i} x1={-200} x2={1280} y1={y} y2={y + 60} stroke={C.cyan} strokeOpacity={0.06} strokeWidth={2} />);
  }
  for (let i = 0; i < 7; i++) {
    const x = i * 180 + Math.sin((f + i * 40) / 60) * 12;
    lines.push(<line key={'v' + i} x1={x} x2={x - 80} y1={0} y2={1920} stroke={C.blue} strokeOpacity={0.05} strokeWidth={2} />);
  }
  const dots = [];
  for (let i = 0; i < 26; i++) {
    const sx = (i * 397) % 1080, sp = 0.6 + (i % 5) * 0.25;
    const y = 1920 - ((f * sp * 3 + i * 211) % 2000);
    dots.push(<circle key={i} cx={sx + Math.sin((f + i * 30) / 40) * 20} cy={y} r={2 + (i % 3)} fill={i % 4 ? C.ice : C.yellow} opacity={0.18 + (i % 3) * 0.08} />);
  }
  const sweep = ((f * 9) % 2600) - 400;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>{lines}{dots}</svg>
      <AbsoluteFill style={{background: `linear-gradient(115deg, rgba(0,0,0,0) ${sweep / 26 - 6}%, rgba(143,216,255,0.06) ${sweep / 26}%, rgba(0,0,0,0) ${sweep / 26 + 6}%)`}} />
    </AbsoluteFill>
  );
};

export const BrandBG: React.FC<{pitchGlow?: boolean}> = ({pitchGlow = true}) => (
  <AbsoluteFill style={{background: C.navy900}}>
    <ThemeCtx.Consumer>{(t) => (t.v2 ? <AnimatedLayer /> : null)}</ThemeCtx.Consumer>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 18%, rgba(47,123,255,0.30), rgba(0,0,0,0) 55%)'}} />
    {pitchGlow && (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 112%, #0B3D2E 0%, #06261F 28%, rgba(0,0,0,0) 62%)'}} />
    )}
  </AbsoluteFill>
);

/* ---------- "A" monogram (exact SVG from abdesson.com) ---------- */
export const AMark: React.FC<{size: number; color?: string}> = ({size, color = C.blue}) => (
  <svg viewBox="118 84 444 506" width={size * (444 / 506)} height={size} fill="none" stroke={color} strokeLinecap="round">
    <polyline points="145,563 302,186 463,560" strokeWidth={26} strokeLinejoin="bevel" />
    <line x1={370} y1={110} x2={532} y2={490} strokeWidth={26} />
    <line x1={148} y1={560} x2={422} y2={268} strokeWidth={11} />
  </svg>
);

/* ---------- AOF wordmark: O drawn as a centre circle ---------- */
export const AOFWordmark: React.FC<{size: number; color?: string}> = ({size, color = C.text}) => (
  <div style={{display: 'flex', alignItems: 'center', fontFamily: F.head, fontWeight: 800, fontSize: size, color, lineHeight: 1, letterSpacing: -size * 0.02}}>
    <span>A</span>
    <svg viewBox="0 0 100 100" width={size * 0.78} height={size * 0.78} style={{margin: `0 ${size * 0.02}px`}}>
      <circle cx={50} cy={50} r={40} fill="none" stroke={color} strokeWidth={13} />
      <line x1={50} y1={10} x2={50} y2={90} stroke={color} strokeWidth={5} />
      <circle cx={50} cy={50} r={8} fill={color} />
    </svg>
    <span>F</span>
  </div>
);

export const CornerBug: React.FC = () => (
  <div style={{position: 'absolute', left: 60, top: 270, opacity: 0.75}}>
    <AMark size={56} />
  </div>
);

/* ---------- Placeholder camera plate (stand-in until real takes arrive) ---------- */
export const Plate: React.FC<{
  src: string; label: string; from?: number; dur: number;
  zoomFrom?: number; zoomTo?: number; originX?: string; originY?: string; dim?: number;
}> = ({src, label, dur, zoomFrom = 1.0, zoomTo = 1.06, originX = '50%', originY = '35%', dim = 0}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [zoomFrom, zoomTo], clamp);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`, transformOrigin: `${originX} ${originY}`}} />
      {dim > 0 && <AbsoluteFill style={{background: `linear-gradient(to top, rgba(4,11,28,${dim}) 0%, rgba(4,11,28,0) 55%)`}} />}
      <div style={{position: 'absolute', right: 40, top: 262, padding: '8px 14px', borderRadius: 8, background: 'rgba(255,77,79,0.88)', color: '#fff', fontFamily: F.body, fontWeight: 700, fontSize: 22, letterSpacing: 0.5}}>
        PLACEHOLDER · {label}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Section chip, e.g. "01 · CODE WINDOW" ---------- */
export const SectionChip: React.FC<{num?: string; text: string; delay?: number}> = ({num, text, delay = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - delay, fps, config: {damping: 18, stiffness: 160}});
  return (
    <div style={{position: 'absolute', left: 60, top: 340, display: 'flex', alignItems: 'center', gap: 18, transform: `translateX(${(1 - p) * -60}px)`, opacity: p}}>
      {num && (
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 64, color: C.cyan, lineHeight: 1}}>{num}</div>
      )}
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text, letterSpacing: 1}}>{text}</div>
    </div>
  );
};

/* ---------- Big headline text with punch-in ---------- */
export const Punch: React.FC<{text: string; delay?: number; size?: number; color?: string; y?: number}> = ({text, delay = 0, size = 92, color = C.text, y = 760}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - delay, fps, config: {damping: 14, stiffness: 200}});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: size, lineHeight: 1.02, color, transform: `scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.4), textShadow: '0 6px 30px rgba(0,0,0,0.5)'}}>
      {text}
    </div>
  );
};

/* ---------- Credential badge (text only, no logos) ---------- */
export const CredentialBadge: React.FC<{line1: string; line2?: string; line2Delay?: number}> = ({line1, line2, line2Delay = 30}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f, fps, config: {damping: 16, stiffness: 170}});
  const p2 = spring({frame: f - line2Delay, fps, config: {damping: 16, stiffness: 170}});
  return (
    <div style={{position: 'absolute', left: 60, top: 975, transform: `translateY(${(1 - p) * 40}px)`, opacity: p}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '16px 24px', borderRadius: 14, background: 'rgba(4,11,28,0.86)', border: `2px solid ${C.gold}`}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: C.gold}} />
        <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 34, color: C.text, letterSpacing: 0.6}}>{line1}</div>
      </div>
      {line2 && (
        <div style={{marginTop: 12, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`}}>
          <div style={{display: 'inline-block', padding: '12px 22px', borderRadius: 12, background: 'rgba(4,11,28,0.86)', border: `2px solid ${C.cyan}`, fontFamily: F.body, fontWeight: 700, fontSize: 28, color: C.ice}}>
            {line2}
          </div>
        </div>
      )}
    </div>
  );
};

export const LowerThird: React.FC<{name: string; role: string}> = ({name, role}) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [0, 10], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: 60, top: 820, opacity: w}}>
      <div style={{height: 6, width: 120 * w, background: C.blue, borderRadius: 3, marginBottom: 12}} />
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 56, color: C.text}}>{name}</div>
      <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>{role}</div>
    </div>
  );
};

/* ---------- Burned captions: 3–5 words, active word yellow ---------- */
type Seg = {id: string; start: number; end: number; en: string};
type Word = {w: string; s: number; e: number};
type Chunk = {words: Word[]; s: number; e: number};

export function buildChunks(segs: Seg[], fps: number): Chunk[] {
  const out: Chunk[] = [];
  for (const sg of segs) {
    const words = sg.en.split(/\s+/);
    const tot = words.reduce((a, w) => a + w.length + 2, 0);
    let t = sg.start;
    const timed: Word[] = words.map((w) => {
      const d = ((sg.end - sg.start) * (w.length + 2)) / tot;
      const r = {w, s: Math.round(t * fps), e: Math.round((t + d) * fps)};
      t += d;
      return r;
    });
    let cur: Word[] = [];
    timed.forEach((wd, i) => {
      cur.push(wd);
      const left = timed.length - i - 1;
      const punct = /[.,?!:]$/.test(wd.w);
      if ((cur.length >= 4 || (punct && cur.length >= 2) || (punct && left === 0)) && !(left > 0 && left < 2 && cur.length < 4 && !punct)) {
        out.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e});
        cur = [];
      }
    });
    if (cur.length) {
      const prev = out[out.length - 1];
      if (cur.length === 1 && prev && prev.words.length < 5 && prev.e >= cur[0].s - 2) {
        prev.words.push(...cur); prev.e = cur[0].e;
      } else out.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e});
    }
  }
  return out;
}

export const Captions: React.FC<{segs: Seg[]; offset?: number; y?: number; rtl?: boolean}> = ({segs, offset = 0, y = CAPTION_Y, rtl = false}) => {
  const f = useCurrentFrame() + offset;
  const {fps} = useVideoConfig();
  const chunks = React.useMemo(() => buildChunks(segs, fps), [segs, fps]);
  const v2 = React.useContext(ThemeCtx).v2;
  const ch = chunks.find((c) => f >= c.s && f <= c.e + 4);
  if (!ch) return null;
  const pop = interpolate(f - ch.s, [0, 4], [0.9, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: y, display: 'flex', flexWrap: 'wrap', flexDirection: rtl ? 'row-reverse' : 'row', justifyContent: 'center', gap: v2 ? '6px 26px' : '6px 18px', transform: `scale(${pop})`}}>
      {ch.words.map((wd, i) => {
        const active = f >= wd.s && f < wd.e + 1;
        const pw = v2 && active ? interpolate(f - wd.s, [0, 3, 6], [1, 1.12, 1.06], clamp) : 1;
        return (
          <span key={i} style={{visibility: f >= wd.s - 3 ? 'visible' : 'hidden', display: 'inline-block', transform: `scale(${pw}) rotate(${v2 && active ? -2 : 0}deg)`, fontFamily: rtl ? F.ar : F.head, fontWeight: 800, fontSize: 66, lineHeight: 1.12, textTransform: 'uppercase', color: active ? C.yellow : C.white, WebkitTextStroke: '2px rgba(4,11,28,0.9)', paintOrder: 'stroke fill', textShadow: '0 4px 18px rgba(0,0,0,0.75)', ...(rtl ? {fontFamily: F.ar, fontWeight: 700, fontSize: 70, textTransform: 'none' as const, direction: 'rtl' as const} : {})}}>
            {wd.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Arrow drawn progressively (solid pass / dashed run), 8-frame draw-on ---------- */
type P = [number, number];
export const DrawArrow: React.FC<{from: P; to: P; ctrl?: P; start: number; dashed?: boolean; color?: string; width?: number; frames?: number}> = ({from, to, ctrl, start, dashed, color = C.white, width = 5, frames = DRAW_ON}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [start, start + frames], [0, 1], {...clamp, easing: ease});
  if (t <= 0) return null;
  const c = ctrl ?? [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  const N = 40;
  const pts: P[] = [];
  for (let i = 0; i <= Math.round(N * t); i++) {
    const u = i / N;
    pts.push([(1 - u) ** 2 * from[0] + 2 * (1 - u) * u * c[0] + u * u * to[0], (1 - u) ** 2 * from[1] + 2 * (1 - u) * u * c[1] + u * u * to[1]]);
  }
  if (pts.length < 2) return null;
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const hs = width * 3.6;
  const head = `${b[0]},${b[1]} ${b[0] - hs * Math.cos(ang - 0.45)},${b[1] - hs * Math.sin(ang - 0.45)} ${b[0] - hs * Math.cos(ang + 0.45)},${b[1] - hs * Math.sin(ang + 0.45)}`;
  return (
    <g>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? `${width * 3} ${width * 2.4}` : undefined} />
      <polygon points={head} fill={color} />
    </g>
  );
};

/* ---------- Tactics board ---------- */
export type KF = [number, number, number]; // [frame, x(m), y(m)]
export type Player = {id: string; team: 'us' | 'opp'; num: number; path: KF[]};

export function posAt(path: KF[], f: number): P {
  if (f <= path[0][0]) return [path[0][1], path[0][2]];
  for (let i = 0; i < path.length - 1; i++) {
    const [f0, x0, y0] = path[i];
    const [f1, x1, y1] = path[i + 1];
    if (f <= f1) {
      const t = ease((f - f0) / Math.max(1, f1 - f0));
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
  }
  const l = path[path.length - 1];
  return [l[1], l[2]];
}

export const PitchSVG: React.FC<{y0: number; y1: number; scale: number}> = ({y0, y1, scale: k}) => {
  const W = 68 * k;
  const Hh = (y1 - y0) * k;
  const Y = (m: number) => (m - y0) * k;
  const X = (m: number) => m * k;
  const line = {stroke: C.cyan, strokeOpacity: 0.7, strokeWidth: 2.5, fill: 'none'};
  const stripes = [];
  for (let s = 0; s < 105; s += 10.5) {
    const a = Math.max(s, y0), b = Math.min(s + 10.5, y1);
    if (b > a) stripes.push(<rect key={s} x={0} y={Y(a)} width={W} height={(b - a) * k} fill={Math.round(s / 10.5) % 2 ? C.pitch950 : C.pitch900} />);
  }
  return (
    <g>
      {stripes}
      <rect x={0} y={0} width={W} height={Hh} {...line} />
      {/* halfway + centre circle */}
      {y0 < 52.5 && <line x1={0} x2={W} y1={Y(52.5)} y2={Y(52.5)} {...line} />}
      <circle cx={X(34)} cy={Y(52.5)} r={9.15 * k} {...line} />
      <circle cx={X(34)} cy={Y(52.5)} r={3} fill={C.cyan} fillOpacity={0.7} />
      {/* bottom penalty area, six-yard box, spot, D */}
      {y1 >= 105 && (
        <g>
          <rect x={X(13.84)} y={Y(88.5)} width={40.32 * k} height={16.5 * k} {...line} />
          <rect x={X(24.84)} y={Y(99.5)} width={18.32 * k} height={5.5 * k} {...line} />
          <circle cx={X(34)} cy={Y(94)} r={3} fill={C.cyan} fillOpacity={0.7} />
          <path d={`M ${X(34 - 7.3)} ${Y(88.5)} A ${9.15 * k} ${9.15 * k} 0 0 1 ${X(34 + 7.3)} ${Y(88.5)}`} {...line} />
          <rect x={X(30.34)} y={Y(105)} width={7.32 * k} height={1.6 * k} fill="none" stroke={C.white} strokeWidth={2.5} />
        </g>
      )}
      {/* top penalty area if visible */}
      {y0 <= 0 && (
        <g>
          <rect x={X(13.84)} y={Y(0)} width={40.32 * k} height={16.5 * k} {...line} />
          <rect x={X(24.84)} y={Y(0)} width={18.32 * k} height={5.5 * k} {...line} />
        </g>
      )}
    </g>
  );
};

export const Dot: React.FC<{x: number; y: number; team: 'us' | 'opp'; num: number; r?: number}> = ({x, y, team, num, r = 15}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={team === 'us' ? C.blue : C.orange} stroke={team === 'us' ? C.white : C.navy900} strokeWidth={2.5} />
    <text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={r * 1.15} fill={team === 'us' ? C.white : C.navy900}>{num}</text>
  </g>
);
