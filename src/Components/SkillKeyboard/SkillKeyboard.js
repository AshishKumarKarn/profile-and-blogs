import React from 'react';
import { SKILLS } from '../../data/content';
import './SkillKeyboard.css';

export default function SkillKeyboard() {
  return (
    <div className="kb-stage">
      <div className="kb">
        {SKILLS.map((row) => (
          <div className="kb-row" key={row.group}>
            <h3 className="kb-group">{row.group}</h3>
            <ul>{row.keys.map((k) => <li key={k} className={`key c-${row.color}`}><span>{k}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
