import React from 'react';

const Header = ({ searchQuery, setSearchQuery }) => (
  <div className="header-panel">
    <div className="header-title">
      <h1>Art Registry</h1>
    </div>
    <input
      type="text"
      className="search-input"
      placeholder="Пошук виставки..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  </div>
);

export default Header;