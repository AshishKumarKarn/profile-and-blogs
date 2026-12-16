import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <h2>Get in touch</h2>
        <div className="actions">
          <a className="btn" href={`mailto:${LINKS.email}`}>Email me</a>
          <Link className="btn ghost" to="/contact">Contact details</Link>
        </div>
        <p>Ashish Karn, Pune and Bengaluru, India</p>
      </div>
    </footer>
  );
}
