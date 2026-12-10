// AOF engine v3: creative editing layer for Series 4 (v31–v50)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from './theme';
import {BrandBG, Captions, CornerBug, ThemeCtx, clamp, ease} from './components';
import {Board, End, Heatmap, ShotMap, Stats, Takeaway, Title} from './engine';
import {GoalFrame, Kinetic, Network, Radar, Versus} from './engine2';
import {PeopleBand, Shapes, Shots} from './people';

type Any = any;
const hl = (t: string) => ({__html: String(t).replace(/\*(.+?)\*/g, `<span style="color:${C.yellow}">$1</span>`)});

/* ---------- Countdown card: giant outlined rank number + kinetic title ---------- */
export const Rank: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f, fps, config: {damping: 11, stiffness: 160}});
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', top: 280, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 760, lineHeight: 1, color: 'transparent', WebkitTextStroke: `6px ${C.yellow}`, opacity: 0.9 * p, transform: `scale(${2.2 - 1.2 * p}) rotate(${(1 - p) * -25}deg)`}}>{s.rank}</div>
      <div style={{position: 'absolute', top: 360, left: 60, fontFamily: F.body, fontWeight: 800, fontSize: 32, letterSpacing: 6, color: C.cyan}}>{s.kicker ?? 'TOP 5'}</div>
      <Sequence from={6} layout="none"><Kinetic s={{big: s.big, size: s.size ?? 100, top: 1000, step: 4, noBg: true}} /></Sequence>
    </AbsoluteFill>
  );
};

/* ---------- Split screen: WRONG vs RIGHT, two live boards ---------- */
export const Split: React.FC<{s: Any}> = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const z = 0.47;
  const col = (b: Any, i: number) => {
    const p = spring({frame: f - i * 6, fps, config: {damping: 16}});
    const good = i === 1;
    const view = b.view ?? [0, 105], xv = b.xview ?? [0, 68];
    const k = Math.min(960 / (xv[1] - xv[0]), (b.maxH ?? 790) / (view[1] - view[0]));
    const Wd = (xv[1] - xv[0]) * k, Hd = (view[1] - view[0]) * k, left = (1080 - Wd) / 2;
    const inner = {...b, header: undefined, chips: [], dataTag: false, top: 440};
    const sc0 = 500 / Wd;
    const boost = Math.min(1.45, 660 / (Hd * sc0));
    const sc = sc0 * Math.max(1, boost);
    const boxH = Math.min(680, Hd * sc);
    return (
      <div key={i} style={{position: 'absolute', top: 400, [good ? 'right' : 'left']: 30, width: 500, transform: `translateY(${(1 - p) * 80}px)`, opacity: p}}>
        <div style={{display: 'inline-block', padding: '8px 18px', borderRadius: 10, background: good ? '#1FAF5A' : C.red, color: '#fff', fontFamily: F.head, fontWeight: 800, fontSize: 34, marginBottom: 12}}>{good ? '✓ ' : '✕ '}{b.label}</div>
        <div style={{position: 'relative', width: 500, height: boxH, overflow: 'hidden', borderRadius: 12, border: `4px solid ${good ? '#1FAF5A' : C.red}`}}>
          <div style={{position: 'absolute', left: -left * sc - (Wd * sc - 500) / 2, top: -440 * sc, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
            <Board s={inner} />
          </div>
        </div>
        {b.note && <div style={{marginTop: 12, fontFamily: F.body, fontWeight: 800, fontSize: 28, color: good ? '#3BD16F' : C.red, opacity: interpolate(f, [b.noteAt ?? 30, (b.noteAt ?? 30) + 6], [0, 1], clamp)}}>{b.note}</div>}
      </div>
    );
  };
  void z;
  return (
    <AbsoluteFill>
      <BrandBG />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, fontFamily: F.head, fontWeight: 800, fontSize: 46, color: C.text, textAlign: 'center'}} dangerouslySetInnerHTML={hl(s.header)} />
      {col(s.left, 0)}
      {col(s.right, 1)}
      <div style={{position: 'absolute', left: 538, top: 400, width: 4, height: 760, background: `linear-gradient(${C.cyan}, rgba(34,211,238,0))`}} />
    </AbsoluteFill>
  );
};

/* ---------- Broadcast HUD (scoreboard + clock) ---------- */
const Hud: React.FC<{hud: Any}> = ({hud}) => {
  const f = useCurrentFrame();
  const ev = [...hud.events].reverse().find((e: Any) => f >= e[0]) ?? hud.events[0];
  const flash = hud.events.some((e: Any) => f >= e[0] && f < e[0] + 12 && e[3]);
  return (
    <div style={{position: 'absolute', right: 60, top: 268, display: 'flex', borderRadius: 10, overflow: 'hidden', fontFamily: F.body, fontWeight: 900, fontSize: 28, zIndex: 20, boxShadow: flash ? `0 0 0 4px ${C.yellow}` : '0 6px 20px rgba(0,0,0,0.5)'}}>
      <div style={{background: C.blue, color: '#fff', padding: '8px 14px'}}>{hud.home}</div>
      <div style={{background: '#fff', color: C.navy900, padding: '8px 14px'}}>{ev[2]}</div>
      <div style={{background: C.orange, color: C.navy900, padding: '8px 14px'}}>{hud.away}</div>
      <div style={{background: C.navy800, color: C.yellow, padding: '8px 14px'}}>{ev[1]}′</div>
    </div>
  );
};

/* ---------- Scene entry transitions (rotate through styles) ---------- */
const TRANS = ['whip', 'punch', 'iris', 'glitch', 'wipe'];
const Enter: React.FC<{kind: string; children: React.ReactNode}> = ({kind, children}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 9], [0, 1], {...clamp, easing: ease});
  let style: React.CSSProperties = {};
  let overlay: React.ReactNode = null;
  if (kind === 'whip') {
    style = {transform: `translateX(${(1 - t) * 1080}px) skewX(${(1 - t) * -10}deg)`, filter: `blur(${(1 - t) * 26}px)`};
  } else if (kind === 'punch') {
    style = {transform: `scale(${1.35 - 0.35 * t})`};
    overlay = <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 1, 5], [0.4, 0.4, 0], clamp)}} />;
  } else if (kind === 'iris') {
    style = {clipPath: `circle(${t * 130}% at 50% 45%)`};
  } else if (kind === 'glitch') {
    const g = f < 8;
    const sl = (f * 37) % 1920;
    style = g ? {transform: `translateX(${Math.sin(f * 9) * 22}px)`, filter: `hue-rotate(${f * 40}deg) saturate(1.6)`} : {};
    overlay = g ? (
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <div style={{position: 'absolute', top: sl, left: 0, right: 0, height: 90, background: 'rgba(34,211,238,0.35)', transform: `translateX(${Math.cos(f * 5) * 60}px)`}} />
        <div style={{position: 'absolute', top: (sl + 700) % 1920, left: 0, right: 0, height: 50, background: 'rgba(255,77,79,0.35)'}} />
      </AbsoluteFill>
    ) : null;
  } else {
    overlay = (
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <div style={{position: 'absolute', top: -300, height: 2600, width: 520, left: interpolate(f, [0, 12], [-1700, 1500], clamp), background: C.cyan, transform: 'skewX(-18deg)'}} />
        <div style={{position: 'absolute', top: -300, height: 2600, width: 380, left: interpolate(f, [0, 10], [-1700, 1500], clamp), background: C.blue, transform: 'skewX(-18deg)'}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {overlay}
    </AbsoluteFill>
  );
};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 252, height: 6, borderRadius: 3, background: 'rgba(120,170,255,0.18)'}}>
      <div style={{width: `${(f / 1499) * 100}%`, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${C.cyan}, ${C.yellow})`}} />
    </div>
  );
};

const SCENES3: Record<string, React.FC<{s: Any}>> = {title: Title, kinetic: Kinetic, rank: Rank, split: Split, board: Board, stats: Stats, heatmap: Heatmap, shotmap: ShotMap, takeaway: Takeaway, end: End, radar: Radar, network: Network, versus: Versus, goal: GoalFrame};

export const SeriesVideo3: React.FC<{spec: Any}> = ({spec}) => {
  const total = spec.durationFrames;
  const scenes = spec.scenes as Any[];
  return (
    <ThemeCtx.Provider value={{v2: true}}>
      <AbsoluteFill style={{background: C.navy900}}>
        {scenes.map((sc, i) => {
          const from = sc.from;
          const to = i < scenes.length - 1 ? scenes[i + 1].from : total;
          const Comp = SCENES3[sc.type];
          const s = sc.type === 'board' ? {trails: true, ...sc} : sc;
          const kind = sc.trans ?? (i === 0 ? 'none' : TRANS[(i - 1) % TRANS.length]);
          const PRE = ['mix', 'press', 'duel'];
          const people = sc.type === 'kinetic' ? <PeopleBand y={1190} preset={PRE[i % 3]} seed={i} /> : sc.type === 'rank' ? <PeopleBand y={980} preset={PRE[(i + 1) % 3]} seed={i} />
            : sc.type === 'takeaway' ? <PeopleBand y={1200} preset="coach" seed={i} /> : sc.type === 'end' ? <PeopleBand y={sc.keyword ? 1700 : 1420} preset="mix" seed={i} /> : null;
          const body = (
            <Shots seed={i}>
              <Comp s={s} />
              {['kinetic', 'rank', 'takeaway', 'end', 'stats', 'versus'].includes(sc.type) && <Shapes seed={i} />}
              {people}
            </Shots>
          );
          return (
            <Sequence key={i} from={from} durationInFrames={to - from}>
              {kind === 'none' ? body : <Enter kind={kind}>{body}</Enter>}
              {i > 0 && <Audio src={staticFile(`sfx/${spec.sfx ?? 'whoosh'}.wav`)} volume={spec.sfx ? 0.35 : 0.25} />}
            </Sequence>
          );
        })}
        <Sequence from={scenes[1]?.from ?? 0} durationInFrames={Math.max(1, (scenes[scenes.length - 1]?.from ?? total) - (scenes[1]?.from ?? 0))}>{spec.hud ? null : <CornerBug />}</Sequence>
        {spec.hud && <Sequence from={scenes[1]?.from ?? 0} durationInFrames={(scenes[scenes.length - 1]?.from ?? total) - (scenes[1]?.from ?? 0)}><Hud hud={{...spec.hud, events: spec.hud.events.map((e: Any) => [e[0] - (scenes[1]?.from ?? 0), e[1], e[2], e[3]])}} /></Sequence>}
        <Progress />
        {spec.vo !== false && spec.segments.map((sg: Any) => (
          <Sequence key={sg.id} from={Math.round(sg.start * 25)}><Audio src={staticFile(`vo/${spec.id}/${sg.id}.${spec.voExt ?? 'wav'}`)} /></Sequence>
        ))}
        {spec.music && <Audio src={staticFile(`music/${spec.music}.mp3`)} volume={(f) => (spec.vo === false ? 0.55 : 0.12) * Math.min(1, (total - f) / 40)} />}
        <Captions segs={spec.segments} rtl={spec.lang === 'ar'} />
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
