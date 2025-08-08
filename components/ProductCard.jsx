import React from 'react';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    alert(`Added "${product.title}" to cart!`);
  };

  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '1em',
      borderRadius: '8px',
      width: '200px',
      textAlign: 'center'
    }}>
      <img src={product.img} alt={product.title} width="150" />
      <h3>{product.title}</h3>
      <p>{product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;