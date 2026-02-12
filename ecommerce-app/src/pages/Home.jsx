import React from 'react';
import ProductCard from '../components/ProductCard';
import featured1 from '../images/image1.webp'; 
import featured2 from '../images/image5.webp'; 
import featured3 from '../images/image2.webp'; 
import featured4 from '../images/image6.webp'; 
import featured5 from '../images/image3.webp'; 
import featured6 from '../images/image7.webp'; 
import featured7 from '../images/download.webp'; 
import featured8 from '../images/image4.webp'; 

function Home() {
  const featuredProducts = [
    { 
      id: 1, 
      name: 'Stylish T-Shirt', 
      description: 'A comfortable and trendy t-shirt made from high-quality cotton. Perfect for casual wear and available in multiple colors.', 
      price: 29.99, 
      image: [featured1]  // Kept as array
    },
    { 
      id: 2, 
      name: 'Classic Sneakers', 
      description: 'Durable sneakers with excellent cushioning for all-day comfort. Ideal for sports, walking, or everyday use.', 
      price: 39.99, 
      image: [featured2]  // Kept as array
    },
    { 
      id: 3,  // Changed from 2 to 3
      name: 'Men\'s Cotton Shirt',  // Updated name for variety (optional, but makes data more realistic)
      description: 'A breathable cotton shirt designed for men. Features a classic fit and is perfect for office or casual outings.', 
      price: 19.99, 
      image: [featured3]  // Kept as array
    },
    { 
      id: 4,  // Changed from 2 to 4
      name: 'Men\'s Denim Jeans',  // Updated name
      description: 'High-quality denim jeans with a slim fit. Durable and stylish, ideal for everyday wear.', 
      price: 49.99, 
      image: [featured4]  // Kept as array
    },
    { 
      id: 5,  // Changed from 2 to 5
      name: 'Women\'s Evening Dress',  // Updated name
      description: 'An elegant evening dress made from premium fabric. Perfect for parties and special occasions.', 
      price: 59.99, 
      image: [featured5]  // Kept as array
    },
    { 
      id: 6,  // Changed from 2 to 6
      name: 'Women\'s Silk Blouse',  // Updated name
      description: 'A stylish silk blouse with a flattering fit. Great for professional or formal settings.', 
      price: 29.99, 
      image: [featured6]  // Kept as array
    },
    { 
      id: 7,  // Changed from 2 to 7
      name: 'Casual Jacket',  // Updated name for variety
      description: 'A versatile jacket for layering. Lightweight and water-resistant for everyday adventures.', 
      price: 39.99, 
      image: [featured7]  // Kept as array
    },
    { 
      id: 8,  // Changed from 2 to 8
      name: 'Summer Hat',  // Updated name
      description: 'A stylish hat to protect from the sun. Made from breathable materials for comfort.', 
      price: 19.99, 
      image: [featured8]  // Changed to array for consistency
    },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Welcome to Our E-Commerce Store</h1>
      <p className="text-center">Discover the latest trends in fashion and more. Shop our featured products below!</p>
      <div className="row">
        {featuredProducts.map(product => (
          <div key={product.id} className="col-md-4 mb-4">  {/* Keys are now unique since IDs are distinct */}
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;