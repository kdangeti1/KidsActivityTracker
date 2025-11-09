import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>👶 Kids Activity Tracker</h1>
        </Link>
        <nav>
          <Link to="/" className="nav-link">Activities</Link>
          <Link to="/add" className="nav-link btn-add">+ Add Activity</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

