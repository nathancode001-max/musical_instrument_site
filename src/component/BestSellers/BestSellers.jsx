import React, { useState, useRef } from 'react';
import styles from './BestSellers.module.css';
import productsData from '../../data/product.json';
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';

const BestSellers = () => {
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const categories = ['All', 'Keyboards', 'Guitars', 'Violin', 'Drum Kit'];
  const [activeCategory, setActiveCategory] = useState('All');
  const scrollRef = useRef(null);

  // Using the externalized product data from JSON
  const products = productsData;

  // Function to handle horizontal scrolling via buttons
  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350; // Scroll roughly by one card width
      if (direction === 'left') {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const handleWishlistToggle = (e, product) => {
    e.stopPropagation();
    if (!user) {
      openAuthModal("Please sign in or create an account to add items to your wishlist.");
      return;
    }
    toggleWishlist(product);
  };

  // String Instruments
  // Filtering logic: Sort by rating (primary) and reviews (secondary) then take the top 5
  const filteredProducts = (activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory))
    .sort((a, b) => b.rating !== a.rating ? b.rating - a.rating : b.reviews - a.reviews)
    .slice(0, 5);

  return (
    <section className={styles.bestSellersSection}>
      <div className="container">
        {/* Section Title with horizontal lines */}
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Best Sellers</h2>
        </div>

        {/* Filters and sorting controls */}
        <div className={styles.filterBar}>
          <ul className={styles.navTabs}>
            {categories.map((cat) => (
              <li 
                key={cat} 
                className={`${styles.navLink} ${(activeCategory === cat || (cat === 'Violin' && activeCategory === 'String Instruments')) ? styles.navLinkActive : ''}`}
                onClick={() => setActiveCategory(cat === 'Violin' ? 'String Instruments' : cat)}
              >
                {cat}
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3">

            <div className={`d-flex gap-2 ${styles.scrollBtn}`}>
              <button 
                className="btn btn-outline-secondary btn-sm rounded-circle shadow-sm" 
                style={{ width: 32, height: 32 }}
                onClick={() => handleScroll('left')}
              >
                <i className="bi bi-chevron-left" style={{ fontSize: '0.8rem' }}></i>
              </button>
              <button 
                className="btn btn-outline-secondary btn-sm rounded-circle shadow-sm" 
                style={{ width: 32, height: 32 }}
                onClick={() => handleScroll('right')}
              >
                <i className="bi bi-chevron-right" style={{ fontSize: '0.8rem' }}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Horizontal Scroll Row  */}
        <div className={styles.scrollRow} ref={scrollRef}>
          {filteredProducts.map((product) => (
            <div className={styles.cardWrapper} key={product.id}>
              <div className={styles.productCard}>

                {/* Wishlist Button - Top Left */}
                <button 
                  className={`${styles.wishlistBtn} ${isInWishlist(product.id) ? styles.inWishlist : ''}`} 
                  title={isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                  onClick={(e) => handleWishlistToggle(e, product)}
                >
                  <i className={`bi ${isInWishlist(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                </button>

                {/* Conditionally display the 'Sale' badge if an original price is present */}
                {product.originalPrice && (
                  <div className={styles.saleBadge}>Sale</div>
                )}

                {/* Vertical Stack: Image on top, Product Details below */}
                <div className={styles.imageWrapper}>
                  <img src={product.image} alt={product.name} className={styles.productImage} />
                </div>

                <div className={styles.productInfo}>
                  <div className="d-flex justify-content-between align-items-start">
                    <h3 className={styles.productName}>{product.name}</h3>
                    <div className={styles.ratingBox}>
                      <i className={`bi bi-star-fill ${styles.starIcon}`}></i> <span>{product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <p className={styles.description}>{product.description}</p>
                  
                  {/* Price Section with bold current price and strikethrough for original price */}
                  <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
                    <div className={styles.priceContainer}>
                      <span className={styles.price}>₦{product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className={styles.originalPrice}>₦{product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <button onClick={() => navigate(`/productDetails/${product.id}`)} className={styles.addToCartBtn}>
                      <i className={`bi bi-cart-check ${styles.arrowIcon}`}></i>
                    </button>
 
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
