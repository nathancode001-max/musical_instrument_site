import React from "react";
import styles from "./Shop.module.css";
import ProductListing from "../../component/ProductListing/ProductListing";
import bg_img from '../../assets/shop_bg_img.png';

function Shop() {
  return (
    <div className={styles.ShopPage}>

      {/* HERO SECTION */}
      <section className={styles.shopHero}>
        <img src={bg_img} alt="Shop Background" className={styles.heroImg} />
        <div className={styles.overlay}>
          <h1>Shop</h1>
        </div>
      </section>

      {/* CONTENT WRAPPER */}
      <section className={styles.shopBody}>
        <div className={`container ${styles.shopBox}`}>


          <ProductListing />
        </div>
      </section>

    </div>
  );
}

export default Shop;