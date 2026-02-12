import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>Contact Us</h5>
            <p>Reach out to us through the following channels:</p>
          </div>
          <div className="col-md-6">
            <ul className="list-unstyled">
              <li><a href="https://wa.me/1234567890" className="text-white" target="_blank" rel="noopener noreferrer">WhatsApp: +1 (234) 567-890</a></li>
              <li><a href="mailto:contact@ecommerce.com" className="text-white">Email: contact@ecommerce.com</a></li>
              <li><a href="https://facebook.com/ecommerce" className="text-white" target="_blank" rel="noopener noreferrer">Facebook: @ECommerceStore</a></li>
            </ul>
          </div>
        </div>
        <hr />
        <p className="text-center mb-0">&copy; 2023 E-Commerce Store. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;