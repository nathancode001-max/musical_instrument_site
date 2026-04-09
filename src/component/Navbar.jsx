import React, { useState, useEffect } from 'react';
import logo from "../assets/SoundStock_logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import LoginModal from './LoginModal/LoginModal';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout, isAuthModalOpen, authModalMessage, openAuthModal, closeAuthModal } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // Removed in favor of global state

  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // scrolling down
        setShowNav(false);
      } else {
        // scrolling up
        setShowNav(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigate = useNavigate();

  const handleCategorySelect = (category) => {
    navigate(`/shop?category=${category}`);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false); // Close sidebar if open
  };

  return (
    <>
      <nav className={`navbar ${showNav ? "show" : "hide"}`}>
        <div className="nav-logo">
          <Link to="/"><img src={logo} alt="SoundStock Logo" /></Link>
        </div>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/about" className="nav-link">About</Link>
          <div className="nav-link nav-dropdown" style={{ cursor: 'pointer' }}>
            Categories
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="dropdown-arrow"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          {/* ---------------------------------------------------------------- */}
            <div className="mega-menu">
              <div className="mega-menu-content">
                <div className="mega-menu-section">
                  <h3>Shop instruments</h3>
                  <div className="mega-menu-items">
                    <a onClick={() => handleCategorySelect("Guitars")} className="mega-menu-item">
                      <div className="item-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
                      </div>
                      <div className="item-text">
                        <h4>Guitars</h4>
                        <p>Electric, acoustic, and classical options</p>
                      </div>
                    </a>
                    <a onClick={() => handleCategorySelect("keyboards")} className="mega-menu-item">
                      <div className="item-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="5" x2="6" y2="19"/><line x1="10" y1="5" x2="10" y2="19"/><line x1="14" y1="5" x2="14" y2="19"/><line x1="18" y1="5" x2="18" y2="19"/></svg>
                      </div>
                      <div className="item-text">
                        <h4>Keyboards</h4>
                        <p>Pianos, synthesizers, and digital keys</p>
                      </div>
                    </a>
                    <a  onClick={() => handleCategorySelect("Drum Kit")}   className="mega-menu-item">
                      <div className="item-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7 7l10 10"/><path d="M17 7L7 10"/></svg>
                      </div>
                      <div className="item-text">
                        <h4>Drums</h4>
                        <p>Kits, cymbals, and percussion gear</p>
                      </div>
                    </a>
                    <a  onClick={() => handleCategorySelect("String Instruments")}   className="mega-menu-item">
                      <div className="item-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                      </div>
                      <div className="item-text">
                        <h4>Strings</h4>
                        <p>Violins, cellos, and bowed instruments</p>
                      </div>
                    </a>
                  </div>
                </div>
                
                <div className="mega-menu-section">
                    <h3>Explore Categories</h3>
                        <div className="mega-menu-items">

                          <a onClick={() => handleCategorySelect("Wind Instruments")}  className="mega-menu-item">
                            <div className="item-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="2" y1="12" x2="22" y2="12" />
                                <circle cx="6" cy="12" r="1" />
                                <circle cx="10" cy="12" r="1" />
                                <circle cx="14" cy="12" r="1" />
                                <circle cx="18" cy="12" r="1" />
                              </svg>
                            </div>
                            <div className="item-text">
                              <h4>Wind Instruments</h4>
                              <p>Flutes, saxophones, trumpets and more</p>
                            </div>
                          </a>

                          <a onClick={() => handleCategorySelect("Studio Equipment")}  className="mega-menu-item">
                            <div className="item-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="4" y1="21" x2="4" y2="14" />
                                <line x1="4" y1="10" x2="4" y2="3" />
                                <line x1="12" y1="21" x2="12" y2="12" />
                                <line x1="12" y1="8" x2="12" y2="3" />
                                <line x1="20" y1="21" x2="20" y2="16" />
                                <line x1="20" y1="12" x2="20" y2="3" />
                                <line x1="2" y1="14" x2="6" y2="14" />
                                <line x1="10" y1="8" x2="14" y2="8" />
                                <line x1="18" y1="16" x2="22" y2="16" />
                              </svg>
                            </div>
                            <div className="item-text">
                              <h4>Studio Equipment</h4>
                              <p>Audio interfaces, mics, and recording gear</p>
                            </div>
                          </a>
                          
                          <a  onClick={() => handleCategorySelect("DJ Equipment")}  className="mega-menu-item">
                            <div className="item-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </div>
                            <div className="item-text">
                              <h4>DJ Equipment</h4>
                              <p>Mixers, controllers, and turntables</p>
                            </div>
                          </a>

                          <a onClick={() => handleCategorySelect("amplifiers")} className="mega-menu-item">
                            <div className="item-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="7" width="18" height="10" rx="2" />
                                <circle cx="8" cy="12" r="1" />
                                <circle cx="12" cy="12" r="1" />
                                <circle cx="16" cy="12" r="1" />
                              </svg>
                            </div>
                            <div className="item-text">
                              <h4>Amplifiers</h4>
                              <p>Guitar amps, bass amps, and audio systems</p>
                            </div>
                          </a>

                        </div>
                </div>
              </div>
            </div>
          </div>
        </div>
{/* ---------------------------------------------------------------- */}
        <div className="nav-right">
          {user ? (
            <div className="user-greeting-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="user-info" style={{ fontWeight: '500', color: '#f8fafc', fontSize: '0.95rem' }}>
                Welcome, {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout} 
                className="logout-btn"
                style={{ 
                  background: 'transparent', 
                  border: '1px solid rgba(255,255,255,0.2)', 
                  borderRadius: '6px', 
                  padding: '6px 12px', 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  fontWeight: '500',
                  color: '#f8fafc',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span 
                className="user-info" 
                onClick={() => openAuthModal()} 
                style={{ cursor: 'pointer', fontWeight: '600', color: '#f8fafc', fontSize: '0.95rem', transition: 'color 0.2s ease' }}
                onMouseOver={(e) => e.currentTarget.style.color = '#fbbf24'} 
                onMouseOut={(e) => e.currentTarget.style.color = '#f8fafc'}
              >
                Sign In / Sign Up
              </span>
            </div>
          )}
          
          <div className="nav-icons">
            <div className="nav-icon-wrapper" onClick={() => !user && openAuthModal()} style={{ cursor: 'pointer' }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            </div>
            <Link to="/wishlist" className="nav-icon-wrapper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
              <span className="badge">{wishlistCount}</span>
            </Link>

            <Link to="/cart" className="nav-icon-wrapper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
              <span className="badge">{cartCount}</span>
            </Link>
            <div className="mobile-menu-btn" onClick={toggleMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-overlay ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}></div>
      <div className={`mobile-sidebar ${isMenuOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <span>Settings & More</span>
          <div className="close-btn" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </div>
        </div>

        <div className="sidebar-profile">
          <div className="profile-large-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div className="profile-details">
            <h2>{user ? user.name : 'Guest User'}</h2>
            <p>{user ? user.email : 'Log in to access your account'}</p>
          </div>
        </div>

        <div className="sidebar-links">
          <Link to="/profile" className="sidebar-link" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Profile & Account
          </Link>
          <Link to="/" className="sidebar-link" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Home
          </Link>
          <Link to="/shop" className="sidebar-link" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            Shop
          </Link>
          <Link to="/about" className="sidebar-link" onClick={toggleMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            About us
          </Link>
        </div>

        <div className="sidebar-footer">
          {user ? (
            <div className="sidebar-link sign-out" onClick={handleLogout} style={{ cursor: 'pointer' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Sign Out
            </div>
          ) : (
            <div className="sidebar-link sign-in" onClick={() => { openAuthModal(); toggleMenu(); }} style={{ cursor: 'pointer' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
              Sign In / Sign Up
            </div>
          )}
        </div>
      </div>

      {/* Spacer to prevent content from hiding under the fixed navbar */}
      <div style={{ height: "50px" }}></div>
      
      <LoginModal 
        isOpen={isAuthModalOpen} 
        onClose={closeAuthModal} 
        message={authModalMessage}
      />
    </>
  );
};

export default Navbar;


