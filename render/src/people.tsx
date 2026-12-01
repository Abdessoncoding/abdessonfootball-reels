// Animated people + shapes: procedural walk/run/dribble cycles (no images), plus "multi-cam" shot changes.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C} from './theme';

type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const at = (o: P, len: number, deg: number): P => [o[0] + Math.sin(rad(deg)) * len, o[1] + Math.cos(rad(deg)) * len];

/* One athlete, drawn from a procedural pose. kind: run | walk | dribble | coach | jump */
export const Athlete: React.FC<{kind: string; t: number; color: string; scale?: number; ball?: boolean; flip?: boolean}> = ({kind, t, color, scale = 1, ball, flip}) => {
  const speed = kind === 'walk' || kind === 'coach' ? 0.75 : 1.4;
  const ph = t * speed;
  const amp = kind === 'walk' || kind === 'coach' ? 26 : 48;
  const lean = kind === 'run' || kind === 'dribble' ? 12 : 3;
  const bob = Math.abs(Math.sin(ph)) * (kind === 'walk' || kind === 'coach' ? 4 : 10);
  const hip: P = [0, -170 - bob];
  const neck: P = at(hip, -120, -lean); // upward
  const head: P = [neck[0] + Math.sin(rad(lean)) * 34, neck[1] - 34];
  const legL = Math.sin(ph) * amp, legR = -legL;
  const kneeBend = (a: number) => Math.max(0, -a) * 1.1 + 8;
  const kL = at(hip, 88, legL), kR = at(hip, 88, legR);
  const fL = at(kL, 86, legL - kneeBend(legL)), fR = at(kR, 86, legR - kneeBend(legR));
  const sh: P = [neck[0], neck[1] + 14];
  const armA = kind === 'coach' ? 18 : -Math.sin(ph) * amp * 0.9;
  const eL = at(sh, 60, armA), eR = at(sh, 60, -armA);
  const hL = at(eL, 54, armA + (kind === 'run' ? 70 : 20)), hR = at(eR, 54, -armA + (kind === 'run' ? 70 : 20));
  const coachArm = kind === 'coach' ? at(sh, 110, 115 + Math.sin(t * 0.25) * 20) : null;
  const L = (a: P, b: P, w: number) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />;
  const ballX = 48 + Math.max(0, Math.sin(ph)) * 22, ballY = -14 - Math.abs(Math.sin(ph * 2)) * 6;
  return (
    <g transform={`scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="#000" opacity={0.35} />
      {L(hip, kL, 34)}{L(kL, fL, 26)}{L(hip, kR, 34)}{L(kR, fR, 26)}
      {L(hip, neck, 50)}
      {L(sh, eL, 22)}{L(eL, hL, 18)}
      {coachArm ? L(sh, coachArm, 20) : <>{L(sh, eR, 22)}{L(eR, hR, 18)}</>}
      <circle cx={head[0]} cy={head[1]} r={28} fill={color} />
      {(ball || kind === 'dribble') && <circle cx={ballX} cy={ballY} r={15} fill="#F2F7FF" stroke="#02050D" strokeWidth={3} />}
    </g>
  );
};

/* A strip of people crossing the frame */
export const PeopleBand: React.FC<{y?: number; preset?: string; seed?: number}> = ({y = 1180, preset = 'mix', seed = 1}) => {
  const f = useCurrentFrame();
  const sets: Record<string, [string, string, number, number, number, boolean][]> = {
    // kind, color, speed px/frame, start x, scale, flip
    mix: [['run', C.blue, 9, -200, 0.95, false], ['dribble', C.orange, 7, 1300, 0.85, true], ['run', C.cyan, 11, -700, 0.7, false]],
    press: [['run', C.blue, 12, -150, 0.9, false], ['run', C.blue, 11, -420, 0.8, false], ['dribble', C.orange, 8, -60, 0.85, false]],
    coach: [['coach', C.yellow, 2.2, 140, 1.0, false], ['walk', C.blue, 3.2, 1250, 0.75, true]],
    duel: [['dribble', C.blue, 8, -150, 0.95, false], ['run', C.orange, 8.6, -360, 0.9, false]],
  };
  const list = sets[preset] ?? sets.mix;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 0 10px rgba(143,216,255,0.35))'}}>
      {list.map(([kind, color, sp, x0, sc, flip], i) => {
        const span = 1080 + 700;
        const raw = x0 + (flip ? -1 : 1) * sp * (f + seed * 13);
        const x = flip ? ((raw % span) + span) % span - 300 : ((raw + 300) % span) - 300;
        const xx = kind === 'coach' ? 140 + Math.sin(f / 30) * 120 : x;
        return <g key={i} transform={`translate(${xx} ${y + i * 26})`}><Athlete kind={kind} t={(f + i * 9) / 3.2} color={color} scale={sc} flip={kind === 'coach' ? Math.cos(f / 30) < 0 : flip} /></g>;
      })}
    </svg>
  );
};

/* Floating geometric shapes */
export const Shapes: React.FC<{seed?: number}> = ({seed = 3}) => {
  const f = useCurrentFrame();
  const items = Array.from({length: 9}, (_, i) => {
    const x = ((i * 137 + seed * 91) % 1000) + 40, y0 = ((i * 271 + seed * 53) % 1500) + 250;
    const y = y0 + Math.sin((f + i * 40) / 45) * 40;
    const rot = (f * (i % 2 ? 0.8 : -0.6) + i * 30) % 360;
    const s = 26 + (i % 4) * 14;
    const col = [C.cyan, C.yellow, C.blue, C.orange][i % 4];
    const shape = i % 3 === 0 ? <polygon points={`0,${-s} ${s * 0.87},${s / 2} ${-s * 0.87},${s / 2}`} /> : i % 3 === 1 ? <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={4} /> : <circle r={s / 2} />;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} fill="none" stroke={col} strokeWidth={3} opacity={0.22}>{shape}</g>;
  });
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{items}</svg>;
};

/* Multi-cam: change framing every ~1.7 s so no shot holds longer than 2 s */
const FRAMES = [
  {s: 1.0, x: 0, y: 0, r: 0},
  {s: 1.09, x: -36, y: -50, r: -0.6},
  {s: 1.05, x: 40, y: 24, r: 0.5},
  {s: 1.12, x: 0, y: -70, r: 0},
  {s: 1.04, x: -30, y: 40, r: 0.4},
];
export const Shots: React.FC<{children: React.ReactNode; every?: number; seed?: number}> = ({children, every = 42, seed = 0}) => {
  const f = useCurrentFrame();
  const idx = Math.floor(f / every);
  const local = f - idx * every;
  const a = FRAMES[(idx + seed) % FRAMES.length], b = FRAMES[(idx + seed + 1) % FRAMES.length];
  // slow drift inside the shot, snap to the next framing at the cut
  const drift = interpolate(local, [0, every], [0, 1]);
  const s = a.s + (b.s - a.s) * 0.08 * drift;
  const flash = idx > 0 ? interpolate(local, [0, 2, 5], [0.16, 0.16, 0], {extrapolateRight: 'clamp'}) : 0;
  const blur = idx > 0 ? interpolate(local, [0, 3], [6, 0], {extrapolateRight: 'clamp'}) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${a.x}px, ${a.y}px) scale(${s}) rotate(${a.r}deg)`, transformOrigin: '50% 45%', filter: blur ? `blur(${blur}px)` : undefined}}>{children}</AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash, pointerEvents: 'none'}} />}
    </AbsoluteFill>
  );
};
