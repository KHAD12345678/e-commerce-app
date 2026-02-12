import React from 'react';
import ProductCard from '../components/ProductCard';
import featured1 from '../images/image4.webp'; 
import featured2 from '../images/image5.webp'; 
import featured3 from '../images/image6.webp'; 
import featured4 from '../images/image7.webp'; 

function Men() {
  const menProducts = [
    { 
      id: 3, 
      name: 'Men\'s Cotton Shirt', 
      description: 'A breathable cotton shirt designed for men. Features a classic fit and is perfect for office or casual outings.', 
      price: 19.99, 
      image: featured1 
    },
    { 
      id: 4, 
      name: 'Men\'s Denim Jeans', 
      description: 'High-quality denim jeans with a slim fit. Durable and stylish, ideal for everyday wear.', 
      price: 49.99, 
      image: featured2
    },
     { 
      id: 3, 
      name: 'Men\'s Cotton Shirt', 
      description: 'A breathable cotton shirt designed for men. Features a classic fit and is perfect for office or casual outings.', 
      price: 19.99, 
      image: featured3
    },
    { 
      id: 4, 
      name: 'Men\'s Denim Jeans', 
      description: 'High-quality denim jeans with a slim fit. Durable and stylish, ideal for everyday wear.', 
      price: 49.99, 
      image: featured4
    },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Men's Collection</h1>
      <p className="text-center">Explore our range of men's fashion items, from shirts to jeans.</p>
      <div className="row">
        {menProducts.map(product => (
          <div key={product.id} className="col-md-4 mb-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Men;