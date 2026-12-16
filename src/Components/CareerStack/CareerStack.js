import React, { useState } from 'react';
import { CAREER } from '../../data/content';
import './CareerStack.css';

/** Six jobs as a stack of slabs, oldest at the bottom. Picking one slides it out. */
export default function CareerStack({ stories }) {
  const [active, setActive] = useState(CAREER.length - 1);
  const job = CAREER[active];
  return (
    <div className="career">
      <div className="stack-stage">
        <div className="stack">
          {CAREER.map((c, i) => (
            <button type="button" key={c.short} style={{ '--i': i }}
              className={`slab c-${c.color} ${i === active ? 'on' : ''}`}
              aria-pressed={i === active} aria-label={`${c.company}, ${c.years}`} onClick={() => setActive(i)}>
              <span className="slab-front">{c.short}</span>
              <span className="slab-side"><span>{c.years}</span></span>
            </button>
          ))}
        </div>
      </div>
      <div className="career-detail" aria-live="polite">
        <p className="career-years">{job.years}</p>
        <h3>{job.company}</h3>
        <p className="career-role">{job.role}</p>
        <p>{(stories && stories[job.jsonKey]) || job.story}</p>
        <div className="career-nav">
          <button type="button" className="btn small" disabled={active === 0} onClick={() => setActive(active - 1)}>Earlier</button>
          <button type="button" className="btn small" disabled={active === CAREER.length - 1} onClick={() => setActive(active + 1)}>Later</button>
        </div>
      </div>
    </div>
  );
}
