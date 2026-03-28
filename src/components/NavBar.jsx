import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget.jsx';

const NavBar = () => {
  return (
    <nav style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#eee'}}>
      <div>
        <h2>Mi Tienda</h2>
      </div>
      <div>
        <Link to="/">Inicio</Link> | <Link to="/productos">Productos</Link> | <Link to="/contacto">Contacto</Link>
      </div>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
