import React from 'react';

function Navbar({ setView }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => setView('home')}>
        <span className="logo">V-Docs</span>
      </div>
      <ul className="navbar-links">
        <li>
          <a href="#" onClick={() => setView('home')}>Inicio</a>
        </li>
        <li>
          <a href="#" onClick={() => setView('iva')}>IVA</a>
        </li>
        <li>
          <a href="#" onClick={() => setView('islr')}>ISLR</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;