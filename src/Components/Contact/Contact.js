import React from 'react';
import { LINKS } from '../../data/content';
import './Contact.css';

const PLACES = [
  ['LinkedIn', LINKS.linkedin], ['GitHub', LINKS.github], ['Twitter', LINKS.twitter],
  ['Instagram', LINKS.instagram], ['Facebook', LINKS.facebook],
];

export default function Contact() {
  return (
    <div className="page">
      <section className="wrap">
        <div>
          <h1>Contact</h1>
          <p>Email is the best way to reach me, whether it’s about a role or a technical question. I’m also on LinkedIn.</p>
          <p><a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
        </div>
      </section>
      <section className="wrap section">
        <ul className="places">
          {PLACES.map(([name, href]) => (
            <li key={name} className="key c-cream"><a href={href}><span>{name}</span></a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
