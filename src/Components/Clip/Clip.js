import React, { useEffect, useRef, useState } from 'react';
import './Clip.css';

const prefersStill = () =>
  !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Silent looping cartoon. Downloads and plays only while it is on screen. */
export default function Clip({ src, poster, label }) {
  const ref = useRef(null);
  const userPaused = useRef(prefersStill());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!window.IntersectionObserver) return undefined;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!userPaused.current) start(video);
    }, { threshold: 0.35 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    userPaused.current = !video.paused;
    if (video.paused) start(video); else video.pause();
  };

  return (
    <div className="clip">
      <video ref={ref} src={src} poster={poster} aria-label={label} width="960" height="600"
        muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="clip-toggle" onClick={toggle}
        aria-label={(playing ? 'Pause: ' : 'Play: ') + label}>
        {playing
          ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h4v14H5zM11 3h4v14h-4z" /></svg>
          : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5v15l12-7.5z" /></svg>}
      </button>
    </div>
  );
}

function start(video) {
  video.muted = true; // React 16 doesn't reliably set this, and autoplay needs it
  const attempt = video.play();
  if (attempt) attempt.catch(() => {}); // autoplay refused: the poster and button remain
}
