import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">
          <span className="logo-mark">◆</span>
        </div>
        <div>
          <div className="logo-text">
            Менеджер<span className="logo-accent"> задач</span>
          </div>
          <div className="logo-sub">React App</div>
        </div>
      </div>
    </header>
  );
}

export default Header;
