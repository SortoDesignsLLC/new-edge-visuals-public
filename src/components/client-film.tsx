'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import './client-film.css';

const startTime = 15.5;
const film = '/videos/parkhill-tour.mp4';
const poster = '/images/parkhill-18.jpg';

export default function ClientFilm() {
  const modal = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const previewActive = visible && !paused && !open;

  useEffect(() => {
    const video = preview.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = preview.current;
    if (!video || !previewActive) return;
    video.muted = true;
    if (video.currentTime < startTime || video.ended) video.currentTime = startTime;
    video.play().catch(error => {
      if (error.name !== 'AbortError') setPaused(true);
    });
    return () => video.pause();
  }, [previewActive]);

  function playFilm() {
    const video = player.current;
    if (!video) return;
    preview.current?.pause();
    modal.current?.showModal();
    setOpen(true);
    video.currentTime = startTime;
    video.muted = false;
    // Keep playback in the click handler so browsers allow audio.
    video.play().catch(() => {});
  }

  return (
    <div className="client-film">
      <div className="film-stage">
        <span className="film-still">
          <Image src="/images/parkhill-twilight.webp" alt="Front of 9331 E Parkhill Drive with warmly lit windows at twilight" fill sizes="(max-width: 680px) 1px, 37vw"/>
        </span>
        <div className="film-frame">
          <video ref={preview} muted playsInline preload="none" poster={poster} src={film}
            width={720} height={1280} aria-hidden="true"
            onEnded={event => {
              if (!previewActive) return;
              event.currentTarget.currentTime = startTime;
              event.currentTarget.play().catch(() => setPaused(true));
            }}/>
          <button type="button" className="film-toggle" aria-label={paused ? 'Resume preview' : 'Pause preview'}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={16} fill="currentColor"/> : <Pause size={16} fill="currentColor"/>}
          </button>
        </div>
        <span className="film-still">
          <Image src="/images/kitchen-island.webp" alt="Kitchen island with walnut cabinetry and a white waterfall countertop" fill sizes="(max-width: 680px) 1px, 37vw"/>
        </span>
        <button className="film-cover" onClick={playFilm} type="button" aria-haspopup="dialog"
          aria-label="Play 9331 E Parkhill Drive property tour with sound">
          <span className="film-info"><small>CLIENT FILM</small>9331 E Parkhill Drive</span>
          <span className="film-play"><Play size={15} fill="currentColor" aria-hidden="true"/>Play with sound</span>
        </button>
      </div>
      <dialog className="film-modal" ref={modal} aria-label="9331 E Parkhill Drive property tour"
        onClose={() => { player.current?.pause(); setOpen(false); }}
        onClick={event => { if (event.target === event.currentTarget) modal.current?.close(); }}>
        <button type="button" aria-label="Close film" onClick={() => modal.current?.close()}><X/></button>
        <video ref={player} controls playsInline preload="none" poster={poster} width={720} height={1280}
          aria-label="9331 E Parkhill Drive property tour" src={film}/>
      </dialog>
    </div>
  );
}
