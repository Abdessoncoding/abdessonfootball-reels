// AOF Series engine: every video is a JSON spec (see /series/specs.py → src/specs/vNN.json)
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from './theme';
import {AMark, AOFWordmark, BrandBG, Captions, CornerBug, DrawArrow, clamp, ease} from './components';

type Pt = [number, number];
const hl = (t: string) => ({__html: String(t).replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)});
type Any = any;

/* ======================= FORMATIONS ======================= */
// [num, x, depthFromOwnGoal] for a team attacking UP the screen (own goal at y=105)
const FORMS: Record<string, [number, number, number][]> = {
  '4-3-3': [[1, 34, 4], [2, 61, 25], [5, 44, 20], [4, 24, 20], [3, 7, 25], [6, 34, 33], [8, 46, 42], [10, 22, 42], [7, 60, 58], [9, 34, 62], [11, 8, 58]],
  '4-4-2': [[1, 34, 4], [2, 61, 24], [5, 44, 19], [4, 24, 19], [3, 7, 24], [7, 60, 42], [8, 42, 38], [6, 26, 38], [11, 8, 42], [9, 40, 56], [10, 28, 56]],
  '4-2-3-1': [[1, 34, 4], [2, 61, 26], [5, 44, 20], [4, 24, 20], [3, 7, 26], [6, 26, 34], [8, 42, 34], [7, 58, 50], [10, 34, 52], [11, 10, 50], [9, 34, 64]],
  '3-4-3': [[1, 34, 4], [4, 22, 20], [5, 34, 18], [6, 46, 20], [2, 62, 40], [8, 42, 38], [10, 26, 38], [3, 6, 40], [7, 56, 58], [9, 34, 64], [11, 12, 58]],
  '5-4-1': [[1, 34, 4], [2, 63, 22], [5, 46, 17], [4, 34, 15], [6, 22, 17], [3, 5, 22], [7, 58, 34], [8, 42, 31], [10, 26, 31], [11, 10, 34], [9, 34, 48]],
  '4-1-4-1': [[1, 34, 4], [2, 61, 24], [5, 44, 19], [4, 24, 19], [3, 7, 24], [6, 34, 30], [7, 60, 42], [8, 44, 42], [10, 24, 42], [11, 8, 42], [9, 34, 58]],
  '5-3-2': [[1, 34, 4], [2, 63, 22], [5, 46, 17], [4, 34, 15], [6, 22, 17], [3, 5, 22], [8, 46, 34], [7, 34, 30], [10, 22, 34], [9, 42, 50], [11, 26, 50]],
};
const blockDepth = (d: number, num: number, block: string) => {
  if (num === 1) return block === 'high' ? 10 : block === 'low' ? 3 : 5;
  if (block === 'low') return 6 + (d - 4) * 0.7;
  if (block === 'high') return Math.min(92, 8 + (d - 4) * 1.4);
  return d;
};
type TeamCfg = {f: string; block?: string; dir: 'up' | 'down'};
const basePositions = (t: TeamCfg, key: 'b' | 'o') => {
  const out: Record<string, Pt> = {};
  for (const [n, x, d] of FORMS[t.f] ?? FORMS['4-3-3']) {
    const dd = blockDepth(d, n, t.block ?? 'mid');
    out[`${key}${n}`] = t.dir === 'up' ? [x, 105 - dd] : [68 - x, dd];
  }
  return out;
};

/* ======================= TIME HELPERS ======================= */
type KF = [number, number, number];
const posPath = (path: KF[], f: number): Pt => {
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
};

/* ======================= BOARD ======================= */
const PitchFull: React.FC<{k: number; y0: number}> = ({k, y0}) => {
  const s = {stroke: C.cyan, strokeOpacity: 0.7, strokeWidth: 2.4, fill: 'none', vectorEffect: 'non-scaling-stroke' as const};
  const stripes = [];
  for (let i = 0; i < 10; i++) stripes.push(<rect key={i} x={0} y={i * 10.5} width={68} height={10.5} fill={i % 2 ? C.pitch950 : C.pitch900} />);
  const box = (top: boolean) => {
    const Y = (d: number) => (top ? d : 105 - d);
    const yy = (a: number, b: number) => [Math.min(Y(a), Y(b)), Math.abs(Y(b) - Y(a))];
    const [pa, ph] = yy(0, 16.5);
    const [sa, sh] = yy(0, 5.5);
    const spot = Y(11);
    const arcY = Y(16.5);
    return (
      <g>
        <rect x={13.84} y={pa} width={40.32} height={ph} {...s} />
        <rect x={24.84} y={sa} width={18.32} height={sh} {...s} />
        <circle cx={34} cy={spot} r={0.35} fill={C.cyan} fillOpacity={0.8} />
        <path d={`M ${34 - 7.31} ${arcY} A 9.15 9.15 0 0 ${top ? 0 : 1} ${34 + 7.31} ${arcY}`} {...s} />
        <rect x={30.34} y={top ? -1.4 : 105} width={7.32} height={1.4} fill="none" stroke="#fff" strokeWidth={2.4} vectorEffect="non-scaling-stroke" />
      </g>
    );
  };
  return (
    <g transform={`scale(${k}) translate(0 ${-y0})`}>
      {stripes}
      <rect x={0} y={0} width={68} height={105} {...s} />
      <line x1={0} x2={68} y1={52.5} y2={52.5} {...s} />
      <circle cx={34} cy={52.5} r={9.15} {...s} />
      <circle cx={34} cy={52.5} r={0.4} fill={C.cyan} />
      {box(true)}
      {box(false)}
    </g>
  );
};

const Chip: React.FC<{text: string; color?: string; at: number; until?: number; f: number; i: number}> = ({text, color = C.white, at, until = 1e9, f, i}) => {
  const o = interpolate(f, [at, at + 5, until, until + 5], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return <div style={{marginTop: i ? 10 : 0, opacity: o, transform: `translateY(${(1 - o) * 12}px)`, display: 'inline-block', padding: '9px 18px', borderRadius: 10, background: color, color: C.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 34}}>{text}</div>;
};

export const Board: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  // motion time: players & ball stop during a freeze; annotations keep real time
  const fz = s.freeze;
  const rw = s.rewind;
  const rp = s.ramp as Any[] | undefined; // [[real, motion], ...] speed ramps
  const rampAt = (r: number) => {
    if (!rp) return r;
    if (r <= rp[0][0]) return r - rp[0][0] + rp[0][1];
    for (let i = 0; i < rp.length - 1; i++) if (r <= rp[i + 1][0]) return rp[i][1] + ((r - rp[i][0]) * (rp[i + 1][1] - rp[i][1])) / Math.max(1, rp[i + 1][0] - rp[i][0]);
    const l = rp[rp.length - 1]; return l[1] + (r - l[0]);
  };
  const mtOf = (r0: number) => {
    const r = rampAt(r0);
    if (rw) {
      const sp = rw.speed ?? 2;
      if (r < rw.at) return r;
      const target = rw.to != null ? rw.to : Math.max(0, rw.at - (rw.until - rw.at) * sp);
      if (r < rw.until) return rw.at + (target - rw.at) * ((r - rw.at) / (rw.until - rw.at));
      return target + (r - rw.until);
    }
    return !fz || r < fz.at ? r : fz.until && r >= fz.until ? r - (fz.until - fz.at) : fz.at;
  };
  const mt = mtOf(f);
  const {fps} = useVideoConfig();
  const [y0, y1] = s.view ?? [0, 105];
  const [x0, x1] = s.xview ?? [0, 68];
  const k = Math.min(960 / (x1 - x0), (s.maxH ?? 790) / (y1 - y0));
  const Wd = (x1 - x0) * k, Hd = (y1 - y0) * k;
  const left = (1080 - Wd) / 2, top = s.top ?? 440;
  const P = (p: Pt): Pt => [(p[0] - x0) * k, (p[1] - y0) * k];

  // players
  const base: Record<string, Pt> = {...(s.blue ? basePositions(s.blue, 'b') : {}), ...(s.orange ? basePositions(s.orange, 'o') : {})};
  const useAlt = rw && (s.alt || s.altBall) && f >= rw.until;
  const moves: Record<string, KF[]> = useAlt ? {...(s.moves ?? {}), ...(s.alt ?? {})} : s.moves ?? {};
  const pos = (id: string, t = mt): Pt => (moves[id] ? posPath(moves[id], t) : base[id]);
  const ids = Object.keys(base);
  const ref = (r: Any, t?: number): Pt => (typeof r === 'string' ? pos(r, t ?? mt) : r);

  // ball: [[f, x, y]] or [[f, 'b9']]; same player on consecutive keys = dribble/hold (follows player)
  let ball: Pt | null = null;
  if (s.ball) {
    const B = (useAlt && s.altBall ? s.altBall : s.ball) as Any[];
    const res = (e: Any, t: number): Pt => (typeof e[1] === 'string' ? [pos(e[1], t)[0] + 1.1, pos(e[1], t)[1] + 1.1] : [e[1], e[2]]);
    const g = mt;
    if (g <= B[0][0]) ball = res(B[0], g);
    else if (g >= B[B.length - 1][0]) ball = res(B[B.length - 1], g);
    else {
      const i = B.findIndex((e, j) => g >= e[0] && g < B[j + 1][0]);
      const e0 = B[i], e1 = B[i + 1];
      if (typeof e0[1] === 'string' && e0[1] === e1[1]) ball = res(e0, g);
      else {
        const a0 = res(e0, e0[0]), a1 = res(e1, e1[0]);
        const t = ease((g - e0[0]) / Math.max(1, e1[0] - e0[0]));
        ball = [a0[0] + (a1[0] - a0[0]) * t, a0[1] + (a1[1] - a0[1]) * t];
      }
    }
  }

  const sIn = spring({frame: f, fps, config: {damping: 18}});
  // camera: [[f, cx(m), cy(m), zoom]]
  let camT = '';
  if (s.cam) {
    const C0 = s.cam as Any[];
    let c = C0[0];
    if (f >= C0[C0.length - 1][0]) c = C0[C0.length - 1];
    else if (f > C0[0][0]) {
      const i = C0.findIndex((e: Any, j: number) => f >= e[0] && f < C0[j + 1][0]);
      const a = C0[i], b = C0[i + 1], t = ease((f - a[0]) / Math.max(1, b[0] - a[0]));
      c = [f, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
    }
    const [px, py] = [(c[1] - x0) * k, (c[2] - y0) * k];
    const z = c[3];
    const tx = Math.min(0, Math.max(Wd - Wd * z, Wd / 2 - px * z)), ty = Math.min(0, Math.max(Hd - Hd * z, Hd / 2 - py * z));
    camT = `translate(${tx}px, ${ty}px) scale(${z})`;
  }
  const rwOn = rw && f >= rw.at && f < rw.until;
  const slope = rp ? rampAt(f + 1) - rampAt(f) : 1;
  const slowOn = rp && slope < 0.7;
  let tiltDeg = 0;
  if (s.tilt) {
    const T = s.tilt as Any[];
    if (f <= T[0][0]) tiltDeg = T[0][1]; else if (f >= T[T.length - 1][0]) tiltDeg = T[T.length - 1][1];
    else { const i = T.findIndex((e: Any, j: number) => f >= e[0] && f < T[j + 1][0]); const t = ease((f - T[i][0]) / Math.max(1, T[i + 1][0] - T[i][0])); tiltDeg = T[i][1] + (T[i + 1][1] - T[i][1]) * t; }
  }
  let shx = 0, shy = 0;
  for (const a of (s.shake ?? []) as number[]) { const d = f - a; if (d >= 0 && d < 12) { const amp = (1 - d / 12) * 16; shx += Math.sin(d * 2.7) * amp; shy += Math.cos(d * 3.3) * amp; } }
  const offTop = ids.filter((id) => pos(id)[1] < y0 - 0.5 || pos(id)[0] < x0 - 0.5 || pos(id)[0] > x1 + 0.5).length;
  const offBot = ids.filter((id) => pos(id)[1] > y1 + 0.5).length;
  const freeze = fz && f >= fz.at && (!fz.until || f < fz.until);

  return (
    <AbsoluteFill>
      <BrandBG />
      {s.header && <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 42, color: C.text, direction: /[\u0600-\u06FF]/.test(s.header) ? 'rtl' : 'ltr'}} dangerouslySetInnerHTML={{__html: s.header.replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)}} />}
      <div style={{position: 'absolute', left: 60, top: 362, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', zIndex: 5}}>
        {(s.chips ?? []).map((c: Any, i: number) => <Chip key={i} {...c} f={f} i={0} />)}
      </div>
      <div style={{position: 'absolute', left, top, width: Wd, height: Hd, transform: `perspective(1800px) rotateX(${tiltDeg}deg) translate(${shx}px, ${shy}px) scale(${0.93 + 0.07 * sIn})`, transformOrigin: '50% 100%', opacity: sIn, borderRadius: 10, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', filter: slowOn ? 'contrast(1.08) saturate(1.15)' : undefined}}>
        <svg width={Wd} height={Hd} style={{display: 'block', transform: camT, transformOrigin: '0 0', filter: rwOn ? 'saturate(0.35) contrast(1.1)' : undefined}}>
          <g transform={`translate(${-x0 * k} 0)`}><PitchFull k={k} y0={y0} /></g>
          {/* zones */}
          {(s.zones ?? []).map((z: Any, i: number) => {
            const t = interpolate(f, [z.at, z.at + 8], [0, 1], {...clamp, easing: ease});
            const out = z.until ? interpolate(f, [z.until, z.until + 6], [1, 0], clamp) : 1;
            if (t <= 0 || out <= 0) return null;
            const [zx, zy] = P([z.x, z.y]);
            const col = z.color ?? C.red;
            return (
              <g key={i} opacity={out}>
                <rect x={zx + (z.w * k * (1 - t)) / 2} y={zy + (z.h * k * (1 - t)) / 2} width={z.w * k * t} height={z.h * k * t} fill={col} fillOpacity={z.fill ?? 0.3} stroke={col} strokeWidth={3} strokeDasharray={z.dashed ? '10 7' : undefined} rx={6} />
                {z.label && t > 0.9 && <text x={zx + z.w * k - 10} y={zy + 30} textAnchor="end" fontFamily="Montserrat, Cairo" fontWeight={800} fontSize={26} fill={col === C.yellow ? C.yellow : col}>{z.label}</text>}
              </g>
            );
          })}
          {/* horizontal lines (defensive / offside line) */}
          {(s.lines ?? []).map((l: Any, i: number) => {
            const t = interpolate(f, [l.at, l.at + 8], [0, 1], {...clamp, easing: ease});
            const out = l.until ? interpolate(f, [l.until, l.until + 6], [1, 0], clamp) : 1;
            if (t <= 0 || out <= 0) return null;
            const yy = typeof l.y === 'string' ? pos(l.y)[1] : l.y;
            const [, py] = P([0, yy]);
            return (
              <g key={i} opacity={out}>
                <line x1={0} x2={Wd * t} y1={py} y2={py} stroke={l.color ?? C.yellow} strokeWidth={4} strokeDasharray="14 8" />
                {l.label && <text x={12} y={py - 10} fontFamily="Inter, Cairo" fontWeight={800} fontSize={22} fill={l.color ?? C.yellow}>{l.label}</text>}
              </g>
            );
          })}
          {/* passing lanes */}
          {(s.lanes ?? []).map((l: Any, i: number) => {
            const t = interpolate(f, [l.at, l.at + 8], [0, 1], {...clamp, easing: ease});
            const out = l.until ? interpolate(f, [l.until, l.until + 6], [1, 0], clamp) : 1;
            if (t <= 0 || out <= 0) return null;
            const a = P(ref(l.a, f)), b = P(ref(l.b, f));
            const e: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
            const col = l.blocked ? C.red : l.color ?? C.cyan;
            const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            return (
              <g key={i} opacity={out}>
                <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={col} strokeWidth={5} strokeDasharray="4 9" strokeLinecap="round" />
                {l.blocked && t > 0.95 && <text x={mid[0]} y={mid[1] + 14} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={900} fontSize={42} fill={C.red}>✕</text>}
              </g>
            );
          })}
          {/* cover shadows: from player toward a point */}
          {(s.shadows ?? []).map((sh: Any, i: number) => {
            const t = interpolate(f, [sh.at, sh.at + 8], [0, 1], clamp);
            if (t <= 0) return null;
            const a = P(ref(sh.from, f)), b = P(ref(sh.to, f));
            const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), d = Math.hypot(b[0] - a[0], b[1] - a[1]), w = d * 0.32;
            const p1: Pt = [b[0] + Math.cos(ang + Math.PI / 2) * w, b[1] + Math.sin(ang + Math.PI / 2) * w];
            const p2: Pt = [b[0] - Math.cos(ang + Math.PI / 2) * w, b[1] - Math.sin(ang + Math.PI / 2) * w];
            return <polygon key={i} points={`${a.join(',')} ${p1.join(',')} ${p2.join(',')}`} fill={C.cyan} fillOpacity={0.2 * t} />;
          })}
          {/* arrows */}
          {(s.arrows ?? []).map((a: Any, i: number) => {
            const out = a.until ? interpolate(f, [a.until, a.until + 6], [1, 0], clamp) : 1;
            if (out <= 0) return null;
            const from = P(ref(a.from, mtOf(a.at))), to = P(ref(a.to, mtOf(a.at + (a.toAt ?? 8))));
            return <g key={i} opacity={out}><DrawArrow from={from} to={to} ctrl={a.ctrl ? P(a.ctrl) : undefined} start={a.at} dashed={a.dashed} color={a.color ?? C.white} width={a.w ?? 5} frames={a.frames ?? 8} /></g>;
          })}
          {/* gaps (live distance measure) */}
          {(s.gaps ?? []).map((g: Any, i: number) => {
            const t = interpolate(f, [g.at, g.at + 6], [0, 1], clamp);
            const out = g.until ? interpolate(f, [g.until, g.until + 6], [1, 0], clamp) : 1;
            if (t <= 0 || out <= 0) return null;
            const ma = ref(g.a, f), mb = ref(g.b, f);
            const a = P(ma), b = P(mb);
            const m = Math.hypot(ma[0] - mb[0], ma[1] - mb[1]);
            const col = m >= (g.warn ?? 12) ? C.red : C.yellow;
            const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            return (
              <g key={i} opacity={t * out}>
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={col} strokeWidth={3} />
                <rect x={mid[0] - 50} y={mid[1] - 46} width={100} height={36} rx={8} fill={C.navy900} stroke={col} strokeWidth={2} />
                <text x={mid[0]} y={mid[1] - 20} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={24} fill={col}>{m.toFixed(0)} m</text>
              </g>
            );
          })}
          {/* rings (key players) */}
          {(s.rings ?? []).map((r: Any, i: number) => {
            const out = r.until ? f < r.until : true;
            if (f < r.at || !out) return null;
            const [x, y] = P(pos(r.id));
            const pulse = 1 + 0.14 * Math.abs(Math.sin((f - r.at) / 5));
            return <circle key={i} cx={x} cy={y} r={k * 1.9 * pulse} fill="none" stroke={r.color ?? C.yellow} strokeWidth={4} />;
          })}
          {/* motion trails */}
          {s.trails && Object.keys(moves).map((id) => {
            if (!base[id]) return null;
            const segs = [];
            for (let j = 0; j < 12; j++) {
              const t0 = mt - 26 + j * 2, t1 = t0 + 2;
              if (t0 < 0) continue;
              const a = P(pos(id, t0)), b = P(pos(id, t1));
              if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.6) continue;
              segs.push(<line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={id[0] === 'b' ? C.ice : C.orange} strokeOpacity={0.05 + j * 0.045} strokeWidth={Math.max(6, k * 0.9)} strokeLinecap="round" />);
            }
            return <g key={'tr' + id}>{segs}</g>;
          })}
          {/* players */}
          {ids.map((id) => {
            const [x, y] = P(pos(id));
            const us = id[0] === 'b';
            const r = Math.max(11, k * 1.15);
            const dim = s.dim && !s.dim.includes(id) && f >= (s.dimAt ?? 0) ? 0.35 : 1;
            return (
              <g key={id} opacity={dim}>
                <circle cx={x} cy={y} r={r} fill={us ? C.blue : C.orange} stroke={us ? C.white : C.navy900} strokeWidth={2.5} />
                <text x={x} y={y + r * 0.4} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={r * 1.1} fill={us ? C.white : C.navy900}>{id.slice(1)}</text>
              </g>
            );
          })}
          {/* hand-drawn telestrator circles */}
          {(s.pens ?? []).map((pn: Any, i: number) => {
            const t = interpolate(f, [pn.at, pn.at + 10], [0, 1], {...clamp, easing: ease});
            const out = pn.until ? interpolate(f, [pn.until, pn.until + 6], [1, 0], clamp) : 1;
            if (t <= 0 || out <= 0) return null;
            const [cx, cy] = P(ref(pn.id ?? pn.pos));
            const rx = (pn.r ?? 3.2) * k * 1.15, ry = (pn.r ?? 3.2) * k * 0.95;
            const pts: string[] = [];
            const N = Math.round(64 * t * 1.12);
            for (let j = 0; j <= N; j++) { const a = -2.2 + (j / 64) * Math.PI * 2; const w = 1 + 0.06 * Math.sin(j * 0.9) + j * 0.0016; pts.push(`${cx + Math.cos(a) * rx * w},${cy + Math.sin(a) * ry * w}`); }
            return <polyline key={'pen' + i} points={pts.join(' ')} fill="none" stroke={pn.color ?? C.yellow} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={out} />;
          })}
          {/* bursts */}
          {(s.bursts ?? []).map((b: Any, i: number) => {
            const t = interpolate(f, [b.at, b.at + 14], [0, 1], clamp);
            if (t <= 0 || t >= 1) return null;
            const [x, y] = P(ref(b.at_pos ?? b.pos, b.at));
            return <circle key={i} cx={x} cy={y} r={14 + t * 70} fill="none" stroke={b.color ?? C.yellow} strokeWidth={6} strokeOpacity={1 - t} />;
          })}
          {ball && (() => { const [x, y] = P(ball!); return <circle cx={x} cy={y} r={Math.max(6, k * 0.55)} fill="#fff" stroke="#000" strokeWidth={2} />; })()}
          {(s.spot ?? []).map((sp: Any, i: number) => {
            const t = interpolate(f, [sp.at, sp.at + 8], [0, 1], clamp) * (sp.until ? interpolate(f, [sp.until, sp.until + 8], [1, 0], clamp) : 1);
            if (t <= 0) return null;
            const [cx, cy] = P(ref(sp.id ?? sp.pos));
            const r = (sp.r ?? 7) * k;
            return (
              <g key={'sp' + i}>
                <defs><mask id={`m${i}`}><rect x={-2000} y={-2000} width={6000} height={6000} fill="white" /><circle cx={cx} cy={cy} r={r} fill="black" /></mask></defs>
                <rect x={-2000} y={-2000} width={6000} height={6000} fill="#040B1C" fillOpacity={0.62 * t} mask={`url(#m${i})`} />
                <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.yellow} strokeWidth={3} strokeOpacity={t} strokeDasharray="6 6" />
              </g>
            );
          })}
          {offTop > 0 && <g><rect x={Wd / 2 - 70} y={6} width={140} height={30} rx={8} fill="rgba(4,11,28,0.85)" stroke={C.slate} strokeWidth={2} /><text x={Wd / 2} y={27} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={18} fill={C.muted}>↑ {offTop} off-board</text></g>}
          {offBot > 0 && <g><rect x={Wd / 2 - 70} y={Hd - 36} width={140} height={30} rx={8} fill="rgba(4,11,28,0.85)" stroke={C.slate} strokeWidth={2} /><text x={Wd / 2} y={Hd - 15} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={18} fill={C.muted}>↓ {offBot} off-board</text></g>}
          {s.blue && s.orange && <text x={10} y={Hd - 12} fontFamily="Inter, Cairo" fontWeight={700} fontSize={17} fill={C.muted}>11 v 11</text>}
        </svg>
        {freeze && <AbsoluteFill style={{background: 'rgba(4,11,28,0.25)', border: `6px solid ${C.yellow}`, borderRadius: 10}} />}
      </div>
      {rw && f >= rw.at && f < rw.until + 45 && (
        <div style={{position: 'absolute', right: 60, top: 362, padding: '9px 18px', borderRadius: 10, background: f < rw.until ? C.red : C.cyan, color: C.navy900, fontFamily: F.body, fontWeight: 900, fontSize: 34, zIndex: 6, opacity: f < rw.until && f % 10 < 5 ? 0.75 : 1}}>{f < rw.until ? '◀◀ REWIND' : 'REPLAY ▶'}</div>
      )}
      {slowOn && <div style={{position: 'absolute', right: 60, top: 362, padding: '9px 18px', borderRadius: 10, background: C.cyan, color: C.navy900, fontFamily: F.body, fontWeight: 900, fontSize: 32, zIndex: 6}}>SLOW-MO ×{slope.toFixed(1)}</div>}
      {s.var && f >= s.var.at && f < (s.var.until ?? 1e9) && (() => {
        const z = 0.4;
        const op = interpolate(f, [s.var.at, s.var.at + 6], [0, 1], clamp);
        const inner = {...s, var: undefined, chips: [], header: undefined, quiz: undefined, freeze: undefined, rewind: undefined, cam: undefined, tilt: undefined, ramp: s.var.ramp, dataTag: false};
        return (
          <div style={{position: 'absolute', right: 40, top: 300, width: Wd * z + 8, height: Hd * z + 52, borderRadius: 14, background: C.navy900, border: `4px solid ${C.yellow}`, overflow: 'hidden', zIndex: 8, opacity: op, transform: `scale(${0.8 + 0.2 * op})`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
            <div style={{height: 44, background: C.yellow, color: C.navy900, fontFamily: F.body, fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8}}><span style={{width: 12, height: 12, borderRadius: 6, background: f % 16 < 8 ? C.red : 'transparent'}} />{s.var.label ?? 'VAR · REPLAY'}</div>
            <div style={{position: 'relative', width: Wd * z, height: Hd * z, overflow: 'hidden', margin: 4}}>
              <div style={{position: 'absolute', left: -left * z, top: -top * z, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '0 0'}}>
                <Sequence from={s.var.at - s.var.src} layout="none"><Board s={inner} /></Sequence>
              </div>
            </div>
          </div>
        );
      })()}
      {rwOn && <div style={{position: 'absolute', left, top, width: Wd, height: Hd, borderRadius: 10, pointerEvents: 'none', background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 2px, rgba(0,0,0,0) 2px 6px)'}} />}
      {s.quiz && <QuizOverlay q={s.quiz} />}
      {s.dataTag && <DataTag />}
    </AbsoluteFill>
  );
};

/* ======================= QUIZ OVERLAY ======================= */
const QuizOverlay: React.FC<{q: Any}> = ({q}) => {
  const f = useCurrentFrame();
  if (f < q.at) return null;
  const rev = f >= q.revealAt;
  const cd = Math.max(1, 3 - Math.floor(((f - q.at) / Math.max(1, q.revealAt - q.at)) * 3));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1120, display: 'flex', gap: 14, justifyContent: 'center', zIndex: 10}}>
      {!rev && <div style={{position: 'absolute', right: 0, top: -880, width: 90, height: 90, borderRadius: 45, background: C.yellow, color: C.navy900, fontFamily: F.head, fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{cd}</div>}
      {q.options.map((o: string, i: number) => {
        const p = interpolate(f, [q.at + i * 4, q.at + i * 4 + 6], [0, 1], clamp);
        const right = i === q.answer;
        const bg = rev ? (right ? '#1FAF5A' : 'rgba(255,77,79,0.25)') : 'rgba(6,20,51,0.95)';
        return (
          <div key={i} style={{flex: 1, opacity: rev && !right ? 0.5 : p, transform: `translateY(${(1 - p) * 30}px) scale(${rev && right ? 1.05 : 1})`, padding: '16px 12px', borderRadius: 14, background: bg, border: `3px solid ${rev ? (right ? '#1FAF5A' : C.red) : C.cyan}`, fontFamily: F.body, fontWeight: 800, fontSize: 25, color: C.text, textAlign: 'center', lineHeight: 1.15}}>
            <div style={{fontFamily: F.head, fontSize: 34, color: rev && right ? '#fff' : C.yellow}}>{'ABC'[i]}</div>{o}
          </div>
        );
      })}
    </div>
  );
};

const DataTag: React.FC = () => (
  <div style={{position: 'absolute', right: 60, top: 1180, padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${C.slate}`, color: C.slate, fontFamily: F.body, fontWeight: 700, fontSize: 18}}>Illustrative data</div>
);

/* ======================= TITLE ======================= */
export const Title: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f + 5, fps, config: {damping: 13, stiffness: 200}});
  const p2 = spring({frame: f - 4, fps, config: {damping: 16}});
  let big = s.big;
  if (s.count) {
    const v = interpolate(f, [2, s.count.dur ?? 30], [s.count.from, s.count.to], {...clamp, easing: ease});
    big = `${s.count.prefix ?? ''}${v.toFixed(s.count.dp ?? 0)}${s.count.suffix ?? ''}`;
  }
  return (
    <AbsoluteFill>
      <BrandBG />
      {s.kicker && <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', fontFamily: F.body, fontWeight: 800, fontSize: 34, letterSpacing: 5, color: C.cyan, opacity: p2}}>{s.kicker}</div>}
      <div style={{position: 'absolute', left: 50, right: 50, top: 590, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: s.size ?? 120, lineHeight: 1.0, color: s.color ?? C.text, transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 1.3), textShadow: '0 8px 40px rgba(0,0,0,0.5)'}}
        dangerouslySetInnerHTML={{__html: String(big).replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)}} />
      {s.sub && <div style={{position: 'absolute', left: 80, right: 80, top: s.subTop ?? 900, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 52, color: C.muted, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`}}>{s.sub}</div>}
      {s.list && (
        <div style={{position: 'absolute', left: 120, right: 120, top: s.listTop ?? 820}}>
          {s.list.map((it: string, i: number) => {
            const q = spring({frame: f - 10 - i * (s.stagger ?? 9), fps, config: {damping: 15}});
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 22, opacity: q, transform: `translateX(${(1 - q) * -60}px)`}}>
              <div style={{width: 64, height: 64, borderRadius: 14, background: C.blue, color: '#fff', fontFamily: F.head, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 44, color: C.text}}>{it}</div>
            </div>;
          })}
        </div>
      )}
      {s.timer && (() => {
        const sec = Math.max(0, s.timer - Math.floor(f / fps));
        return <div style={{position: 'absolute', top: 900, width: '100%', display: 'flex', justifyContent: 'center'}}><div style={{width: 200, height: 200, borderRadius: 100, border: `10px solid ${C.yellow}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 110, color: C.yellow}}>{sec}</div></div>;
      })()}
    </AbsoluteFill>
  );
};

/* ======================= STATS (bars, single or compare) ======================= */
export const Stats: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cmp = s.legend && s.legend.length === 2;
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 330, fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      {cmp && <div style={{position: 'absolute', left: 60, top: 400, display: 'flex', gap: 30}}>
        {s.legend.map((l: string, i: number) => <div key={l} style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: C.muted}}><div style={{width: 26, height: 26, borderRadius: 6, background: i ? C.orange : C.blue}} />{l}</div>)}
      </div>}
      <div style={{position: 'absolute', left: 60, right: 60, top: s.note ? 590 : cmp ? 500 : 540}}>
        {s.bars.map((b: Any, i: number) => {
          const p = spring({frame: f - 6 - i * 7, fps, config: {damping: 18}});
          const W = 640;
          const one = (v: number, col: string, hi?: boolean) => (
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6}}>
              <div style={{height: cmp ? 46 : 64, width: Math.max(4, (v / b.max) * W * p), background: col, borderRadius: 8, boxShadow: hi ? `0 0 0 3px ${C.yellow}` : undefined}} />
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: cmp ? 40 : 58, color: col}}>{(v * p).toFixed(b.dp ?? 0)}{b.unit ?? ''}</div>
            </div>
          );
          return (
            <div key={i} style={{marginBottom: cmp ? 30 : 26, opacity: Math.min(1, p * 2)}}>
              <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 28, color: b.hl ? C.yellow : C.text}}>{b.label}</div>
              {one(b.a, b.color ?? (b.hl ? C.yellow : C.blue), false)}
              {cmp && one(b.b, C.orange)}
            </div>
          );
        })}
      </div>
      {s.note && <div style={{position: 'absolute', left: 60, right: 60, top: 440, fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.ice, lineHeight: 1.3}}>{s.note}</div>}
      <DataTag />
    </AbsoluteFill>
  );
};

/* ======================= HEATMAP (1 or 2 pitches) ======================= */
const MiniPitch: React.FC<{k: number; children?: React.ReactNode}> = ({k, children}) => (
  <svg width={68 * k} height={105 * k} style={{display: 'block', borderRadius: 8}}>
    <PitchFull k={k} y0={0} />
    {children}
  </svg>
);
export const Heatmap: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const maps = s.maps as Any[];
  const k = maps.length === 2 ? 6.3 : 6.6;
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 44, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      <div style={{position: 'absolute', top: 390, width: '100%', display: 'flex', justifyContent: 'center', gap: 30}}>
        {maps.map((m, mi) => {
          const t = interpolate(f, [4 + mi * 10, 30 + mi * 10], [0, 1], {...clamp, easing: ease});
          const id = `g${mi}`;
          return (
            <div key={mi} style={{textAlign: 'center'}}>
              <MiniPitch k={k}>
                <defs>
                  <radialGradient id={id}><stop offset="0%" stopColor={C.red} stopOpacity={0.95} /><stop offset="45%" stopColor={C.yellow} stopOpacity={0.6} /><stop offset="100%" stopColor={C.yellow} stopOpacity={0} /></radialGradient>
                </defs>
                {m.blobs.map((b: number[], i: number) => <ellipse key={i} cx={b[0] * k} cy={b[1] * k} rx={b[2] * k * t} ry={(b[3] ?? b[2]) * k * t} fill={`url(#${id})`} opacity={b[4] ?? 0.9} />)}
                {m.dir && <text x={68 * k - 10} y={30} textAnchor="end" fontFamily="Inter, Cairo" fontWeight={800} fontSize={18} fill={C.muted}>attacking ↑</text>}
              </MiniPitch>
              <div style={{marginTop: 12, fontFamily: F.head, fontWeight: 800, fontSize: 34, color: m.color ?? C.text, opacity: m.revealAt != null ? interpolate(f, [m.revealAt, m.revealAt + 5], [0, 1], clamp) : 1}}>{m.label}</div>
            </div>
          );
        })}
      </div>
      {s.quiz && <QuizOverlay q={s.quiz} />}
      <DataTag />
    </AbsoluteFill>
  );
};

/* ======================= SHOT MAP (attacking top goal, half pitch) ======================= */
export const ShotMap: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const k = 13.2, y0 = 0, y1 = 52.5;
  let xg = 0;
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 44, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      <div style={{position: 'absolute', left: (1080 - 68 * k) / 2, top: 400, borderRadius: 10, overflow: 'hidden'}}>
        <svg width={68 * k} height={(y1 - y0) * k} style={{display: 'block'}}>
          <PitchFull k={k} y0={y0} />
          {s.shots.map((sh: Any, i: number) => {
            const at = 6 + i * (s.stagger ?? 6);
            const t = interpolate(f, [at, at + 6], [0, 1], {...clamp, easing: ease});
            if (t > 0.5) xg += sh.xg;
            if (t <= 0) return null;
            const r = (6 + Math.sqrt(sh.xg) * 44) * t;
            const col = sh.team === 'o' ? C.orange : C.blue;
            return (
              <g key={i}>
                <circle cx={sh.x * k} cy={sh.y * k} r={r} fill={sh.goal ? col : 'none'} fillOpacity={sh.goal ? 0.9 : 0} stroke={sh.miss ? C.red : col} strokeWidth={sh.big ? 5 : 3} />
                {sh.label && t > 0.9 && <text x={sh.x * k} y={sh.y * k - r - 8} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={26} fill={C.yellow}>{sh.label}</text>}
                {sh.goal && t > 0.9 && <text x={sh.x * k} y={sh.y * k + 8} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={900} fontSize={20} fill="#fff">GOAL</text>}
              </g>
            );
          })}
        </svg>
      </div>
      {s.showTotal && <div style={{position: 'absolute', top: 1110, left: 60, fontFamily: F.head, fontWeight: 800, fontSize: 54, color: C.yellow}}>xG {xg.toFixed(2)}</div>}
      {s.legend && <div style={{position: 'absolute', top: 1120, right: 60, fontFamily: F.body, fontWeight: 700, fontSize: 22, color: C.muted, textAlign: 'right'}}>circle size = xG<br />filled = goal</div>}
    </AbsoluteFill>
  );
};

/* ======================= TAKEAWAY ======================= */
export const Takeaway: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 2, fps, config: {damping: 18}});
  const chars = Math.floor(interpolate(f, [10, 10 + s.text.length * 0.9], [0, s.text.length], clamp));
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', top: 360, width: '100%', display: 'flex', justifyContent: 'center', opacity: 0.18}}><AMark size={520} /></div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 470, padding: '40px 44px', borderRadius: 24, background: 'rgba(6,20,51,0.92)', borderLeft: `12px solid ${C.yellow}`, transform: `translateX(${(1 - p) * -120}px)`, opacity: p}}>
        <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 30, color: C.yellow, letterSpacing: 3}}>{s.kicker ?? "COACH'S TAKEAWAY · MONDAY MORNING"}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 62, color: C.text, marginTop: 18, lineHeight: 1.12, minHeight: 300, direction: /[\u0600-\u06FF]/.test(s.text) ? 'rtl' : 'ltr'}}>{s.text.slice(0, chars)}<span style={{opacity: f % 12 < 6 ? 1 : 0, color: C.yellow}}>|</span></div>
      </div>
    </AbsoluteFill>
  );
};

/* ======================= END CARD ======================= */
export const End: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 16}});
  const b = spring({frame: f - 10, fps, config: {damping: 16}});
  const c = spring({frame: f - 20, fps, config: {damping: 14}});
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', top: 330, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * a})`, opacity: a}}><AOFWordmark size={190} /></div>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: C.muted, opacity: a}}>ABDESS ON FOOTBALL</div>
      <div style={{position: 'absolute', top: 650, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: b}}>
        <div style={{width: 200, height: 200, borderRadius: 100, overflow: 'hidden', border: `6px solid ${C.blue}`}}><Img src={staticFile('headshot.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
      </div>
      <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', fontFamily: s.rtl ? F.ar : F.head, fontWeight: 800, fontSize: 72, color: C.text, opacity: b, transform: `translateY(${(1 - b) * 30}px)`}}>{s.cta}</div>
      {!s.keyword && <div style={{position: 'absolute', top: 1010, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${c})`}}>
        <div style={{padding: '24px 54px', borderRadius: 999, background: `linear-gradient(${C.btnTop}, ${C.btnBot})`, fontFamily: F.body, fontWeight: 700, fontSize: 44, color: '#fff', boxShadow: '0 12px 40px rgba(47,123,255,0.45)'}}>abdesson.com/football →</div>
      </div>}
      {s.keyword && (() => {
        const typed = Math.max(0, Math.min(s.keyword.length, Math.floor((f - 24) / 3)));
        const d = spring({frame: f - 24 - s.keyword.length * 3 - 10, fps, config: {damping: 14}});
        const pulse = 1 + 0.04 * Math.sin(f / 5);
        return (<>
          <div style={{position: 'absolute', top: 1010, left: 90, right: 90, display: 'flex', alignItems: 'center', gap: 22, padding: '22px 30px', borderRadius: 28, background: 'rgba(255,255,255,0.96)', transform: `scale(${c})`, boxShadow: '0 14px 40px rgba(0,0,0,0.35)'}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: 'linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)', flexShrink: 0}} />
            <div style={{flex: 1}}>
              <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 26, color: '#666'}}>you · now</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 54, color: '#111', letterSpacing: 2}}>{s.keyword.slice(0, typed)}<span style={{opacity: f % 14 < 7 && typed < s.keyword.length ? 1 : 0}}>|</span></div>
            </div>
            <div style={{fontSize: 46, color: '#ED4956', transform: `scale(${typed >= s.keyword.length ? pulse : 1})`}}>♥</div>
          </div>
          <div style={{position: 'absolute', top: 1220, left: 110, right: 70, display: 'flex', justifyContent: 'flex-end', opacity: d, transform: `translateY(${(1 - d) * 40}px)`}}>
            <div style={{padding: '22px 30px', borderRadius: '30px 30px 8px 30px', background: 'linear-gradient(135deg,#7B2FF7,#2F7BFF)', color: '#fff', fontFamily: F.body, fontWeight: 700, fontSize: 34, lineHeight: 1.3, maxWidth: 820, boxShadow: '0 14px 40px rgba(47,123,255,0.45)'}}>
              <div style={{fontSize: 26, opacity: 0.85, direction: s.rtl ? 'rtl' : 'ltr', fontFamily: s.rtl ? F.ar : F.body}}>{s.rtl ? '📩 رابط التطبيق المجاني:' : '📩 Here\'s your free app:'}</div>
              <div style={{fontWeight: 800, fontSize: 31, whiteSpace: 'nowrap'}}>{s.url}</div>
            </div>
          </div>
        </>);
      })()}
      <div style={{position: 'absolute', top: 1500, width: '100%', textAlign: 'center', fontFamily: F.body, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.cyan, opacity: c}}>{s.keyword ? 'AOF MATCH TAG · FREE' : 'ANALYSE · PERFORM · INNOVATE.'}</div>
    </AbsoluteFill>
  );
};

/* ======================= VIDEO FROM SPEC ======================= */
const SCENES: Record<string, React.FC<{s: Any}>> = {title: Title, board: Board, stats: Stats, heatmap: Heatmap, shotmap: ShotMap, takeaway: Takeaway, end: End};

export const SeriesVideo: React.FC<{spec: Any}> = ({spec}) => {
  const total = spec.durationFrames;
  const scenes = spec.scenes as Any[];
  return (
    <AbsoluteFill style={{background: C.navy900}}>
      {scenes.map((sc, i) => {
        const from = sc.from;
        const to = i < scenes.length - 1 ? scenes[i + 1].from : total;
        const Comp = SCENES[sc.type];
        return (
          <Sequence key={i} from={from} durationInFrames={to - from}>
            <Comp s={sc} />
            {i > 0 && <Audio src={staticFile('sfx/whoosh.wav')} volume={0.22} />}
          </Sequence>
        );
      })}
      <Sequence from={scenes[1]?.from ?? 0} durationInFrames={Math.max(1, (scenes[scenes.length - 1]?.from ?? total) - (scenes[1]?.from ?? 0))}><CornerBug /></Sequence>
      {spec.segments.map((sg: Any) => (
        <Sequence key={sg.id} from={Math.round(sg.start * 25)}><Audio src={staticFile(`vo/${spec.id}/${sg.id}.wav`)} /></Sequence>
      ))}
      <Captions segs={spec.segments} rtl={spec.lang === 'ar'} />
    </AbsoluteFill>
  );
};

/* ======================= COVER ======================= */
export const SeriesCover: React.FC<{spec: Any; photo?: string}> = ({spec, photo = 'plate_suit.jpg'}) => (
  <AbsoluteFill>
    <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 50%'}} />
    <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(4,11,28,0.98) 0%, rgba(4,11,28,0.88) 40%, rgba(4,11,28,0) 64%)'}} />
    <div style={{position: 'absolute', left: 60, top: 280}}><AOFWordmark size={92} /></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1060, fontFamily: F.head, fontWeight: 800, fontSize: 108, lineHeight: 1.0, color: C.text}}
      dangerouslySetInnerHTML={{__html: spec.cover.replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)}} />
    <div style={{position: 'absolute', left: 60, top: 1500, fontFamily: F.body, fontWeight: 700, fontSize: 30, color: C.cyan, letterSpacing: 3}}>ABDESS ON FOOTBALL · {spec.id.replace('v', 'EP ')}</div>
  </AbsoluteFill>
);

/* ======================= COVER v2: presenter right, tactics card left ======================= */
const PHOTOS: [string, number, number, number, number][] = [
  // file, w, h, face centre x (0-1), face centre y (0-1)
  ['plate_suit.jpg', 1082, 1357, 0.45, 0.24],
  ['plate_blazer.png', 1122, 1402, 0.50, 0.23],
  ['plate_wide.png', 1122, 1402, 0.585, 0.22],
];
export const SeriesCover2: React.FC<{spec: Any}> = ({spec}) => {
  const n = parseInt(spec.id.slice(1), 10);
  const [file, w, h, fx, fy] = PHOTOS[(n - 1) % 3];
  const W = file === 'plate_wide.png' ? 1700 : 1350;
  const H = (W * h) / w;
  const left = 770 - fx * W, top = 720 - fy * H;
  return (
    <AbsoluteFill style={{background: C.navy900, overflow: 'hidden'}}>
      <Img src={staticFile(file)} style={{position: 'absolute', left, top, width: W, height: H}} />
      <AbsoluteFill style={{background: 'linear-gradient(to right, rgba(4,11,28,0.92) 0%, rgba(4,11,28,0.55) 38%, rgba(4,11,28,0) 60%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, #040B1C 0%, rgba(4,11,28,0.6) 14%, rgba(4,11,28,0) 26%, rgba(4,11,28,0) 52%, rgba(4,11,28,0.9) 66%, #040B1C 80%)'}} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 296, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <AOFWordmark size={64} />
        <div style={{padding: '10px 22px', borderRadius: 999, background: `linear-gradient(${C.btnTop}, ${C.btnBot})`, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: 1}}>EP {String(n).padStart(2, '0')}</div>
      </div>
      <div style={{position: 'absolute', left: 50, top: 440, width: 540, transform: 'rotate(-3deg)', borderRadius: 16, overflow: 'hidden', border: `4px solid ${C.cyan}`, boxShadow: '0 30px 80px rgba(0,0,0,0.7)', background: C.navy900}}>
        <Img src={staticFile(`covers/${spec.id}.png`)} style={{width: '100%', display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1180, fontFamily: F.head, fontWeight: 800, fontSize: 104, lineHeight: 1.0, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,0.8)'}} dangerouslySetInnerHTML={hl(spec.cover)} />
      <div style={{position: 'absolute', left: 60, top: 1580, fontFamily: F.body, fontWeight: 700, fontSize: 28, color: C.cyan, letterSpacing: 4}}>ABDESS ON FOOTBALL · ANALYSIS</div>
    </AbsoluteFill>
  );
};
