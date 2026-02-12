import React from 'react';
import ProductCard from '../components/ProductCard';
import featured1 from '../images/image1.webp'; 
import featured2 from '../images/image2.webp'; 
import featured3 from '../images/image3.webp'; 
import featured4 from '../images/download.webp'; 


function Women() {
  const womenProducts = [
    { 
      id: 5, 
      name: 'Women\'s Evening Dress', 
      description: 'An elegant evening dress made from premium fabric. Perfect for parties and special occasions.', 
      price: 59.99, 
      image:  featured1
    },
    { 
      id: 6, 
      name: 'Women\'s Silk Blouse', 
      description: 'A stylish silk blouse with a flattering fit. Great for professional or formal settings.', 
      price: 29.99, 
      image:  featured2 
    },
     { 
      id: 5, 
      name: 'Women\'s Evening Dress', 
      description: 'An elegant evening dress made from premium fabric. Perfect for parties and special occasions.', 
      price: 59.99, 
      image:  featured3
    },
    { 
      id: 6, 
      name: 'Women\'s Silk Blouse', 
      description: 'A stylish silk blouse with a flattering fit. Great for professional or formal settings.', 
      price: 29.99, 
      image:  featured4
    },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Women's Collection</h1>
      <p className="text-center">Browse our collection of women's clothing, including dresses and blouses.</p>
      <div className="row">
        {womenProducts.map(product => (
          <div key={product.id} className="col-md-4 mb-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Women;