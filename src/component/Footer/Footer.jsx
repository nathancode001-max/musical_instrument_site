import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Footer.module.css';
import logo_img from '../../assets/SoundStock_logo.png'

const Footer = () => {

    const navigate = useNavigate();
  
    const handleCategorySelect = (category) => {
      navigate(`/shop?category=${category}`);
    };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={`row ${styles.footerTop}`}>
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <img src={logo_img} alt="SoundStock Logo" className={styles.footerLogo} />
            <p className={styles.footerDesc}>
              Your ultimate destination for premium musical instruments, gear, and accessories. 
              Discover the sound that inspires you today.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>

              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Youtube">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h4 className={styles.footerWidgetTitle}>Shop</h4>
            <ul className={styles.footerList}>
              <li><a href='' onClick={() => handleCategorySelect("Guitars")}>Guitars & Bass</a></li>
              <li><a href=''  onClick={() => handleCategorySelect("Drum Kit")}>Drums & Percussion</a></li>
              <li><a href='' onClick={() => handleCategorySelect("keyboards")}>Keyboards & Synths</a></li>
              <li><a href='' onClick={() => handleCategorySelect("Wind Instruments")}>Wind Instruments</a></li>
              <li><a href='' onClick={() => handleCategorySelect("DJ Equipment")}>DJ Equipment</a></li>
              
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h4 className={styles.footerWidgetTitle}>Quick Links</h4>
            <ul className={styles.footerList}>
              <li><Link to="/about">About Us</Link></li>
              <li><a 
                  href="https://wa.me/2349118041231?text=Hello%20I%20need%20help%20with%20an%20order" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  >Contact Support</a></li>
              <li><a href='#'>Shipping Policy</a></li>
              <li><a href='#'>Returns & Exchanges</a></li>
              <li><a href='#'>FAQ</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className={styles.footerWidgetTitle}>Contact Us</h4>
            <ul className={styles.footerContactList}>
              <li>
                <FaMapMarkerAlt className={styles.contactIcon} />
                <span>123 Melody Lane, Music City, NY 10012</span>
              </li>
              <li>
                <FaPhone className={styles.contactIcon} />
                <span>+234 9118041231</span>
              </li>
              <li>
                <FaEnvelope className={styles.contactIcon} />
                <span>support@soundstock.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              <p>&copy; {new Date().getFullYear()} SoundStock. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className={styles.paymentMethods}>
                <span>Secure Payments</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
