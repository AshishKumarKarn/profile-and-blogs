import React, { useEffect, useRef, useState } from 'react';
import fallback from '../../static/clips/dev.jpg';
import './Scene3D.css';

const LABELS = { ui: 'Interface', auth: 'Identity', services: 'Services', kafka: 'Kafka', data: 'Storage' };

export default function Scene3D() {
  const canvas = useRef(null);
  const labels = useRef({});
  const [state, setState] = useState('loading');

  useEffect(() => {
    let scene; let gone = false;
    const still = !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // three.js is its own chunk so the text paints without waiting for it
    import('./buildScene')
      .then(({ default: build }) => {
        if (gone) return;
        scene = build(canvas.current, labels.current, still);
        setState('ready');
      })
      .catch(() => { if (!gone) setState('failed'); });
    return () => { gone = true; if (scene) scene.dispose(); };
  }, []);

  if (state === 'failed') return <img className="scene-fallback" src={fallback} alt="Cartoon developer in a red cape, coding at night" />;
  return (
    <div className={`scene ${state}`} role="img"
      aria-label="3D model of a system: an interface, an identity check, services, Kafka and storage, with messages moving between them">
      <canvas ref={canvas} />
      {Object.keys(LABELS).map((k) => (
        <span key={k} className="scene-label" ref={(el) => { labels.current[k] = el; }}>{LABELS[k]}</span>
      ))}
    </div>
  );
}
