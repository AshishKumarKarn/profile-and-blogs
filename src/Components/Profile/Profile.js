import React from 'react';
import Tilt from '../Tilt/Tilt';
import SkillKeyboard from '../SkillKeyboard/SkillKeyboard';
import { LINKS } from '../../data/content';
import portrait from '../../static/web/myself.jpg';
import './Profile.css';

const FACTS = [
  ['Current role', 'Staff Software Engineer, Edelman Financial Engines, Bengaluru'],
  ['Previously', 'BNY Mellon, JPMorgan Chase, Hitachi Vantara, Cognizant, TCS'],
  ['Education', 'B.Tech, Electronics and Communications, Netaji Subhash Engineering College, 2014'],
  ['Competitions', 'Code Gladiator 2019 semifinalist and All India Rank 627 on TechGig'],
  ['Problem solving', '1,000+ problems on LeetCode and 200+ on GeeksforGeeks'],
];

export default function Profile() {
  return (
    <div className="page">
      <section className="wrap two">
        <div>
          <h1>Profile</h1>
          <p>I’m a Staff Software Engineer at Edelman Financial Engines, where I design the authentication and authorization services. That includes the high-level and low-level design, API contracts and threat modelling, as well as building the services on AWS.</p>
          <p>Before this I led a development team at BNY Mellon, where I also coached engineers through code reviews and design walkthroughs. I worked on trade reporting at JPMorgan before that.</p>
          <div className="actions">
            <a className="btn" href={LINKS.linkedin}>LinkedIn</a>
            <a className="btn ghost" href={LINKS.leetcode}>LeetCode</a>
            <a className="btn ghost" href={LINKS.hackerearth}>HackerEarth</a>
            <a className="btn ghost" href={LINKS.techgig}>TechGig</a>
          </div>
        </div>
        <Tilt max={4}><img className="portrait" src={portrait} alt="Ashish facing the sea with arms spread wide" /></Tilt>
      </section>
      <section className="wrap section">
        <dl className="facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      <section className="wrap section">
        <div className="section-head"><h2>Skills</h2></div>
        <SkillKeyboard />
      </section>
    </div>
  );
}
