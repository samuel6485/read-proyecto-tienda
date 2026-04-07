import React from 'react';
import CartIcon from '../cart/componentes/Cartlcon';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="header-title">✨ David Skincare</h1>
        <CartIcon />
      </div>
    </header>
  );
};

export default Header;