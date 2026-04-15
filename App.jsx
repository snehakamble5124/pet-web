import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Services from './pages/Services';
import Profile from './pages/Profile';
import Events from './pages/Events';

function App() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <>
      <header style={{ background: 'var(--primary)', borderBottom: `4px solid var(--secondary)` }}>
        <div className="logo"><i className="fas fa-paw" style={{ color: 'var(--secondary)' }}></i> Pawbbles</div>
        <p style={{ fontSize: '0.9rem', color: 'var(--light)' }}>Premium Pet Care & Lifestyle</p>
      </header>
      
      <nav style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="nav-container">
          <ul>
            <li>
              <Link to="/" className={isActive('/')}><i className="fas fa-home"></i> Home</Link>
            </li>
            <li>
              <Link to="/products" className={isActive('/products')}><i className="fas fa-shopping-bag"></i> Products</Link>
              <ul className="dropdown-menu">
                <li><Link to="/products">Food & Treats</Link></li>
                <li><Link to="/products">Toys</Link></li>
                <li><Link to="/products">Grooming</Link></li>
              </ul>
            </li>
            <li>
              <Link to="/services" className={isActive('/services')}><i className="fas fa-concierge-bell"></i> Services</Link>
            </li>
            <li>
              <Link to="/events" className={isActive('/events')}><i className="fas fa-calendar-alt"></i> Events</Link>
            </li>
            <li>
              <Link to="/profile" className={isActive('/profile')}><i className="fas fa-user-circle"></i> Profile</Link>
            </li>
          </ul>
        </div>
      </nav>

      <main style={{ minHeight: '60vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </main>

      <footer style={{ background: 'var(--primary)', color: 'var(--light)', borderTop: `4px solid var(--secondary)` }}>
        <div className="footer-container">
          <div className="footer-column">
            <h3>About Pawbbles</h3>
            <p>We are dedicated to providing the best care for your pets through quality products, professional services, and community events.</p>
            <div className="social-links" style={{ display:'flex', gap:'1rem', marginTop:'1rem' }}>
              <a href="#" style={{ color:'white', background:'rgba(255,255,255,0.1)', padding:'10px', borderRadius:'50%' }}><i className="fab fa-facebook-f"></i></a>
              <a href="#" style={{ color:'white', background:'rgba(255,255,255,0.1)', padding:'10px', borderRadius:'50%' }}><i className="fab fa-instagram"></i></a>
              <a href="#" style={{ color:'white', background:'rgba(255,255,255,0.1)', padding:'10px', borderRadius:'50%' }}><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul>
              <li><i className="fas fa-map-marker-alt"></i> 400 Corporate Way, Slate City</li>
              <li><i className="fas fa-phone"></i> 1-800-PAW-CARE</li>
              <li><i className="fas fa-envelope"></i> admin@pawbbles.hq</li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '3rem', color: '#64748b' }}>
          <p>&copy; 2026 Pawbbles. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
