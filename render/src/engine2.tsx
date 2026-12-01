// AOF engine v2: creative layer for Series 3 (v11–v30)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from './theme';
import {BrandBG, Captions, CornerBug, ThemeCtx, clamp, ease} from './components';
import {Board, End, Heatmap, ShotMap, Stats, Takeaway, Title} from './engine';

type Any = any;
const hl = (t: string) => ({__html: String(t).replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)});

/* ---------- Kinetic slam title: words land one by one with shake + RGB split ---------- */
export const Kinetic: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words: string[] = String(s.big).split(' ');
  const step = s.step ?? 5;
  const lastLand = (words.length - 1) * step;
  const shakeAmt = words.reduce((a, _, i) => a + Math.max(0, 1 - Math.abs(f - i * step - 2) / 4), 0);
  const sx = Math.sin(f * 2.3) * 7 * shakeAmt, sy = Math.cos(f * 1.7) * 6 * shakeAmt;
  const kick = spring({frame: f - lastLand - 4, fps, config: {damping: 16}});
  return (
    <AbsoluteFill>
      {!s.noBg && <BrandBG />}
      {s.kicker && <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontFamily: F.body, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: C.cyan, opacity: interpolate(f, [0, 6], [0.4, 1], clamp)}}>{s.kicker}</div>}
      <div style={{position: 'absolute', left: 50, right: 50, top: s.top ?? 560, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 26px', direction: /[\u0600-\u06FF]/.test(String(s.big)) ? 'rtl' : 'ltr', transform: `translate(${sx}px, ${sy}px)`}}>
        {words.map((w, i) => {
          const t = f - i * step;
          if (t < 0) return null;
          const sc = interpolate(t, [0, 4, 7], [2.4, 0.94, 1], clamp);
          const op = interpolate(t, [0, 2], [0.7, 1], clamp);
          const split = interpolate(t, [0, 8], [14, 0], clamp);
          const yel = w.startsWith('*');
          const txt = w.replace(/\*/g, '');
          return (
            <span key={i} style={{display: 'inline-block', fontFamily: F.head, fontWeight: 800, fontSize: s.size ?? 128, lineHeight: 1.02, color: yel ? C.yellow : C.text, opacity: op, transform: `scale(${sc}) rotate(${(i % 2 ? 1 : -1) * interpolate(t, [0, 6], [6, 0], clamp)}deg)`,
              textShadow: `${split}px 0 0 rgba(255,77,79,0.75), ${-split}px 0 0 rgba(34,211,238,0.75), 0 10px 40px rgba(0,0,0,0.5)`}}>{txt}</span>
          );
        })}
      </div>
      {s.sub && <div style={{position: 'absolute', left: 80, right: 80, top: s.subTop ?? 960, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 50, color: C.muted, opacity: kick, transform: `translateY(${(1 - kick) * 30}px)`}} dangerouslySetInnerHTML={hl(s.sub)} />}
      {s.count && (() => {
        const v = interpolate(f, [lastLand, lastLand + (s.count.dur ?? 30)], [s.count.from, s.count.to], {...clamp, easing: ease});
        return <div style={{position: 'absolute', top: s.count.top ?? 820, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: s.count.size ?? 220, color: C.yellow, textShadow: '0 10px 60px rgba(245,197,24,0.35)'}}>{s.count.prefix ?? ''}{v.toFixed(s.count.dp ?? 0)}{s.count.suffix ?? ''}</div>;
      })()}
    </AbsoluteFill>
  );
};

/* ---------- Radar (percentiles 0–100) ---------- */
export const Radar: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const N = s.axes.length, R = 300, cx = 540, cy = 815;
  const pt = (i: number, v: number) => [cx + Math.sin((i / N) * Math.PI * 2) * R * v, cy - Math.cos((i / N) * Math.PI * 2) * R * v];
  const poly = (vals: number[], p: number) => vals.map((v, i) => pt(i, (v / 100) * p).join(',')).join(' ');
  const pa = spring({frame: f - 8, fps, config: {damping: 16}});
  const pb = spring({frame: f - (s.bAt ?? 40), fps, config: {damping: 16}});
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      <div style={{position: 'absolute', left: 60, top: 372, display: 'flex', gap: 28}}>
        {[s.a, s.b].filter(Boolean).map((p: Any, i: number) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.body, fontWeight: 800, fontSize: 30, color: C.text, opacity: i ? pb : pa}}><div style={{width: 26, height: 26, borderRadius: 6, background: i ? C.orange : C.cyan}} />{p.name}</div>
        ))}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={Array.from({length: N}, (_, i) => pt(i, r).join(',')).join(' ')} fill="none" stroke={C.slate} strokeOpacity={0.35} strokeWidth={2} />)}
        {s.axes.map((_: string, i: number) => { const [x, y] = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={C.slate} strokeOpacity={0.3} strokeWidth={2} />; })}
        <polygon points={poly(s.a.vals, pa)} fill={C.cyan} fillOpacity={0.25} stroke={C.cyan} strokeWidth={5} />
        {s.b && <polygon points={poly(s.b.vals, pb)} fill={C.orange} fillOpacity={0.22} stroke={C.orange} strokeWidth={5} />}
        {s.axes.map((a: string, i: number) => {
          const [x, y] = pt(i, 1.2);
          return <text key={a} x={x} y={y + 10} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={28} fill={s.hl === i ? C.yellow : C.text}>{a}</text>;
        })}
        {s.a.vals.map((v: number, i: number) => { const [x, y] = pt(i, (v / 100) * pa); return <circle key={i} cx={x} cy={y} r={8} fill={C.cyan} />; })}
      </svg>
      <div style={{position: 'absolute', right: 60, top: 1180, padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${C.slate}`, color: C.slate, fontFamily: F.body, fontWeight: 700, fontSize: 18}}>Percentile vs position · illustrative</div>
    </AbsoluteFill>
  );
};

/* ---------- Pass network ---------- */
const PitchBG: React.FC<{k: number}> = ({k}) => {
  const st = {stroke: C.cyan, strokeOpacity: 0.55, strokeWidth: 2.2, fill: 'none'};
  return (
    <g>
      {Array.from({length: 10}, (_, i) => <rect key={i} x={0} y={i * 10.5 * k} width={68 * k} height={10.5 * k} fill={i % 2 ? C.pitch950 : C.pitch900} />)}
      <rect x={0} y={0} width={68 * k} height={105 * k} {...st} />
      <line x1={0} x2={68 * k} y1={52.5 * k} y2={52.5 * k} {...st} />
      <circle cx={34 * k} cy={52.5 * k} r={9.15 * k} {...st} />
      <rect x={13.84 * k} y={0} width={40.32 * k} height={16.5 * k} {...st} />
      <rect x={13.84 * k} y={88.5 * k} width={40.32 * k} height={16.5 * k} {...st} />
    </g>
  );
};
export const Network: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const k = 7.5, W = 68 * k, Hh = 105 * k, left = 60, top = 390;
  const nodes: Record<string, [number, number, number]> = s.nodes; // id: [x, y, touches]
  const maxE = Math.max(...s.edges.map((e: Any) => e[2]));
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 44, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      <svg width={W} height={Hh} style={{position: 'absolute', left, top, borderRadius: 10}}>
        <PitchBG k={k} />
        {s.edges.map((e: Any, i: number) => {
          const t = interpolate(f, [6 + i * 2, 16 + i * 2], [0, 1], {...clamp, easing: ease});
          const a = nodes[e[0]], b = nodes[e[1]];
          const hot = s.hot && s.hot.includes(`${e[0]}-${e[1]}`) && f >= (s.hotAt ?? 0);
          return <line key={i} x1={a[0] * k} y1={a[1] * k} x2={(a[0] + (b[0] - a[0]) * t) * k} y2={(a[1] + (b[1] - a[1]) * t) * k} stroke={hot ? C.yellow : C.ice} strokeOpacity={hot ? 0.95 : 0.25 + 0.5 * (e[2] / maxE)} strokeWidth={2 + 12 * (e[2] / maxE)} strokeLinecap="round" />;
        })}
        {Object.entries(nodes).map(([id, n], i) => {
          const t = interpolate(f, [2 + i * 2, 10 + i * 2], [0, 1], clamp);
          const key = s.key === id && f >= (s.hotAt ?? 0);
          return (
            <g key={id} opacity={t}>
              <circle cx={n[0] * k} cy={n[1] * k} r={(10 + n[2] / 6) * t} fill={key ? C.yellow : C.blue} stroke="#fff" strokeWidth={3} />
              <text x={n[0] * k} y={n[1] * k + 8} textAnchor="middle" fontFamily="Inter, Cairo" fontWeight={800} fontSize={22} fill={key ? C.navy900 : '#fff'}>{id}</text>
            </g>
          );
        })}
      </svg>
      {(s.chips ?? []).map((c: Any, i: number) => (
        <div key={i} style={{position: 'absolute', left: 600, right: 40, top: 430 + i * 120, opacity: interpolate(f, [c.at, c.at + 6], [0, 1], clamp), transform: `translateX(${(1 - interpolate(f, [c.at, c.at + 8], [0, 1], clamp)) * 60}px)`, padding: '12px 18px', borderRadius: 12, background: c.color ?? C.white, color: C.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 32, lineHeight: 1.15}}>{c.text}</div>
      ))}
      <div style={{position: 'absolute', right: 60, top: 1180, padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${C.slate}`, color: C.slate, fontFamily: F.body, fontWeight: 700, fontSize: 18}}>Line = passes · dot = touches · illustrative</div>
    </AbsoluteFill>
  );
};

/* ---------- VS showdown ---------- */
export const Versus: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inL = spring({frame: f, fps, config: {damping: 15}});
  const vs = spring({frame: f - 8, fps, config: {damping: 9, stiffness: 220}});
  const side = (p: Any, right: boolean, prog: number) => (
    <div style={{position: 'absolute', top: 430, [right ? 'right' : 'left']: 40, width: 460, height: 640, borderRadius: 26, background: right ? 'rgba(242,138,53,0.12)' : 'rgba(47,123,255,0.14)', border: `3px solid ${right ? C.orange : C.blue}`, transform: `translateX(${(1 - prog) * (right ? 500 : -500)}px)`, padding: 30, boxSizing: 'border-box'}}>
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 44, color: right ? C.orange : C.cyan, lineHeight: 1.05}}>{p.name}</div>
      <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 26, color: C.muted, marginTop: 6}}>{p.sub}</div>
      {p.rows.map((r: Any, i: number) => {
        const t = interpolate(f, [18 + i * 8, 36 + i * 8], [0, 1], {...clamp, easing: ease});
        const win = s.win && s.win[i] === (right ? 1 : 0);
        return (
          <div key={i} style={{marginTop: 30}}>
            <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 24, color: C.muted}}>{s.labels[i]}</div>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 62, color: win && t > 0.95 ? C.yellow : C.text}}>{(r * t).toFixed(s.dp?.[i] ?? 0)}{s.units?.[i] ?? ''}{win && t > 0.95 ? ' ✓' : ''}</div>
          </div>
        );
      })}
    </div>
  );
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 310, fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text, textAlign: 'center'}} dangerouslySetInnerHTML={hl(s.header)} />
      {side(s.a, false, inL)}
      {side(s.b, true, inL)}
      <div style={{position: 'absolute', top: 690, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{width: 130, height: 130, borderRadius: 65, background: C.yellow, color: C.navy900, fontFamily: F.head, fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${vs}) rotate(${(1 - vs) * 90}deg)`, boxShadow: '0 0 0 10px rgba(245,197,24,0.25)'}}>VS</div>
      </div>
      <div style={{position: 'absolute', right: 60, top: 1100, padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${C.slate}`, color: C.slate, fontFamily: F.body, fontWeight: 700, fontSize: 18}}>Illustrative data</div>
    </AbsoluteFill>
  );
};

/* ---------- Goal frame (penalties / finishing zones) ---------- */
export const GoalFrame: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const gw = 900, gh = 300, gx = 90, gy = 560; // 7.32 x 2.44 m
  const cells: number[][] = s.cells; // 2 rows x 3 cols, percentages
  const mx = Math.max(...cells.flat());
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 320, fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text}} dangerouslySetInnerHTML={hl(s.header)} />
      {s.sub && <div style={{position: 'absolute', left: 60, right: 60, top: 390, fontFamily: F.body, fontWeight: 700, fontSize: 30, color: C.ice}}>{s.sub}</div>}
      <svg width={1080} height={1200} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={gy + gh} width={1080} height={300} fill={C.pitch900} />
        {/* net */}
        {Array.from({length: 24}, (_, i) => <line key={'n' + i} x1={gx + (i * gw) / 23} x2={gx + (i * gw) / 23} y1={gy} y2={gy + gh} stroke="#fff" strokeOpacity={0.08} />)}
        {Array.from({length: 9}, (_, i) => <line key={'m' + i} x1={gx} x2={gx + gw} y1={gy + (i * gh) / 8} y2={gy + (i * gh) / 8} stroke="#fff" strokeOpacity={0.08} />)}
        {cells.map((row, r) => row.map((v, c) => {
          const t = interpolate(f, [6 + (r * 3 + c) * 4, 18 + (r * 3 + c) * 4], [0, 1], clamp);
          const x = gx + (c * gw) / 3, y = gy + (r * gh) / 2;
          const hot = v === mx;
          return (
            <g key={`${r}${c}`}>
              <rect x={x + 4} y={y + 4} width={gw / 3 - 8} height={gh / 2 - 8} rx={8} fill={hot ? C.yellow : C.red} fillOpacity={(0.12 + 0.6 * (v / mx)) * t} />
              <text x={x + gw / 6} y={y + gh / 4 + 18} textAnchor="middle" fontFamily="Montserrat, Cairo" fontWeight={800} fontSize={52} fill={hot ? C.yellow : C.text} opacity={t}>{Math.round(v * t)}%</text>
            </g>
          );
        }))}
        <rect x={gx - 12} y={gy - 12} width={gw + 24} height={gh + 12} fill="none" stroke="#fff" strokeWidth={14} />
        {(s.shots ?? []).map((sh: number[], i: number) => {
          const t = interpolate(f, [s.shotsAt ?? 40 + i * 3, (s.shotsAt ?? 40) + i * 3 + 6], [0, 1], clamp);
          return t > 0 ? <circle key={i} cx={gx + sh[0] * gw} cy={gy + sh[1] * gh} r={8 * t} fill="#fff" fillOpacity={0.75} stroke={C.navy900} strokeWidth={2} /> : null;
        })}
      </svg>
      {(s.chips ?? []).map((c: Any, i: number) => (
        <div key={i} style={{position: 'absolute', left: 60, top: 960 + i * 64, opacity: interpolate(f, [c.at, c.at + 6], [0, 1], clamp), padding: '8px 16px', borderRadius: 10, background: c.color ?? C.white, color: C.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 30, display: 'inline-block'}}>{c.text}</div>
      ))}
      <div style={{position: 'absolute', right: 60, top: 1180, padding: '6px 12px', borderRadius: 8, border: `1.5px solid ${C.slate}`, color: C.slate, fontFamily: F.body, fontWeight: 700, fontSize: 18}}>Illustrative data</div>
    </AbsoluteFill>
  );
};

/* ---------- Diagonal wipe transition ---------- */
const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  const x1 = interpolate(f, [0, 12], [-1700, 1500], {...clamp, easing: ease});
  const x2 = interpolate(f, [2, 14], [-1700, 1500], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: -300, height: 2600, width: 520, left: x2, background: C.cyan, transform: 'skewX(-18deg)', opacity: 0.95}} />
      <div style={{position: 'absolute', top: -300, height: 2600, width: 380, left: x1, background: C.blue, transform: 'skewX(-18deg)'}} />
    </AbsoluteFill>
  );
};

/* ---------- Progress bar (retention) ---------- */
const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 252, height: 6, borderRadius: 3, background: 'rgba(120,170,255,0.18)'}}>
      <div style={{width: `${(f / 1499) * 100}%`, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${C.cyan}, ${C.yellow})`}} />
    </div>
  );
};

const SCENES2: Record<string, React.FC<{s: Any}>> = {title: Title, kinetic: Kinetic, board: Board, stats: Stats, heatmap: Heatmap, shotmap: ShotMap, takeaway: Takeaway, end: End, radar: Radar, network: Network, versus: Versus, goal: GoalFrame};

export const SeriesVideo2: React.FC<{spec: Any}> = ({spec}) => {
  const total = spec.durationFrames;
  const scenes = spec.scenes as Any[];
  return (
    <ThemeCtx.Provider value={{v2: true}}>
      <AbsoluteFill style={{background: C.navy900}}>
        {scenes.map((sc, i) => {
          const from = sc.from;
          const to = i < scenes.length - 1 ? scenes[i + 1].from : total;
          const Comp = SCENES2[sc.type];
          const s = sc.type === 'board' ? {trails: true, ...sc} : sc;
          return (
            <Sequence key={i} from={from} durationInFrames={to - from}>
              <Comp s={s} />
              {i > 0 && <Audio src={staticFile('sfx/whoosh.wav')} volume={0.25} />}
            </Sequence>
          );
        })}
        {scenes.slice(1).map((sc, i) => (
          <Sequence key={'w' + i} from={Math.max(0, sc.from - 6)} durationInFrames={16}><Wipe /></Sequence>
        ))}
        <Sequence from={scenes[1]?.from ?? 0} durationInFrames={Math.max(1, (scenes[scenes.length - 1]?.from ?? total) - (scenes[1]?.from ?? 0))}><CornerBug /></Sequence>
        <Progress />
        {spec.segments.map((sg: Any) => (
          <Sequence key={sg.id} from={Math.round(sg.start * 25)}><Audio src={staticFile(`vo/${spec.id}/${sg.id}.wav`)} /></Sequence>
        ))}
        <Captions segs={spec.segments} rtl={spec.lang === 'ar'} />
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
