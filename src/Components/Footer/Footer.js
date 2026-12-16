import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <h2>Have a system that needs to hold up?</h2>
        <div className="actions">
          <a className="btn" href={`mailto:${LINKS.email}`}>Email me</a>
          <Link className="btn ghost" to="/contact">Other ways to reach me</Link>
        </div>
        <p>Ashish Karn, Pune and Bengaluru, India</p>
      </div>
    </footer>
  );
}
