// Stadium covers: original illustrated night stadium + generic action silhouette + title. No real people, no photos.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from './theme';
import {AOFWordmark} from './components';

type Any = any;
type P = [number, number];
const hl = (t: string) => ({__html: String(t).replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)});

// deterministic random
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/* ---------------- poses (600 x 900 box, ground ≈ 860) ---------------- */
type Pose = {head: P; sL: P; sR: P; hL: P; hR: P; eL: P; wL: P; eR: P; wR: P; kL: P; fL: P; kR: P; fR: P; ball?: P};
const POSES: Record<string, Pose> = {
  kick: {head: [300, 118], sL: [248, 200], sR: [352, 196], hL: [278, 425], hR: [326, 422], eL: [180, 262], wL: [105, 245], eR: [398, 300], wR: [425, 385],
    kL: [282, 610], fL: [268, 845], kR: [420, 545], fR: [535, 470], ball: [598, 432]},
  coach: {head: [300, 108], sL: [250, 192], sR: [350, 192], hL: [274, 445], hR: [326, 445], eL: [165, 178], wL: [48, 150], eR: [368, 320], wR: [372, 438],
    kL: [280, 648], fL: [266, 862], kR: [326, 648], fR: [344, 862]},
  keeper: {head: [118, 338], sL: [172, 365], sR: [190, 408], hL: [385, 438], hR: [392, 478], eL: [80, 298], wL: [18, 258], eR: [98, 345], wR: [30, 312],
    kL: [500, 472], fL: [598, 505], kR: [508, 528], fR: [588, 590], ball: [-20, 232]},
  celebrate: {head: [300, 112], sL: [250, 196], sR: [350, 196], hL: [276, 440], hR: [326, 440], eL: [212, 115], wL: [175, 20], eR: [390, 115], wR: [425, 20],
    kL: [250, 640], fL: [215, 862], kR: [352, 640], fR: [388, 862]},
  dribble: {head: [328, 122], sL: [278, 198], sR: [372, 205], hL: [292, 432], hR: [342, 432], eL: [228, 318], wL: [262, 405], eR: [428, 282], wR: [478, 222],
    kL: [392, 598], fL: [338, 790], kR: [238, 622], fR: [160, 760], ball: [430, 840]},
};

const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const limb = (a: P, b: P, w: number, key: string) => <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={w} stroke="#02050D" strokeLinecap="round" />;
const Figure: React.FC<{pose: Pose}> = ({pose: p}) => {
  const neck: P = [(p.sL[0] + p.sR[0]) / 2, (p.sL[1] + p.sR[1]) / 2 - 10];
  return (
    <g>
      {limb(p.hL, p.kL, 76, 'tl')}{limb(p.kL, p.fL, 54, 'cl')}{limb(p.hR, p.kR, 76, 'tr')}{limb(p.kR, p.fR, 54, 'cr')}
      {/* shorts */}
      <polygon points={[p.hL, p.hR, lerp(p.hR, p.kR, 0.42), lerp(p.hL, p.kL, 0.42)].map((q) => q.join(',')).join(' ')} fill="#02050D" stroke="#02050D" strokeWidth={70} strokeLinejoin="round" />
      {/* shirt */}
      <polygon points={[p.sL, p.sR, p.hR, p.hL].map((q) => q.join(',')).join(' ')} fill="#02050D" stroke="#02050D" strokeWidth={78} strokeLinejoin="round" />
      {limb(neck, p.head, 42, 'nk')}
      {limb(p.sL, p.eL, 46, 'ual')}{limb(p.eL, p.wL, 36, 'fal')}{limb(p.sR, p.eR, 46, 'uar')}{limb(p.eR, p.wR, 36, 'far')}
      <circle cx={p.wL[0]} cy={p.wL[1]} r={20} fill="#02050D" /><circle cx={p.wR[0]} cy={p.wR[1]} r={20} fill="#02050D" />
      <circle cx={p.head[0]} cy={p.head[1]} r={52} fill="#02050D" />
      {/* boots */}
      {limb(p.fL, [p.fL[0] + 28, p.fL[1] + 4], 36, 'bl')}{limb(p.fR, [p.fR[0] + 28, p.fR[1] + 4], 36, 'br')}
      {p.ball && <circle cx={p.ball[0]} cy={p.ball[1]} r={30} fill="#F2F7FF" stroke="#02050D" strokeWidth={5} />}
    </g>
  );
};

/* ---------------- stadium ---------------- */
const Stadium: React.FC<{seed: number; accent: string; warm: boolean}> = ({seed, accent, warm}) => {
  const r = rng(seed * 7919 + 13);
  const crowd: React.ReactNode[] = [];
  const cols = ['#F2F7FF', '#8FD8FF', accent, '#2F7BFF', '#F5C518', '#B9C8E6'];
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1080;
    // stands region follows a curve: top edge ≈ 470 + bowl, bottom ≈ 905
    const top = 480 + Math.pow((x - 540) / 540, 2) * 120;
    const y = top + r() * (905 - top);
    crowd.push(<circle key={i} cx={x} cy={y} r={0.8 + r() * 2.2} fill={cols[Math.floor(r() * cols.length)]} opacity={0.18 + r() * 0.5} />);
  }
  const light = warm ? '#FFF3D6' : '#EAF6FF';
  const tower = (x: number, flip: number) => (
    <g key={x}>
      <line x1={x} y1={190} x2={x + flip * 30} y2={900} stroke="#0A1630" strokeWidth={14} />
      <rect x={x - 70} y={150} width={140} height={74} rx={6} fill="#0A1630" />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={x - 52 + (i % 6) * 21} cy={168 + Math.floor(i / 6) * 34} r={8} fill={light} />)}
      <circle cx={x} cy={187} r={300} fill={`url(#glow${seed})`} />
      <polygon points={`${x - 60},${220} ${x + 60},${220} ${540 + flip * -60},${1500} ${540 + flip * -520},${1500}`} fill={`url(#beam${seed})`} opacity={0.5} />
    </g>
  );
  // pitch in perspective: vanishing toward top
  const yT = 905, yB = 1920, xTL = 200, xTR = 880, xBL = -700, xBR = 1780;
  const xAt = (y: number, side: 0 | 1) => {
    const t = (y - yT) / (yB - yT);
    return side ? xTR + (xBR - xTR) * t : xTL + (xBL - xTL) * t;
  };
  const stripeYs: number[] = [];
  for (let i = 0; i <= 12; i++) stripeYs.push(yT + (yB - yT) * Math.pow(i / 12, 1.7));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id={`glow${seed}`}><stop offset="0%" stopColor={light} stopOpacity={0.95} /><stop offset="12%" stopColor={light} stopOpacity={0.45} /><stop offset="45%" stopColor="#8FD8FF" stopOpacity={0.12} /><stop offset="100%" stopColor="#8FD8FF" stopOpacity={0} /></radialGradient>
        <linearGradient id={`beam${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={light} stopOpacity={0.35} /><stop offset="100%" stopColor={light} stopOpacity={0} /></linearGradient>
        <linearGradient id={`sky${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#01040C" /><stop offset="100%" stopColor="#0A1C44" /></linearGradient>
        <radialGradient id={`haze${seed}`} cx="50%" cy="60%" r="60%"><stop offset="0%" stopColor="#8FD8FF" stopOpacity={0.18} /><stop offset="100%" stopColor="#8FD8FF" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#sky${seed})`} />
      {/* roof + tiers */}
      <path d="M -50 470 Q 540 330 1130 470 L 1130 520 Q 540 390 -50 520 Z" fill="#050B1A" />
      {[0, 1, 2, 3].map((t) => <path key={t} d={`M -50 ${520 + t * 100} Q 540 ${400 + t * 112} 1130 ${520 + t * 100}`} stroke="#0D1E40" strokeWidth={3} fill="none" />)}
      <path d="M -50 520 Q 540 390 1130 520 L 1130 905 L -50 905 Z" fill="#071230" opacity={0.85} />
      {crowd}
      {/* advertising boards */}
      <rect x={0} y={892} width={1080} height={16} fill={accent} opacity={0.75} />
      {/* pitch */}
      {stripeYs.slice(0, -1).map((y, i) => (
        <polygon key={i} points={`${xAt(y, 0)},${y} ${xAt(y, 1)},${y} ${xAt(stripeYs[i + 1], 1)},${stripeYs[i + 1]} ${xAt(stripeYs[i + 1], 0)},${stripeYs[i + 1]}`} fill={i % 2 ? '#0B3D2E' : '#0E4A37'} />
      ))}
      {/* far goal + box */}
      <polygon points={`400,${yT + 2} 680,${yT + 2} 720,${yT + 70} 360,${yT + 70}`} fill="none" stroke="#F2F7FF" strokeOpacity={0.7} strokeWidth={3} />
      <rect x={500} y={yT - 26} width={80} height={28} fill="none" stroke="#fff" strokeWidth={4} />
      {/* halfway line + centre circle */}
      <line x1={xAt(1330, 0)} y1={1330} x2={xAt(1330, 1)} y2={1330} stroke="#F2F7FF" strokeOpacity={0.55} strokeWidth={4} />
      <ellipse cx={540} cy={1330} rx={330} ry={78} fill="none" stroke="#F2F7FF" strokeOpacity={0.55} strokeWidth={4} />
      {/* hologram tactics on the grass */}
      <g opacity={0.85}>
        <path d={`M 250 1250 Q 420 1080 640 1120`} stroke={C.cyan} strokeWidth={6} strokeDasharray="14 12" fill="none" />
        <path d={`M 640 1120 Q 760 1030 700 960`} stroke={C.yellow} strokeWidth={6} strokeDasharray="14 12" fill="none" />
        {[[250, 1250], [640, 1120], [700, 960], [820, 1180], [380, 1010]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={14} fill={i % 2 ? C.orange : C.blue} stroke="#fff" strokeWidth={3} />)}
      </g>
      <rect width={1080} height={1920} fill={`url(#haze${seed})`} />
      {tower(150, 1)}
      {tower(930, -1)}
    </svg>
  );
};

const POSE_FOR: Record<string, [string, boolean]> = {
  v01: ['coach', false], v02: ['dribble', false], v03: ['dribble', true], v04: ['kick', false], v05: ['dribble', true], v06: ['kick', true],
  v07: ['dribble', false], v08: ['dribble', true], v09: ['coach', true], v10: ['keeper', false], v11: ['coach', false], v12: ['coach', true],
  v13: ['dribble', false], v14: ['coach', false], v15: ['kick', false], v16: ['kick', true], v17: ['coach', true], v18: ['celebrate', false],
  v19: ['celebrate', true], v20: ['keeper', true], v21: ['dribble', false], v22: ['dribble', true], v23: ['coach', false], v24: ['coach', true],
  v25: ['kick', false], v26: ['keeper', false], v27: ['coach', false], v28: ['keeper', true], v29: ['coach', true], v30: ['celebrate', false],
  v31: ['dribble', false], v32: ['keeper', true], v33: ['kick', false], v34: ['dribble', true], v35: ['coach', false], v36: ['keeper', true], v37: ['celebrate', false], v38: ['dribble', true], v39: ['kick', false], v40: ['keeper', true], v41: ['coach', false], v42: ['dribble', true], v43: ['kick', false], v44: ['coach', true], v45: ['coach', false], v46: ['celebrate', true], v47: ['dribble', false], v48: ['coach', true], v49: ['coach', false], v50: ['celebrate', true],
};
const ACCENTS = [C.orange, C.blue, C.yellow, C.cyan, '#FF4D4F'];

export const StadiumCover: React.FC<{spec: Any}> = ({spec}) => {
  const n = parseInt(spec.id.slice(1), 10);
  const [poseName, flip] = POSE_FOR[spec.id] ?? ['coach', false];
  const pose = POSES[poseName];
  return (
    <AbsoluteFill style={{background: C.navy900, overflow: 'hidden'}}>
      <Stadium seed={n} accent={ACCENTS[n % ACCENTS.length]} warm={n % 3 === 0} />
      {/* silhouette with rim light */}
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'drop-shadow(0 0 2px rgba(234,246,255,0.95)) drop-shadow(0 0 22px rgba(143,216,255,0.55))'}}>
        <g transform={`translate(${flip ? 1080 - 180 : 180} 420) scale(${flip ? -1.2 : 1.2} 1.2)`}><Figure pose={pose} /></g>
      </svg>
      {/* ground shadow */}
      <div style={{position: 'absolute', left: 260, width: 560, top: 1430, height: 60, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0))'}} />
      {/* bottom fade for the title */}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(4,11,28,0.55) 0%, rgba(4,11,28,0) 18%, rgba(4,11,28,0) 60%, rgba(4,11,28,0.9) 72%, #040B1C 84%)'}} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 296, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <AOFWordmark size={64} />
        <div style={{padding: '10px 22px', borderRadius: 999, background: `linear-gradient(${C.btnTop}, ${C.btnBot})`, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: 1}}>EP {String(n).padStart(2, '0')}</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 330, fontFamily: F.head, fontWeight: 800, fontSize: 104, lineHeight: 1.0, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,0.85)'}} dangerouslySetInnerHTML={hl(spec.cover)} />
      <div style={{position: 'absolute', left: 60, top: 1610, fontFamily: F.body, fontWeight: 700, fontSize: 28, color: C.cyan, letterSpacing: 4}}>ABDESS ON FOOTBALL · ANALYSIS</div>
    </AbsoluteFill>
  );
};
