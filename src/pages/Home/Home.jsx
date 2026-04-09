import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';
import BestSellers from '../../component/BestSellers/BestSellers.jsx';
import FeaturedProducts from '../../component/FeaturedProducts/FeaturedProducts.jsx';
import Brands from '../../component/Brands/Brands.jsx';
import ProBanner from '../../component/PromotionalBanner/ProBanner.jsx';
import SubscriptionSection from '../../component/SubscriptionSection/SubscriptionSection.jsx';

import hero_img from "../../assets/bg_image.jpg"

const Home = () => {
  const roles = ['beginners', 'creators', 'professionals'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className={styles.heroWrapper}>
        <img src={hero_img} alt="" className={styles.backgroundImg} />
        
        <div className={styles.heroContent}>
          <div className="container h-100 d-flex align-items-center justify-content-end">
            <div className={styles.textContent}>
              <h1 className={styles.outlinedText}>Find Your Sound.</h1>
              <h2 className={styles.mainHeading}>Play Without Limits.</h2>
              <h3 className={styles.smallHeading}>
                Premium instruments for {roles[roleIndex]}
              </h3>
              <p className={styles.bodyText}>
                Crafted to inspire every note you play, turning every moment into music that moves you.
              </p>
              <div className={styles.buttonGroup}>
                <button className={styles.btnGold}>Sign In</button>
                <button className={styles.btnTeal}>Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      {/* Best Sellers Section */}
      <BestSellers />

      {/* Brands Logo Marquee Section */}
      <Brands />

      <ProBanner/>

      <FeaturedProducts />

      {/* <SubscriptionSection/> */}

      {/* <Footer/> */}

    </>
  );
};

export default Home;
