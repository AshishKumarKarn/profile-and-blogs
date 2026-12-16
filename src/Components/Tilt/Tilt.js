import React, { useRef } from 'react';
import './Tilt.css';

/** Leans its content toward the pointer in 3D. Touch and reduced motion get it flat. */
export default function Tilt({ children, className = '', max = 9 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    ref.current.style.setProperty('--ry', `${x * max * 2}deg`);
    ref.current.style.setProperty('--rx', `${-y * max * 2}deg`);
  };
  const rest = () => {
    ref.current.style.setProperty('--ry', '0deg');
    ref.current.style.setProperty('--rx', '0deg');
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={rest}>
      <div className="tilt-body" ref={ref}>{children}</div>
    </div>
  );
}
