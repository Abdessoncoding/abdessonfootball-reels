// AOF engine v4: Match Tag promo series (m01–m20). Colourful palettes, real app screens, comment-to-DM CTA.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from './theme';
import {ThemeCtx, clamp, ease} from './components';
import {Board, Heatmap, ShotMap, Stats, Takeaway} from './engine';
import {Kinetic, Network, Radar, Versus} from './engine2';
import {Shapes, Shots} from './people';
import {LivePitch, TeleScene} from './pitch4';

type Any = any;

export const PAL: Record<string, Any> = {
  lime:    {navy900: '#06140A', navy800: '#0B2414', blue: '#2BD96B', cyan: '#C6FF3D', yellow: '#C6FF3D', orange: '#FF5FA2', a: '#C6FF3D', b: '#2BD96B', c: '#FF5FA2'},
  magenta: {navy900: '#16041A', navy800: '#2A0A30', blue: '#B14DFF', cyan: '#FF3DB8', yellow: '#FFD23D', orange: '#3DE0FF', a: '#FF3DB8', b: '#B14DFF', c: '#FFD23D'},
  orange:  {navy900: '#170904', navy800: '#2B1206', blue: '#FF7A1A', cyan: '#FFC233', yellow: '#FFC233', orange: '#19D3C5', a: '#FF7A1A', b: '#FFC233', c: '#19D3C5'},
  cyan:    {navy900: '#031219', navy800: '#06202B', blue: '#1FA2FF', cyan: '#22F0E6', yellow: '#22F0E6', orange: '#FF6B4A', a: '#22F0E6', b: '#1FA2FF', c: '#FF6B4A'},
  purple:  {navy900: '#0C0619', navy800: '#180C30', blue: '#7B5CFF', cyan: '#3DF5C8', yellow: '#FFE14D', orange: '#FF5C8A', a: '#7B5CFF', b: '#3DF5C8', c: '#FFE14D'},
  red:     {navy900: '#18040A', navy800: '#2C0814', blue: '#FF2E4D', cyan: '#FFD166', yellow: '#FFD166', orange: '#4DD9FF', a: '#FF2E4D', b: '#FFD166', c: '#4DD9FF'},
};

/* ---------- colourful animated backdrop (blobs + diagonal stripes) ---------- */
const Backdrop: React.FC<{p: Any}> = ({p}) => {
  const f = useCurrentFrame();
  const blob = (x: number, y: number, r: number, col: string, k: number) => (
    <div style={{position: 'absolute', left: x + Math.sin((f + k * 50) / 45) * 90 - r, top: y + Math.cos((f + k * 30) / 55) * 110 - r, width: r * 2, height: r * 2, borderRadius: r, background: col, filter: 'blur(120px)', opacity: 0.55}} />
  );
  return (
    <AbsoluteFill style={{background: p.navy900, overflow: 'hidden'}}>
      {blob(200, 400, 420, p.a, 0)}
      {blob(900, 1300, 460, p.b, 1)}
      {blob(600, 1800, 300, p.c, 2)}
      <AbsoluteFill style={{background: `repeating-linear-gradient(-35deg, rgba(255,255,255,0.035) 0 40px, rgba(0,0,0,0) 40px 120px)`, transform: `translateX(${(f * 2) % 160}px)`}} />
    </AbsoluteFill>
  );
};

/* ---------- Real app screen inside a phone, scrolling + zooming in steps every ~1.8s ---------- */
const AppScene: React.FC<{s: Any; p: Any}> = ({s, p}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const STEP = 45;
  const n = Math.max(1, Math.ceil(durationInFrames / STEP));
  const idx = Math.floor(f / STEP);
  const local = f - idx * STEP;
  const PW = 640, PH = 1080, SW = PW - 40, SH = PH - 40;
  const imgH = (s.h ?? 2400) * (SW / 1075);
  const start = (s.y0 ?? 0) * (SW / 1075);
  const maxScroll = Math.max(0, imgH - SH);
  const span = Math.min(maxScroll - Math.min(start, maxScroll), 900);
  const tgt = (i: number) => Math.min(maxScroll, start + (n <= 1 ? 0 : (span * i) / (n - 1)));
  const tt = spring({frame: local, fps, config: {damping: 20, stiffness: 120}});
  const scroll = tgt(Math.max(0, idx - 1)) + (tgt(idx) - tgt(Math.max(0, idx - 1))) * (idx === 0 ? 1 : tt);
  const zoom = [1, 1.18, 1.05, 1.28, 1.1][idx % 5];
  const zPrev = [1, 1.18, 1.05, 1.28, 1.1][Math.max(0, idx - 1) % 5];
  const z = zPrev + (zoom - zPrev) * tt;
  const ox = [50, 30, 70, 40, 60][idx % 5];
  const enter = spring({frame: f, fps, config: {damping: 14}});
  const tilt = Math.sin(f / 40) * 3;
  // tap ripple each step
  const tx = 160 + ((idx * 263) % 400), ty = 420 + ((idx * 389) % 600);
  const rip = interpolate(local, [8, 26], [0, 1], clamp);
  const cols = [p.a, p.b, p.c];
  return (
    <AbsoluteFill>
      <Backdrop p={p} />
      <div style={{position: 'absolute', left: (1080 - PW) / 2, top: 350, width: PW, height: PH, borderRadius: 64, background: '#0a0a0f', boxShadow: `0 0 0 6px ${p.a}, 0 40px 120px rgba(0,0,0,0.6), 0 0 120px ${p.a}55`, transform: `translateY(${(1 - enter) * 600}px) rotate(${tilt + (1 - enter) * 12}deg)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 20, top: 20, width: SW, height: SH, borderRadius: 52, overflow: 'hidden', background: '#000'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: SW, transformOrigin: `${ox}% 30%`, transform: `scale(${z})`}}>
            <Img src={staticFile(`app/${s.screen}.jpg`)} style={{width: SW, display: 'block', transform: `translateY(${-scroll}px)`}} />
          </div>
          {local > 8 && local < 30 && (
            <div style={{position: 'absolute', left: tx - 90 * rip, top: ty - 90 * rip, width: 180 * rip, height: 180 * rip, borderRadius: 999, border: `8px solid ${cols[idx % 3]}`, opacity: 1 - rip}} />
          )}
          {local > 4 && local < 14 && <div style={{position: 'absolute', left: tx - 34, top: ty - 34, width: 68, height: 68, borderRadius: 99, background: 'rgba(255,255,255,0.55)'}} />}
        </div>
        <div style={{position: 'absolute', left: PW / 2 - 90, top: 30, width: 180, height: 40, borderRadius: 20, background: '#000'}} />
      </div>
      {/* feature chip */}
      {(() => {
        const c = spring({frame: f - 6, fps, config: {damping: 12}});
        return (
          <div style={{position: 'absolute', top: 232, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${c}) rotate(${(1 - c) * -8 - 2}deg)`}}>
            <div style={{padding: '18px 40px', borderRadius: 18, background: cols[(s.k ?? 0) % 3], color: p.navy900, fontFamily: F.head, fontWeight: 900, fontSize: 54, letterSpacing: 2, boxShadow: '0 16px 50px rgba(0,0,0,0.45)'}}>{s.label}</div>
          </div>
        );
      })()}
      {void durationInFrames}
    </AbsoluteFill>
  );
};

/* ---------- CTA: comment FOOTBALL -> follow -> DM with link ---------- */
const CTA: React.FC<{p: Any}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const word = 'FOOTBALL';
  const typed = Math.floor(interpolate(f, [8, 30], [0, word.length], clamp));
  const sent = f > 36;
  const fol = spring({frame: f - 50, fps, config: {damping: 12}});
  const following = f > 70;
  const dm = spring({frame: f - 88, fps, config: {damping: 13}});
  const title = spring({frame: f, fps, config: {damping: 12}});
  const pulse = 1 + Math.sin(f / 4) * 0.03;
  return (
    <AbsoluteFill>
      <Backdrop p={p} />
      <LivePitch p={p} mode="passes" seed={3} opacity={0.35} top={1250} tilt={55} />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 92, color: '#fff', transform: `scale(${title})`, lineHeight: 1}}>GET THE APP</div>
      <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, color: p.a, transform: `scale(${title * pulse}) rotate(-3deg)`, textShadow: `0 0 60px ${p.a}88`, lineHeight: 1.05}}>FREE</div>
      {/* step 1: comment box */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 640, padding: '26px 30px', borderRadius: 999, background: 'rgba(255,255,255,0.96)', display: 'flex', alignItems: 'center', gap: 20, transform: `translateX(${interpolate(f, [0, 10], [-1100, 0], {...clamp, easing: ease})}px)`}}>
        <div style={{width: 64, height: 64, borderRadius: 99, background: `linear-gradient(135deg, ${p.a}, ${p.b})`}} />
        <div style={{flex: 1, fontFamily: F.body, fontWeight: 800, fontSize: 48, color: sent ? '#999' : '#111'}}>{sent ? 'Add a comment…' : (typed ? word.slice(0, typed) : 'Add a comment…')}{!sent && f % 10 < 5 && <span style={{color: p.b}}>|</span>}</div>
        <div style={{fontFamily: F.body, fontWeight: 900, fontSize: 40, color: typed === word.length ? '#0095F6' : '#bbb'}}>Post</div>
      </div>
      {sent && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 790, display: 'flex', gap: 18, alignItems: 'center', opacity: interpolate(f, [36, 42], [0, 1], clamp), transform: `translateY(${interpolate(f, [36, 44], [30, 0], clamp)}px)`}}>
          <div style={{width: 64, height: 64, borderRadius: 99, background: `linear-gradient(135deg, ${p.c}, ${p.a})`}} />
          <div style={{fontFamily: F.body, fontSize: 44, color: '#fff'}}><b>you</b>&nbsp;&nbsp;<span style={{fontWeight: 900, color: p.a}}>FOOTBALL</span> ⚽</div>
        </div>
      )}
      {/* step 2: follow button */}
      <div style={{position: 'absolute', top: 930, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${fol * (following ? 1 : 1 + Math.sin(f / 3) * 0.04)})`}}>
        <div style={{padding: '24px 80px', borderRadius: 18, background: following ? 'rgba(255,255,255,0.18)' : '#0095F6', color: '#fff', fontFamily: F.body, fontWeight: 900, fontSize: 52, border: following ? '3px solid #fff' : 'none'}}>{following ? 'Following ✓' : 'Follow'}</div>
      </div>
      {/* step 3: DM with link */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 1090, transform: `scale(${dm})`, transformOrigin: '10% 0%'}}>
        <div style={{fontFamily: F.body, fontWeight: 800, fontSize: 30, color: '#fff', opacity: 0.8, marginBottom: 10}}>📩 abdessonfootball · now</div>
        <div style={{padding: '28px 34px', borderRadius: '34px 34px 34px 8px', background: `linear-gradient(135deg, ${p.b}, ${p.a})`, color: p.navy900, fontFamily: F.body, fontWeight: 800, fontSize: 42, lineHeight: 1.25}}>
          Here's your free app ⚽<br /><span style={{textDecoration: 'underline'}}>abdesson.com/football/match-tag</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- word-level TikTok captions: max 5 words, no box, word shows just before it's said ---------- */
type W = [string, number, number];
const Captions4: React.FC<{words: W[]; p: Any}> = ({words, p}) => {
  const f = useCurrentFrame();
  const chunks = React.useMemo(() => {
    const out: {w: W[]; s: number; e: number}[] = [];
    let cur: W[] = [];
    words.forEach((w, i) => {
      const gap = i > 0 ? w[1] - words[i - 1][2] : 0;
      if (cur.length && (cur.length >= 5 || gap > 0.35 || /[.,?!]$/.test(cur[cur.length - 1][0]))) { out.push({w: cur, s: cur[0][1], e: cur[cur.length - 1][2]}); cur = []; }
      cur.push(w);
    });
    if (cur.length) out.push({w: cur, s: cur[0][1], e: cur[cur.length - 1][2]});
    return out;
  }, [words]);
  const t = f / 25 + 0.08; // words appear just before they're spoken
  const ch = chunks.find((c, i) => t >= c.s && t < (chunks[i + 1]?.s ?? c.e + 0.5) && t < c.e + 0.6);
  if (!ch) return null;
  const cols = [p.a, p.b, p.c];
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1455, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 30px'}}>
      {ch.w.map((w, i) => {
        if (t < w[1]) return null;
        const age = (t - w[1]) * 25;
        const active = t < w[2] + 0.05;
        const sc = interpolate(age, [0, 3, 6], [0.6, 1.15, 1], clamp);
        return (
          <span key={i} style={{display: 'inline-block', transform: `scale(${sc}) rotate(${active ? -2 : 0}deg)`, fontFamily: F.head, fontWeight: 900, fontSize: 74, lineHeight: 1.1, textTransform: 'uppercase', color: active ? cols[i % 3] : '#fff', WebkitTextStroke: '3px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 6px 22px rgba(0,0,0,0.8)'}}>{w[0].replace(/[.,!?]$/, '')}</span>
        );
      })}
    </div>
  );
};

/* ---------- soft transitions (no hard whips) ---------- */
const SoftIn: React.FC<{kind: number; children: React.ReactNode; p: Any}> = ({kind, children, p}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 12], [0, 1], {...clamp, easing: ease});
  const styles: React.CSSProperties[] = [
    {opacity: t, transform: `scale(${1.08 - 0.08 * t})`, filter: `blur(${(1 - t) * 14}px)`},
    {clipPath: `circle(${t * 140}% at 50% 50%)`},
    {opacity: t, transform: `translateY(${(1 - t) * 120}px)`},
    {clipPath: `inset(0 ${(1 - t) * 100}% 0 0 round 40px)`},
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={styles[kind % styles.length]}>{children}</AbsoluteFill>
      {f < 12 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${[p.a, p.b, p.c][kind % 3]}55, rgba(0,0,0,0) 60%)`, opacity: 1 - t}} />}
    </AbsoluteFill>
  );
};

const SC: Record<string, React.FC<{s: Any}>> = {kinetic: Kinetic, board: Board, stats: Stats, heatmap: Heatmap, shotmap: ShotMap, takeaway: Takeaway, radar: Radar, network: Network, versus: Versus};

export const SeriesVideo4: React.FC<{spec: Any}> = ({spec}) => {
  const p = PAL[spec.pal];
  Object.assign(C, {navy900: p.navy900, navy800: p.navy800, blue: p.blue, cyan: p.cyan, yellow: p.yellow, orange: p.orange});
  const total = spec.durationFrames;
  const scenes = spec.scenes as Any[];
  const words: W[] = React.useMemo(() => spec.segments.flatMap((sg: Any) => (sg.words as W[]).map((w) => [w[0], w[1] + sg.start, w[2] + sg.start] as W)), [spec]);
  return (
    <ThemeCtx.Provider value={{v2: true}}>
      <AbsoluteFill style={{background: p.navy900}}>
        {scenes.map((sc, i) => {
          const from = sc.from;
          const to = i < scenes.length - 1 ? scenes[i + 1].from : total;
          let body: React.ReactNode;
          if (sc.type === 'app') body = <AppScene s={sc} p={p} />;
          else if (sc.type === 'tele') body = <Shots seed={i}><Backdrop p={p} /><TeleScene s={sc} p={p} /></Shots>;
          else if (sc.type === 'cta') body = <CTA p={p} />;
          else {
            const Comp = SC[sc.type];
            const s = sc.type === 'board' ? {trails: true, ...sc} : sc;
            body = (
              <Shots seed={i}>
                <Backdrop p={p} />
                <AbsoluteFill style={{mixBlendMode: sc.type === 'kinetic' || sc.type === 'takeaway' ? 'normal' : 'normal'}}><Comp s={s} /></AbsoluteFill>
                <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.45}}><Backdrop p={p} /></AbsoluteFill>
                {['kinetic', 'takeaway'].includes(sc.type) && <AbsoluteFill style={{zIndex: -0}}><LivePitch p={p} mode="bg" seed={i} opacity={0.55} top={sc.type === 'kinetic' ? 860 : 1020} tilt={52} /></AbsoluteFill>}
                {['kinetic', 'takeaway', 'stats'].includes(sc.type) && <Shapes seed={i} />}
              </Shots>
            );
          }
          return (
            <Sequence key={i} from={from} durationInFrames={to - from}>
              {i === 0 ? body : <SoftIn kind={i} p={p}>{body}</SoftIn>}
              {i > 0 && <Audio src={staticFile('sfx/soft.wav')} volume={0.35} />}
            </Sequence>
          );
        })}
        {spec.segments.map((sg: Any) => (
          <Sequence key={sg.id} from={Math.round(sg.start * 25)}><Audio src={staticFile(`vo/${spec.id}/${sg.id}.mp3`)} /></Sequence>
        ))}
        <Audio src={staticFile(`music/${spec.music}.mp3`)} volume={(fr) => 0.11 * Math.min(1, (total - fr) / 40)} />
        <Captions4 words={words} p={p} />
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};

/* ---------- Cover: big bold text over a tilted real app phone + colour wallpaper ---------- */
export const Cover4: React.FC<{spec: Any}> = ({spec}) => {
  const p = PAL[spec.pal];
  const parts = String(spec.cover).split(/(\*[^*]+\*)/);
  return (
    <AbsoluteFill style={{background: p.navy900, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -200, top: 200, width: 900, height: 900, borderRadius: 999, background: p.a, filter: 'blur(160px)', opacity: 0.6}} />
      <div style={{position: 'absolute', right: -200, bottom: 100, width: 900, height: 900, borderRadius: 999, background: p.b, filter: 'blur(160px)', opacity: 0.55}} />
      <div style={{position: 'absolute', left: 380, top: 820, width: 620, height: 1180, borderRadius: 60, overflow: 'hidden', transform: 'rotate(12deg)', boxShadow: `0 0 0 8px ${p.a}, 0 40px 120px rgba(0,0,0,0.7)`}}>
        <Img src={staticFile(`app/${spec.coverScreen}.jpg`)} style={{width: '100%'}} />
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 260, fontFamily: F.head, fontWeight: 900, fontSize: 132, lineHeight: 0.98, color: '#fff', textTransform: 'uppercase', textShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>
        {parts.map((t, i) => t.startsWith('*') ? <span key={i} style={{color: p.a}}>{t.slice(1, -1)}</span> : <span key={i}>{t}</span>)}
      </div>
      <div style={{position: 'absolute', left: 70, top: 160, padding: '12px 26px', borderRadius: 12, background: p.c, color: p.navy900, fontFamily: F.body, fontWeight: 900, fontSize: 34, letterSpacing: 3}}>AOF MATCH TAG · FREE</div>
      <div style={{position: 'absolute', left: 70, bottom: 170, padding: '20px 34px', borderRadius: 16, background: '#fff', color: '#111', fontFamily: F.head, fontWeight: 900, fontSize: 44, transform: 'rotate(-3deg)'}}>COMMENT “FOOTBALL” ⚽</div>
    </AbsoluteFill>
  );
};
