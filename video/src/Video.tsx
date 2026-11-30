import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/IBMPlexSansArabic';

const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['arabic']});

export const FPS = 30;
export const DURATION = 60 * FPS;

const W = 1920;
const H = 1080;
const PIC_H = Math.round(W / 2.39); // 803 — cinemascope frame
const BAR = Math.round((H - PIC_H) / 2); // 138

const GOLD = '#d9b26a';
const TEAL = '#4fb3a9';

const s = (sec: number) => Math.round(sec * FPS);

// ---------- shots ----------
type Shot = {
  img: string;
  from: number; // seconds
  to: number;
  pos?: string; // object-position for the cover crop
  origin?: string; // transform origin for the push-in
  z0?: number;
  z1?: number;
  fade?: boolean; // dissolve in (default) or hard cut
  ty?: number; // vertical re-centre, % of frame height
};

const SHOTS: Shot[] = [
  // 0:00 – 0:08 · السؤال
  {img: 'f01', from: 0, to: 4.5, origin: '60% 50%', z0: 1.04, z1: 1.14},
  {img: 'f02', from: 4.5, to: 8, origin: '40% 40%', z0: 1.0, z1: 1.12},
  // 0:08 – 0:15 · الجواب مكتوب
  {img: 'f03', from: 8, to: 15, origin: '62% 68%', z0: 1.0, z1: 1.32},
  // 0:15 – 0:22 · لماذا أنت
  {img: 'f04', from: 15, to: 18.5, origin: '45% 45%', z0: 1.02, z1: 1.12},
  {img: 'f05', from: 18.5, to: 22, origin: '70% 52%', z0: 1.0, z1: 1.35},
  // 0:22 – 0:28 · الاعتماد — three rising cuts on the binders
  {img: 'f06', from: 22, to: 24, origin: '62% 18%', z0: 1.7, z1: 1.8, ty: 12, fade: false},
  {img: 'f06', from: 24, to: 26, origin: '62% 48%', z0: 1.7, z1: 1.8, fade: false},
  {img: 'f06', from: 26, to: 28, origin: '62% 85%', z0: 1.7, z1: 1.85, ty: -10, fade: false},
  // 0:28 – 0:38 · المهمة
  {img: 'f07', from: 28, to: 31, origin: '40% 50%', z0: 1.0, z1: 1.1},
  {img: 'f08', from: 31, to: 34.5, origin: '55% 50%', z0: 1.05, z1: 1.15},
  {img: 'f09', from: 34.5, to: 38, origin: '70% 55%', z0: 1.0, z1: 1.2},
  // 0:38 – 0:45 · لا تمديد بلا مراجعة
  {img: 'f10', from: 38, to: 45, origin: '45% 55%', z0: 1.0, z1: 1.22},
  // 0:45 – 0:54 · العودة والأثر
  {img: 'f11', from: 45, to: 49.5, origin: '50% 45%', z0: 1.0, z1: 1.12},
  {img: 'f12', from: 49.5, to: 52, origin: '55% 50%', z0: 1.0, z1: 1.08},
  {img: 'f09', from: 52, to: 54, origin: '76% 62%', z0: 1.55, z1: 1.7},
  // 0:54 – 1:00 · الدائرة تُغلق
  {img: 'f13', from: 54, to: 57.5, pos: '71% 50%', origin: '50% 50%', z0: 1.0, z1: 1.18},
  {img: 'f14', from: 57.5, to: 60, pos: '48% 50%', origin: '50% 50%', z0: 1.08, z1: 1.0},
];

const ShotView: React.FC<{shot: Shot}> = ({shot}) => {
  const frame = useCurrentFrame();
  const len = s(shot.to - shot.from);
  const p = interpolate(frame, [0, len], [0, 1], {extrapolateRight: 'clamp'});
  const z = (shot.z0 ?? 1) + ((shot.z1 ?? 1) - (shot.z0 ?? 1)) * Easing.inOut(Easing.sin)(p);
  const opacity = shot.fade === false ? 1 : interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity, overflow: 'hidden'}}>
      <Img
        src={staticFile(`frames/${shot.img}.jpg`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: shot.pos ?? '50% 50%',
          transform: `translateY(${shot.ty ?? 0}%) scale(${z})`,
          transformOrigin: shot.origin ?? '50% 50%',
          filter: 'saturate(0.92) contrast(1.04)',
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- subtitles (narration) ----------
type Line = {from: number; to: number; text: string; voice?: 'child'};

const LINES: Line[] = [
  {from: 5.0, to: 7.0, text: '«متى بترجع؟»', voice: 'child'},
  {from: 10.0, to: 12.4, text: 'لا يصدر قرار الانتداب حتى تُحدَّد المهمة،'},
  {from: 12.4, to: 15.0, text: 'والمدة اللازمة لأدائها، وتاريخا بدايتها ونهايتها.'},
  {from: 15.2, to: 18.2, text: 'ولا يُنتدب موظف لمهمة يستطيع أداءها زميل في البلدة نفسها.'},
  {from: 18.4, to: 21.9, text: 'فإن ذهبتَ، فلأن المكان احتاجك أنت.'},
  {from: 22.1, to: 24.8, text: 'وكلما طالت المدة ارتفعت جهة الاعتماد —'},
  {from: 24.8, to: 27.9, text: 'فما زاد على أسبوعين في المرة الواحدة لا يكون إلا بقرار من الوزير.'},
  {from: 28.4, to: 32.6, text: 'ثم تمضي المدة في المهمة وحدها،'},
  {from: 32.8, to: 37.8, text: 'وما تستحقه محسوب بجدول معتمد لا باجتهاد.'},
  {from: 38.3, to: 41.6, text: 'وإن احتاجت المهمة وقتًا أطول، فلا تمديد تلقائي:'},
  {from: 41.6, to: 44.8, text: 'يُبحث ما أُنجز وما بقي قبل أي تجديد.'},
  {from: 46.0, to: 48.8, text: 'وحين تعود، تكتب ما أنجزت:'},
  {from: 48.8, to: 51.2, text: 'مهمتك، ومدتها، وما تمّ فيها.'},
  {from: 51.2, to: 53.9, text: 'فيدخل ملفك أثرٌ مكتوب باسمك.'},
  {from: 56.6, to: 59.6, text: 'قبل أن تذهب… كان كل شيء مكتوبًا.'},
];

const Subtitle: React.FC<{line: Line}> = ({line}) => {
  const frame = useCurrentFrame();
  const len = s(line.to - line.from);
  const opacity = interpolate(frame, [0, 6, len - 6, len], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [0, 8], [8, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const child = line.voice === 'child';
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        top: BAR + PIC_H,
        height: BAR,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          direction: 'rtl',
          fontFamily,
          fontWeight: child ? 700 : 600,
          fontSize: child ? 50 : 40,
          lineHeight: 1.35,
          color: child ? GOLD : '#f4efe6',
          textAlign: 'center',
          letterSpacing: 0,
        }}
      >
        {line.text}
      </div>
    </div>
  );
};

// ---------- on-screen titles (top letterbox bar) ----------
const Title: React.FC<{parts: string[]; len: number; stagger?: number}> = ({parts, len, stagger = 14}) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [len - 12, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: BAR,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
        direction: 'rtl',
        fontFamily,
        opacity: out,
      }}
    >
      {parts.map((p, i) => {
        const a = interpolate(frame, [i * stagger, i * stagger + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <React.Fragment key={i}>
            {i > 0 && <span style={{width: 8, height: 8, borderRadius: 4, background: GOLD, opacity: a}} />}
            <span
              style={{
                fontSize: 56,
                fontWeight: 700,
                color: '#fff',
                opacity: a,
                transform: `translateY(${(1 - a) * 10}px)`,
                display: 'inline-block',
              }}
            >
              {p}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- grade + letterbox ----------
const Grade: React.FC = () => (
  <AbsoluteFill style={{top: BAR, height: PIC_H, pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 85% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,190,120,0.05), rgba(0,40,60,0.06))', mixBlendMode: 'soft-light'}} />
  </AbsoluteFill>
);

const Letterbox: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: BAR, background: '#060708'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: BAR, background: '#060708'}} />
  </>
);

const TitleChip: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [10, 30, s(3.6), s(4.3)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        height: BAR,
        left: 0,
        right: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        direction: 'rtl',
        fontFamily,
        opacity: o,
        gap: 18,
      }}
    >
      <span style={{fontSize: 40, fontWeight: 700, color: '#f4efe6'}}>قبل أن تذهب</span>
    </div>
  );
};

const FadeOut: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: '#000',
        opacity: interpolate(frame, [DURATION - 18, DURATION], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}
    />
  );
};

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#060708'}}>
      <Audio
        src={staticFile('pad.mp3')}
        volume={(f) => interpolate(f, [0, 30, DURATION - 45, DURATION], [0, 0.8, 0.8, 0], {extrapolateRight: 'clamp'})}
      />

      {/* picture */}
      <AbsoluteFill style={{top: BAR, height: PIC_H, overflow: 'hidden'}}>
        {SHOTS.map((shot, i) => (
          <Sequence key={i} from={s(shot.from)} durationInFrames={s(shot.to - shot.from) + (shot.fade === false ? 0 : 12)}>
            <ShotView shot={shot} />
          </Sequence>
        ))}
      </AbsoluteFill>
      <Grade />


      <Letterbox />
      <TitleChip />
      <Sequence from={s(8.4)} durationInFrames={s(6.4)}>
        <Title parts={['موعد عودتك… كُتب قبل ذهابك']} len={s(6.4)} />
      </Sequence>
      <Sequence from={s(54.6)} durationInFrames={s(5.4)}>
        <Title parts={['المهمة محددة', 'والمدة معلومة', 'والأثر مكتوب']} len={s(5.4)} stagger={16} />
      </Sequence>
      {LINES.map((l, i) => (
        <Sequence key={i} from={s(l.from)} durationInFrames={s(l.to - l.from)}>
          <Subtitle line={l} />
        </Sequence>
      ))}
      <FadeOut />
    </AbsoluteFill>
  );
};
