import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer.jsx';

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<ItemListContainer greeting="¡Bienvenido a nuestra tienda online!" />} />
        <Route path="/productos" element={<ItemListContainer greeting="Aquí verás nuestros productos" />} />
        <Route path="/contacto" element={<ItemListContainer greeting="Contáctanos para más información" />} />
      </Routes>
    </div>
  );
}

export default App;
