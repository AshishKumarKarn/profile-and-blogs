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
          <h1>Blog</h1>
          <p>I haven’t published anything here yet. In the meantime, this is the sketch that the cartoon character on the home page is based on.</p>
          <div className="actions"><a className="btn" href={LINKS.github}>My GitHub</a></div>
        </div>
        <Tilt max={4}><img className="sketch" src={sketch} alt="Hand-drawn superhero in a cape with one fist raised, captioned: I want something just like this" /></Tilt>
      </section>
    </div>
  );
}
