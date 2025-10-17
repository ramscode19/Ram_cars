import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ currentPage, onPageChange, isLoggedIn, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo" onClick={() => onPageChange('home')}>
          <i className="fas fa-car"></i>
          <span>Ram</span>Motors
        </div>
        
        <div className="nav-links">
          <a 
            className={currentPage === 'home' ? 'active' : ''} 
            onClick={() => onPageChange('home')}
          >
            Home
          </a>
          <a 
            className={currentPage === 'models' ? 'active' : ''} 
            onClick={() => onPageChange('models')}
          >
            Models
          </a>
          <a 
            className={currentPage === 'contact' ? 'active' : ''} 
            onClick={() => onPageChange('contact')}
          >
            Contact
          </a>
        </div>

        <div className="nav-actions">
          {isLoggedIn ? (
            <button className="logout-btn" onClick={onLogout}>
              <i className="fas fa-sign-out-alt"></i>
              Logout
            </button>
          ) : (
            <button className="login-btn" onClick={() => onPageChange('login')}>
              <i className="fas fa-user"></i>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;