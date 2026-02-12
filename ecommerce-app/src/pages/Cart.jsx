import React from 'react';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mt-4">
      <h1>Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="card mb-3">
              <div className="card-body">
                <h5>{item.name}</h5>
                <p>Size: {item.size}, Color: {item.color}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ${item.price * item.quantity}</p>
                <button className="btn btn-danger" onClick={() => removeFromCart(item.id, item.size, item.color)}>Remove</button>
              </div>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <button className="btn btn-warning" onClick={clearCart}>Clear Cart</button>
          <button className="btn btn-success ms-2">Checkout</button>
        </>
      )}
    </div>
  );
}

export default Cart;