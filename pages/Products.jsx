import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products] = useState([
    { id: 1, title: 'Running Shoes', price: '₹1299', img: 'https://via.placeholder.com/150' },
    { id: 2, title: 'Smart Watch', price: '₹1999', img: 'https://via.placeholder.com/150' },
    { id: 3, title: 'Headphones', price: '₹899', img: 'https://via.placeholder.com/150' },
  ]);

  return (
    <div style={{ padding: '2em' }}>
      <h2>Products</h2>
      <div style={{ display: 'flex', gap: '1em', flexWrap: 'wrap' }}>
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
};

export default Products;