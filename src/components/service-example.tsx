import Image from 'next/image';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import styles from './service-picker.module.css';

type Example = {
  file: string;
  position?: string;
  quadrant?: 'left top' | 'right top' | 'left bottom' | 'right bottom';
  compare?: string;
};

const examples: Record<string, Example> = {
  transformation: {file: 'parkhill-lounge.webp', compare: 'parkhill-lounge-empty.webp'},
  premium: {file: 'service-concepts.png', quadrant: 'right top'},
  agent: {file: 'booking-examples.webp', quadrant: 'left bottom', position: '62%'},
  reel: {file: 'parkhill-dining.webp'},
  event: {file: 'booking-examples.webp', quadrant: 'left top'},
  clip: {file: 'parkhill-stairs.webp'},
  mls: {file: 'parkhill-foyer.webp'},
  exterior: {file: 'parkhill-18.jpg', position: '36%'},
  community: {file: 'booking-examples.webp', quadrant: 'right top'},
  drone: {file: 'service-concepts.png', quadrant: 'left bottom'},
  twilight: {file: 'booking-examples.webp', quadrant: 'right bottom'},
  virtual: {file: 'service-concepts.png', quadrant: 'left top'},
  headshots: {file: 'booking-examples.webp', quadrant: 'left bottom', position: '62%'},
  floor: {file: 'sample-floor-plan.svg'},
  tour: {file: 'kitchen-island.webp'},
  declutter: {file: 'parkhill-lounge-empty.webp'},
  staging: {file: 'parkhill-lounge.webp', compare: 'parkhill-lounge-empty.webp'},
};

function TransformationFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'ready' | 'playing' | 'paused' | 'ended' | 'failed'>('ready');

  useEffect(() => {
    const video = player.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Wait for the row to scroll into view so the empty room is visible first.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (video.paused && !video.currentTime) video.play().catch(() => {});
    }, {threshold: 0.5});
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = player.current;
    if (!video) return;
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => {});
    } else video.pause();
  }

  const action = state === 'playing' ? 'Pause' : state === 'ended' ? 'Replay' : 'Play';
  const Icon = state === 'playing' ? Pause : state === 'ended' ? RotateCcw : Play;
  return <>
    <video className={styles.film} ref={player} muted playsInline preload="none"
      poster="/images/parkhill-lounge-empty.webp" data-state={state}
      src="/videos/parkhill-transformation.mp4?v=glide" width={1200} height={800}
      aria-label="AI example of furniture sliding into an empty living room"
      onPlaying={() => setState('playing')} onPause={() => setState('paused')}
      onEnded={() => setState('ended')} onError={() => setState('failed')}/>
    {state !== 'failed' && <button className={styles.playback} type="button"
      aria-label={action + ' transformation video'} onClick={toggle}>
      <Icon size={17} aria-hidden="true"/>
    </button>}
  </>;
}

export default function ServiceExample({id}: {id: string}) {
  const example = examples[id];
  if (!example) return null;
  const {file, quadrant, compare} = example;
  const film = id === 'transformation';
  // Each concept sheet holds four equally sized photos. Center the crop within its quarter.
  const position = example.position ?? (quadrant ? (quadrant.endsWith('top') ? '25%' : '75%') : '50%');
  return (
    <div className={styles.example} data-film={film}>
      <Image src={'/images/' + file} alt="" fill sizes={quadrant ? '1536px' : '(max-width: 660px) 92vw, 580px'}
        loading="eager" style={{
          objectFit: id === 'floor' ? 'contain' : 'cover',
          objectPosition: '50% ' + position,
          transform: quadrant ? 'scale(2.02)' : undefined,
          transformOrigin: quadrant,
        }}/>
      {compare && <div className={styles.before}>
        <Image src={'/images/' + compare} alt="" fill sizes="(max-width: 660px) 92vw, 580px" loading="eager"/>
      </div>}
      {film && <TransformationFilm/>}
      <span aria-hidden="true">{film ? 'AI example' : id === 'tour' ? 'Tour still' : 'Example'}</span>
    </div>
  );
}
