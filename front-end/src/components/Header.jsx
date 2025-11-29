import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UserAccountSidebar from './UserAccountSidebar';
import { useWishlist } from '../context/WishlistContext';

const Header = () => {
  const navigate = useNavigate();
  const [showAccountSidebar, setShowAccountSidebar] = useState(false);
  const { wishlist } = useWishlist();
  
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const scrollToSection = (sectionId) => {
    if (window.location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleAccountClick = (e) => {
    e.preventDefault();
    setShowAccountSidebar(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = '/auth'; 
  };

  return (
    <>
      <header>
        <div className="logo">
          <Link to="/">
            <img src="/starbacks.jpg" alt="StarBacks Logo" className="logo-img" />
            StarBacks <span>Coffee</span>
          </Link>
        </div>

        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li>
              <button 
                onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '10px 10px'
                }}
              >
                Menu
              </button>
            </li>
            <li><Link to="/about">About Us</Link></li>
            <li>
              <button 
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '10px 10px'
                }}
              >
                Contact
              </button>
            </li>
            
            {isLoggedIn ? (
              <>
                <li>
                  <button 
                    onClick={handleAccountClick}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 10px',
                      position: 'relative'
                    }}
                  >
                    <i className="fas fa-user-circle"></i>
                    My Account
                    {wishlist.length > 0 && (
                      <span className="wishlist-count" style={{
                        background: '#ff4444',
                        color: 'white',
                        borderRadius: '50%',
                        width: '18px',
                        height: '18px',
                        fontSize: '0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'absolute',
                        top: '5px',
                        right: '5px'
                      }}>
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/auth" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <i className="fas fa-sign-in-alt"></i>
                  Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <UserAccountSidebar 
        isOpen={showAccountSidebar}
        onClose={() => setShowAccountSidebar(false)}
        onLogout={handleLogout}
      />
    </>
  );
};

export default Header;