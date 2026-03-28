import React from 'react';

const ItemListContainer = ({ greeting }) => {
  return (
    <div style={{padding: '2rem'}}>
      <h3>{greeting}</h3>
      {/* Aquí en el futuro irá el catálogo de productos */}
    </div>
  );
};

export default ItemListContainer;
