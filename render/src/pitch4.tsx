// Moving players, passing lines and app-style telestration on a tilted pitch
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {F} from './theme';

type Any = any;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// pitch units: x 0..68 (width), y 0..105 (length); home attacks up (y decreasing)
const HOME = [[34, 98], [10, 80], [26, 84], [42, 84], [58, 80], [22, 66], [34, 70], [46, 66], [12, 48], [34, 44], [56, 48]];
const AWAY = [[34, 7], [12, 26], [27, 22], [41, 22], [56, 26], [14, 40], [28, 42], [40, 42], [54, 40], [28, 54], [40, 54]];
export const pos = (team: number, i: number, f: number, seed = 0): [number, number] => {
  const b = (team ? AWAY : HOME)[i];
  const k = i * 1.7 + seed * 0.9 + team * 3.1;
  const drift = Math.sin(f / 90 + seed) * 6 * (team ? -1 : 1);
  return [b[0] + 4 * Math.sin(f / 37 + k) + 2 * Math.sin(f / 13 + k * 2), b[1] + 5 * Math.sin(f / 47 + k * 1.3) + drift * (i ? 1 : 0.2)];
};
const SEQ = [6, 5, 9, 7, 10, 6, 8, 9, 5, 7, 4, 6];
const W = 68, L = 105;

const PitchLines: React.FC<{c: string}> = ({c}) => (
  <g fill="none" stroke={c} strokeWidth={0.35} opacity={0.85}>
    <rect x={0} y={0} width={W} height={L} />
    <line x1={0} y1={L / 2} x2={W} y2={L / 2} />
    <circle cx={W / 2} cy={L / 2} r={9.15} />
    <rect x={13.84} y={0} width={40.32} height={16.5} />
    <rect x={13.84} y={L - 16.5} width={40.32} height={16.5} />
    <rect x={24.84} y={0} width={18.32} height={5.5} />
    <rect x={24.84} y={L - 5.5} width={18.32} height={5.5} />
  </g>
);

/* Live tilted pitch with 22 moving players, ball and drawn pass lines.
   mode: 'bg' | 'draw' | 'track' | 'passes' */
export const LivePitch: React.FC<{p: Any; mode?: string; seed?: number; opacity?: number; top?: number; tilt?: number; w?: number}> = ({p, mode = 'bg', seed = 0, opacity = 1, top = 520, tilt = 38, w = 900}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const PASS = 24;
  const n = Math.floor(f / PASS);
  const t = (f % PASS) / PASS;
  const holder = (k: number) => SEQ[(k + seed) % SEQ.length];
  const a = pos(0, holder(n), f, seed), b = pos(0, holder(n + 1), f, seed);
  const tb = interpolate(t, [0.45, 0.95], [0, 1], clamp);
  const ball: [number, number] = [a[0] + (b[0] - a[0]) * tb, a[1] + (b[1] - a[1]) * tb];
  const lines = [] as React.ReactNode[];
  const nLines = mode === 'passes' ? 6 : 3;
  for (let k = Math.max(0, n - nLines); k <= n; k++) {
    const A = pos(0, holder(k), f, seed), B = pos(0, holder(k + 1), f, seed);
    const age = n - k + t;
    const op = k === n ? interpolate(t, [0.4, 0.6], [0, 1], clamp) : Math.max(0, 1 - age / (nLines + 1));
    const prog = k === n ? tb : 1;
    lines.push(<line key={'l' + k} x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * prog} y2={A[1] + (B[1] - A[1]) * prog} stroke={mode === 'passes' ? p.a : '#fff'} strokeWidth={mode === 'passes' ? 0.9 : 0.6} strokeDasharray={mode === 'passes' ? undefined : '1.6 1'} opacity={op} strokeLinecap="round" />);
  }
  // tracked player (track mode): home #9
  const tr = 9;
  const trail: string[] = [];
  for (let q = Math.max(0, f - 90); q <= f; q += 3) { const P = pos(0, tr, q, seed); trail.push(`${P[0]},${P[1]}`); }
  const pT = pos(0, tr, f, seed);
  const step = (s: number) => spring({frame: f - s, fps, config: {damping: 14}});
  // telestration (draw mode)
  const sp = pos(0, 10, f, seed);
  const runFrom = pos(0, 8, f, seed);
  const offY = Math.min(...AWAY.slice(1, 5).map((_, i) => pos(1, i + 1, f, seed)[1])) + 22;
  return (
    <AbsoluteFill style={{opacity, perspective: 1600}}>
      <div style={{position: 'absolute', left: (1080 - w) / 2, top, width: w, height: w * L / W, transform: `rotateX(${tilt}deg)`, transformOrigin: '50% 0%'}}>
        <svg viewBox={`-3 -3 ${W + 6} ${L + 6}`} width={w} height={w * L / W} style={{overflow: 'visible'}}>
          <defs>
            <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
              {Array.from({length: 10}).map((_, i) => [<stop key={'a' + i} offset={i / 10} stopColor={i % 2 ? '#14563c' : '#176446'} />, <stop key={'b' + i} offset={(i + 1) / 10} stopColor={i % 2 ? '#14563c' : '#176446'} />])}
            </linearGradient>
          </defs>
          <rect x={-3} y={-3} width={W + 6} height={L + 6} rx={2} fill="url(#grass)" opacity={mode === 'bg' ? 0.55 : 0.95} />
          <PitchLines c="#ffffff" />
          {mode === 'draw' && (
            <g>
              {/* zone */}
              <rect x={14} y={18} width={40} height={16} fill={p.c} opacity={0.22 * step(70)} stroke={p.c} strokeWidth={0.4} strokeOpacity={step(70)} />
              {/* offside line */}
              <line x1={-2} x2={W + 2} y1={offY} y2={offY} stroke={p.b} strokeWidth={0.7} opacity={step(100)} />
              {step(100) > 0.5 && <text x={W - 1} y={offY - 1.2} textAnchor="end" fontSize={2.6} fontWeight={900} fill={p.b} fontFamily="Inter">OFFSIDE LINE</text>}
            </g>
          )}
          {lines}
          {mode === 'track' && <polyline points={trail.join(' ')} fill="none" stroke={p.a} strokeWidth={0.8} strokeLinecap="round" opacity={0.9} />}
          {[0, 1].map((team) => Array.from({length: 11}).map((_, i) => {
            const P = pos(team, i, f, seed);
            const col = team ? p.c : p.a;
            return (
              <g key={team + '-' + i}>
                <ellipse cx={P[0]} cy={P[1] + 0.6} rx={1.6} ry={0.7} fill="rgba(0,0,0,0.35)" />
                <circle cx={P[0]} cy={P[1]} r={mode === 'bg' ? 1.45 : 1.95} fill={col} stroke="#fff" strokeWidth={0.3} />
                <text x={P[0]} y={P[1] + 0.75} textAnchor="middle" fontSize={mode === 'bg' ? 1.6 : 2.1} fontWeight={900} fill={p.navy900} fontFamily="Inter">{i + 1}</text>
              </g>
            );
          }))}
          <circle cx={ball[0]} cy={ball[1]} r={0.8} fill="#fff" stroke="#000" strokeWidth={0.15} />
          {mode === 'draw' && (
            <g>
              {/* spotlight circle */}
              <ellipse cx={sp[0]} cy={sp[1] + 0.4} rx={3.6 * step(10)} ry={2.4 * step(10)} fill="none" stroke={p.b} strokeWidth={0.6} />
              <ellipse cx={sp[0]} cy={sp[1] + 0.4} rx={3.6} ry={2.4} fill={p.b} opacity={0.18 * step(10)} />
              {/* dashed run arrow */}
              {(() => {
                const pr = interpolate(f, [35, 60], [0, 1], clamp);
                const ex = runFrom[0] + 10 * pr, ey = runFrom[1] - 20 * pr;
                return pr > 0 ? (
                  <g>
                    <line x1={runFrom[0]} y1={runFrom[1]} x2={ex} y2={ey} stroke="#fff" strokeWidth={0.7} strokeDasharray="1.4 1" />
                    <polygon points={`${ex},${ey - 1.6} ${ex - 1.2},${ey + 0.6} ${ex + 1.2},${ey + 0.6}`} fill="#fff" />
                    {pr > 0.9 && <g><rect x={ex + 1.5} y={ey - 2} width={9} height={3.4} rx={0.8} fill={p.a} /><text x={ex + 6} y={ey + 0.4} textAnchor="middle" fontSize={2.2} fontWeight={900} fill={p.navy900} fontFamily="Inter">22 m</text></g>}
                  </g>
                ) : null;
              })()}
            </g>
          )}
          {mode === 'track' && (
            <g>
              <rect x={pT[0] - 2.6} y={pT[1] - 3.2} width={5.2} height={5.6} fill="none" stroke={p.a} strokeWidth={0.45} />
              <g transform={`translate(${pT[0] + 3}, ${pT[1] - 6})`}>
                <rect width={15} height={4} rx={0.8} fill={p.a} />
                <text x={7.5} y={2.8} textAnchor="middle" fontSize={2.3} fontWeight={900} fill={p.navy900} fontFamily="Inter">#10 · {(28 + 4 * Math.abs(Math.sin(f / 20))).toFixed(1)} km/h</text>
              </g>
            </g>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* Feature demo scene: app toolbar + live pitch + HUD, changes every ~1.6s */
export const TeleScene: React.FC<{s: Any; p: Any}> = ({s, p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mode = s.mode as string;
  const tools = mode === 'draw' ? ['✎ Arrow', '◯ Circle', '▭ Zone', '┄ Offside', '↔ Distance'] : mode === 'track' ? ['👤 Track', '⚡ Sprints', '📏 Distance', '🔥 Heatmap'] : ['🕸 Pass map', '4 ↔ 8', '📈 Completion', '🎯 Key passes'];
  const active = Math.floor(f / 40) % tools.length;
  const label = mode === 'draw' ? 'TELESTRATION' : mode === 'track' ? 'PLAYER TRACKING' : 'PASS MAP';
  const c = spring({frame: f - 4, fps, config: {damping: 12}});
  const zoom = [1, 1.12, 1.04, 1.18][Math.floor(f / 40) % 4];
  const z = interpolate(f % 40, [0, 12], [zoom === 1 ? 1.1 : 1, zoom], clamp);
  const count = (to: number, d = 1) => interpolate(f, [10, 70], [0, to], clamp).toFixed(d);
  const hud = mode === 'track' ? [['DISTANCE', count(10.4) + ' km'], ['SPRINTS', count(23, 0)], ['TOP SPEED', count(32.1) + ' km/h']]
    : mode === 'passes' ? [['4 → 8', count(17, 0) + ' passes'], ['COMPLETION', count(86, 0) + '%'], ['KEY PASSES', count(4, 0)]]
    : [['RUN', '22 m'], ['ZONE', 'Half-space'], ['LINE', 'Offside']];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 55%'}}>
        <LivePitch p={p} mode={mode} seed={s.seed ?? 1} top={470} tilt={44} w={620} />
      </AbsoluteFill>
      {/* app toolbar */}
      <div style={{position: 'absolute', top: 340, left: 40, right: 40, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap'}}>
        {tools.map((t, i) => (
          <div key={i} style={{padding: '10px 18px', borderRadius: 14, fontFamily: F.body, fontWeight: 800, fontSize: 27, color: i === active ? p.navy900 : '#fff', background: i === active ? p.a : 'rgba(10,14,24,0.85)', border: `2px solid ${i === active ? p.a : 'rgba(255,255,255,0.2)'}`, transform: `scale(${i === active ? 1.08 : 1})`}}>{t}</div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 232, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${c}) rotate(-2deg)`}}>
        <div style={{padding: '18px 40px', borderRadius: 18, background: p.b, color: p.navy900, fontFamily: F.head, fontWeight: 900, fontSize: 54}}>{label}</div>
      </div>
      {/* HUD stats */}
      <div style={{position: 'absolute', top: 1240, left: 60, right: 60, display: 'flex', gap: 16}}>
        {hud.map(([k, v], i) => {
          const q = spring({frame: f - 12 - i * 8, fps, config: {damping: 13}});
          return (
            <div key={i} style={{flex: 1, padding: '14px 16px', borderRadius: 16, background: 'rgba(8,10,18,0.88)', borderTop: `5px solid ${[p.a, p.b, p.c][i]}`, transform: `translateY(${(1 - q) * 80}px)`, opacity: q}}>
              <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: 'rgba(255,255,255,0.7)'}}>{k}</div>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#fff'}}>{v}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
