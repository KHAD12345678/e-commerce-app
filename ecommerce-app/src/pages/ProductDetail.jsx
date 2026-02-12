import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import featured1 from '../images/image1.webp'; 
import featured2 from '../images/image5.webp'; 
import featured3 from '../images/image2.webp'; 
import featured4 from '../images/image6.webp'; 
import featured5 from '../images/image3.webp'; 
import featured6 from '../images/image7.webp'; 
import featured7 from '../images/download.webp'; 
import featured8 from '../images/image4.webp'; 

// Sample product data with multiple uniform images and detailed English descriptions
const allProducts = [
  { 
    id: 1, 
    name: 'Stylish T-Shirt', 
    description: 'A comfortable and trendy t-shirt made from high-quality cotton. Perfect for casual wear and available in multiple colors. Machine washable and durable for everyday use.', 
    price: 29.99, 
    images: [featured1]  // Now an array
  },
  { 
    id: 2, 
    name: 'Classic Sneakers', 
    description: 'Durable sneakers with excellent cushioning for all-day comfort. Ideal for sports, walking, or everyday use. Features anti-slip soles and breathable material.', 
    price: 39.99, 
    images: [featured2]  // Now an array
  },
  { 
    id: 3, 
    name: 'Men\'s Cotton Shirt', 
    description: 'A breathable cotton shirt designed for men. Features a classic fit and is perfect for office or casual outings. Easy to care for and wrinkle-resistant.', 
    price: 19.99, 
    images: [featured3]  // Now an array
  },
  { 
    id: 4, 
    name: 'Men\'s Denim Jeans', 
    description: 'High-quality denim jeans with a slim fit. Durable and stylish, ideal for everyday wear. Made from 100% cotton with reinforced stitching.', 
    price: 49.99, 
    images: [featured4]  // Now an array
  },
  { 
    id: 5, 
    name: 'Women\'s Evening Dress', 
    description: 'An elegant evening dress made from premium fabric. Perfect for parties and special occasions. Features a flattering silhouette and high-quality zip closure.', 
    price: 59.99, 
    images: [featured5]  // Now an array
  },
  { 
    id: 6, 
    name: 'Women\'s Silk Blouse', 
    description: 'A stylish silk blouse with a flattering fit. Great for professional or formal settings. Lightweight and breathable with elegant detailing.', 
    price: 29.99, 
    images: [featured6]  // Now an array
  },
  { 
    id: 7,  // Fixed duplicate ID (was 5)
    name: 'Women\'s Evening Dress', 
    description: 'An elegant evening dress made from premium fabric. Perfect for parties and special occasions. Features a flattering silhouette and high-quality zip closure.', 
    price: 59.99, 
    images: [featured7]  // Now an array
  },
  { 
    id: 8,  // Fixed duplicate ID (was 6)
    name: 'Women\'s Silk Blouse', 
    description: 'A stylish silk blouse with a flattering fit. Great for professional or formal settings. Lightweight and breathable with elegant detailing.', 
    price: 29.99, 
    images: [featured8]  // Now an array
  },
];

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = allProducts.find(p => p.id === parseInt(id));

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  if (!product) return <div className="container mt-4">Product not found</div>;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart(product, selectedSize, selectedColor);
    navigate('/cart');
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6">
          {product.images && Array.isArray(product.images) && product.images.length > 0 ? (
            <div id={`carousel-${product.id}`} className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner">
                {product.images.map((image, index) => (
                  <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                    <img src={image} className="d-block w-100" alt={`${product.name} ${index + 1}`} />
                  </div>
                ))}
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target={`#carousel-${product.id}`} data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target={`#carousel-${product.id}`} data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          ) : (
            <img src={featured1} alt={product.name} className="img-fluid" />  // Fixed: Use the imported variable
          )}
        </div>
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p><strong>Price: ${product.price}</strong></p>
          <div className="mb-3">
            <label>Size:</label>
            <select className="form-select" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
              <option value="">Select Size</option>
              <option value="S">Small</option>
              <option value="M">Medium</option>
              <option value="L">Large</option>
              <option value="XL">Extra Large</option>
            </select>
          </div>
          <div className="mb-3">
            <label>Color:</label>
            <select className="form-select" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
              <option value="">Select Color</option>
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;