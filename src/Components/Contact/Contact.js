import React from 'react';
import Clip from '../Clip/Clip';
import { LINKS } from '../../data/content';
import clip from '../../static/clips/dev.mp4';
import poster from '../../static/clips/dev.jpg';
import './Contact.css';

const PLACES = [
  ['LinkedIn', LINKS.linkedin, 'sky'], ['GitHub', LINKS.github, 'cream'], ['Twitter', LINKS.twitter, 'mint'],
  ['Instagram', LINKS.instagram, 'coral'], ['Facebook', LINKS.facebook, 'gold'],
];

export default function Contact() {
  return (
    <div className="page">
      <section className="wrap two">
        <div>
          <h1>Say hello</h1>
          <p>Email is the surest way to reach me. I’m happy to talk about distributed systems, identity, or a role you think fits.</p>
          <p><a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
        </div>
        <Clip src={clip} poster={poster} label="Cartoon: a developer in a red cape codes at night until the tests pass" />
      </section>
      <section className="wrap section">
        <ul className="places">
          {PLACES.map(([name, href, color]) => (
            <li key={name} className={`key c-${color}`}><a href={href}><span>{name}</span></a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
