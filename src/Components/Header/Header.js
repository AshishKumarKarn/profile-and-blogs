import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const PAGES = [['/', 'Home'], ['/profile', 'Profile'], ['/blog', 'Blog'], ['/contact', 'Contact']];

export default function Header() {
  return (
    <header className="nav">
      <Link className="nav-name" to="/">Ashish Karn</Link>
      <nav>
        {PAGES.map(([to, label]) => (
          <NavLink key={to} exact to={to} className="nav-link" activeClassName="on">{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}
