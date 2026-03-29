import React from 'react';
import './App.css';

function App() {
  return (
    <div className="ecofeed-app dark-theme">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="container">
          <div className="location">📍 Mumbai, India</div>
          <div className="search-bar">Search for surplus food...</div>
          <div className="user-actions">
            <span>Rewards: 🏆 250</span>
            <button className="btn-signin">Sign In</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero">
        <div className="container">
          <h1>EcoFeed: Reducing Food Waste <span className="accent">Together</span>.</h1>
          <div className="categories-grid">
            <div className="cat-card">🍱 Meals</div>
            <div className="cat-card">🥐 Bakery</div>
            <div className="cat-card">🥬 Groceries</div>
            <div className="cat-card">🤝 Volunteer</div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container">
        <section id="listings">
          <h2>Surplus Food Near You</h2>
          <div className="listings-grid">
            <div className="food-card">
              <div className="card-img" style={{background: '#333'}}></div>
              <div className="card-info">
                <h3>Freshly Baked Breads</h3>
                <p>Bakery Delight • 0.8 km away</p>
                <div className="tag-row">
                  <span className="tag-free">FREE</span>
                  <span className="tag-urgency-high">Urgent: Expiring in 1h</span>
                </div>
              </div>
            </div>
            <div className="food-card">
              <div className="card-img" style={{background: '#333'}}></div>
              <div className="card-info">
                <h3>Veggies & Fruits Box</h3>
                <p>Super Mart • 1.5 km away</p>
                <div className="tag-row">
                  <span className="tag-points">⭐ 50 pts</span>
                  <span className="tag-urgency-low">Expiring in 5h</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div className="footer-col">
            <h4>Sponsors</h4>
            <ul><li>Partner With Us</li></ul>
          </div>
          <div className="footer-col">
            <h4>For Users</h4>
            <ul><li>App Download</li><li>Support</li></ul>
          </div>
          <div className="footer-col">
            <h4>For Partners</h4>
            <ul><li>Business Tools</li><li>APIs</li></ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul><li>Privacy Policy</li><li>Terms</li></ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
