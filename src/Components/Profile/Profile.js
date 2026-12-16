import React from 'react';
import Tilt from '../Tilt/Tilt';
import SkillKeyboard from '../SkillKeyboard/SkillKeyboard';
import { LINKS } from '../../data/content';
import portrait from '../../static/web/myself.jpg';
import './Profile.css';

const FACTS = [
  ['Now', 'Staff Software Engineer, Edelman Financial Engines, Bengaluru'],
  ['Before', 'BNY Mellon, JPMorgan Chase, Hitachi Vantara, Cognizant, TCS'],
  ['Studied', 'B.Tech, Electronics and Communications, Netaji Subhash Engineering College, 2014'],
  ['Competed', 'Code Gladiator 2019 semifinalist on TechGig'],
  ['Practised', '1,000+ problems on LeetCode and 200+ on GeeksforGeeks'],
];

export default function Profile() {
  return (
    <div className="page">
      <section className="wrap two">
        <div>
          <h1>Backend at heart, full stack by habit</h1>
          <p>I lead the design of authentication and identity platforms for a financial-services ecosystem. That covers high-level and low-level design, API contracts, threat modelling, and shipping cloud-native services on AWS.</p>
          <p>I review code, coach engineers and run design walkthroughs, because the standard a team keeps matters more than any one clever service.</p>
          <div className="actions">
            <a className="btn" href={LINKS.linkedin}>LinkedIn</a>
            <a className="btn ghost" href={LINKS.hackerearth}>HackerEarth</a>
            <a className="btn ghost" href={LINKS.techgig}>TechGig</a>
          </div>
        </div>
        <Tilt><img className="portrait" src={portrait} alt="Ashish facing the sea with arms spread wide" /></Tilt>
      </section>
      <section className="wrap section">
        <dl className="facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      <section className="wrap section">
        <div className="section-head"><h2>What I type with</h2></div>
        <SkillKeyboard />
      </section>
    </div>
  );
}
