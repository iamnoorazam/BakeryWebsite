// App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const products = [
    {
      id: 1,
      name: "Chocolate Cake",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Rich and moist chocolate cake with creamy frosting"
    },
    {
      id: 2,
      name: "Pineapple Cake",
      price: 22.99,
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Fresh pineapple cake with tropical flavors"
    },
    {
      id: 3,
      name: "Strawberry Cake",
      price: 26.99,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Delicious strawberry cake with fresh berries"
    },
    {
      id: 4,
      name: "Red Velvet Cake",
      price: 28.99,
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Classic red velvet with cream cheese frosting"
    },
    {
      id: 5,
      name: "Carrot Cake",
      price: 23.99,
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Moist carrot cake with walnuts and cream cheese"
    },
    {
      id: 6,
      name: "Cheesecake",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Creamy New York style cheesecake with berry topping"
    },
    {
      id: 7,
      name: "Black Forest Cake",
      price: 27.99,
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Classic German chocolate and cherry cake"
    },
    {
      id: 8,
      name: "Lemon Cake",
      price: 21.99,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Zesty lemon cake with tangy lemon frosting"
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>Sweet Delights Bakery</h1>
          </div>
          <nav className="nav">
            <ul>
              <li><a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setActiveSection('home')}>Home</a></li>
              <li><a href="#products" className={activeSection === 'products' ? 'active' : ''} onClick={() => setActiveSection('products')}>Cakes</a></li>
              <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => setActiveSection('about')}>About</a></li>
              <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => setActiveSection('contact')}>Contact</a></li>
            </ul>
          </nav>
          <div className="cart-icon" onClick={() => setIsCartOpen(!isCartOpen)}>
            <span>🛒</span>
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Freshly Baked Cakes</h2>
          <p>Handcrafted cakes made with love and the finest ingredients for every celebration</p>
          <button className="cta-button" onClick={() => setActiveSection('products')}>View Cakes</button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="container">
          <h2 className="section-title">Our Delicious Cakes</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-footer">
                    <span className="price">${product.price}</span>
                    <button className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our Cake Story</h2>
              <p>Sweet Delights Bakery was founded in 2010 with a simple mission: to create the most delicious, high-quality cakes using traditional techniques and the finest ingredients.</p>
              <p>Our master bakers specialize in creating beautiful, flavorful cakes for every occasion. From birthdays to weddings, we pour our hearts into every creation.</p>
              <p>Visit us today and taste the difference that passion and craftsmanship make in every slice!</p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" alt="Bakery interior" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Visit Our Bakery</h3>
              <p>123 Sweet Street, Dessert City</p>
              <p>Phone: (123) 456-7890</p>
              <p>Email: info@sweetdelights.com</p>
              <h4>Hours</h4>
              <p>Monday - Friday: 7am - 7pm</p>
              <p>Saturday - Sunday: 8am - 5pm</p>
            </div>
            <div className="contact-form">
              <h3>Custom Cake Orders</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <input type="text" placeholder="Cake Type" required />
                <textarea placeholder="Special Requirements" rows="5" required></textarea>
                <button type="submit">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Sweet Delights Bakery</h3>
              <p>Freshly baked cakes made with love and the finest ingredients for your special moments.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Cakes</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Sweet Delights Bakery. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Shopping Cart */}
      {isCartOpen && (
        <div className="cart-modal">
          <div className="cart-content">
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="close-cart" onClick={() => setIsCartOpen(false)}>×</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>${item.price}</p>
                      </div>
                      <button className="remove-item" onClick={() => removeFromCart(index)}>Remove</button>
                    </div>
                  ))}
                  <div className="cart-total">
                    <h3>Total: ${getTotalPrice()}</h3>
                  </div>
                  <button className="checkout-btn">Proceed to Checkout</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;