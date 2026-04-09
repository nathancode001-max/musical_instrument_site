import React from "react";
import { Link } from "react-router-dom";
import styles from "./Wishlist.module.css";
import { useWishlist } from "../../context/WishlistContext";

import BestSellers from "../../component/BestSellers/BestSellers";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <section className={styles.wishlistSec}>
      <div className="container">
        <h1 className={styles.title}>My Wishlist</h1>

        {wishlistItems.length > 0 ? (
          <div className={styles.grid}>
            {wishlistItems.map((item) => (
              <div key={item.id} className={styles.card}>
                <div className={styles.imageBox}>
                  <img src={item.image} alt={item.name} />
                  <button 
                    className={styles.removeBtn}
                    onClick={() => removeFromWishlist(item.id)}
                    title="Remove from wishlist"
                  >
                    <i className="bi bi-trash3"></i>
                  </button>
                </div>
                
                <div className={styles.info}>
                  <span className={styles.category}>{item.category}</span>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <div className={styles.price}>
                    ₦{item.price.toLocaleString()}
                  </div>
                  <Link to={`/productDetails/${item.id}`} className={styles.viewBtn}>
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <i className="bi bi-heart"></i>
            </div>
            <h2>Your wishlist is empty</h2>
            <p style={{ color: "#888", marginTop: "10px" }}>
              Save your favorite instruments to keep track of them and buy later!
            </p>
            <Link to="/shop" className={styles.shopNow}>
              Start Shopping
            </Link>
          </div>
        )}
      </div>
      <BestSellers/>
    </section>
  );
};

export default Wishlist;
