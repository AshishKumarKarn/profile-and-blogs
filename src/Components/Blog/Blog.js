import React from 'react';
import Tilt from '../Tilt/Tilt';
import { LINKS } from '../../data/content';
import sketch from '../../static/web/sketch.jpg';
import './Blog.css';

export default function Blog() {
  return (
    <div className="page">
      <section className="wrap two">
        <div>
          <h1>Blog posts are coming soon</h1>
          <p>Nothing published yet. Until then, here’s a drawing of mine: the original caped hero behind the cartoons on this site.</p>
          <div className="actions"><a className="btn" href={LINKS.github}>See my code on GitHub</a></div>
        </div>
        <Tilt><img className="sketch" src={sketch} alt="Hand-drawn superhero in a cape with one fist raised, captioned: I want something just like this" /></Tilt>
      </section>
    </div>
  );
}
