import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const App = () => {
  return (
    <div>
      <header style={{ background: '#333', color: 'white', padding: '1em' }}>
        <h1>🛍️ ShopEase</h1>
        <nav>
          <Link to="/" style={{ marginRight: '10px', color: 'white' }}>Home</Link>
          <Link to="/products" style={{ marginRight: '10px', color: 'white' }}>Products</Link>
          <Link to="/cart" style={{ color: 'white' }}>Cart</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
};

export default App;