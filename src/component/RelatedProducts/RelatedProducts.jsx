import React from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../../data/product.json";
import styles from "./RelatedProducts.module.css";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";

function RelatedProducts({ currentProduct }) {
    const navigate = useNavigate();
    const { user, openAuthModal } = useAuth();
    const { toggleWishlist, isInWishlist } = useWishlist();

    if (!currentProduct) return null;

    const handleWishlistToggle = (e, product) => {
        e.stopPropagation();
        if (!user) {
            openAuthModal("Please sign in or create an account to add items to your wishlist.");
            return;
        }
        toggleWishlist(product);
    };

    /* ── Pick up to 3 products from the same category, excluding current ── */
    const related = productsData
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 3);

    /* ── Fallback: if same category has < 3, fill with same subCategory from any category ── */
    if (related.length < 3) {
        const extras = productsData
            .filter(p =>
                p.id !== currentProduct.id &&
                !related.find(r => r.id === p.id) &&
                p.subCategory === currentProduct.subCategory
            )
            .slice(0, 3 - related.length);
        related.push(...extras);
    }

    if (related.length === 0) return null;

    return (
        <section className={styles.section}>
            <div className="container">

                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.headerLine}></div>
                    <h2 className={styles.heading}>Explore your interests</h2>
                    <div className={styles.headerLine}></div>
                </div>

                {/* Cards Grid */}
                <div className={styles.grid}>
                    {related.map(product => {
                        const discount = product.originalPrice
                            ? product.originalPrice - product.price
                            : null;

                        return (
                            
                            <div
                                key={product.id}
                                className={styles.card}
                                onClick={() => navigate(`/productDetails/${product.id}`)}
                                
                            >
                                {/* Wishlist - Top Left */}
                                <button
                                    className={`${styles.wishlistBtn} ${isInWishlist(product.id) ? styles.inWishlist : ''}`}
                                    onClick={(e) => handleWishlistToggle(e, product)}
                                    title={isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                                >
                                    <i className={`bi ${isInWishlist(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                                </button>

                                {/* Sale Badge - Top Right */}
                                {product.originalPrice && (
                                    <span className={styles.saleBadge}>Sale</span>
                                )}

                                {/* Image */}
                                <div className={styles.imageWrap}>
                                    <img
                                        src={product.image}
                                        
                                        alt={product.name}
                                        className={styles.image}
                                    />
                                </div>

                                {/* Info */}
                                <div className={styles.info}>
                                    <div className={styles.nameRow}>
                                        <h3 className={styles.name}>{product.name}</h3>
                                        <div className={styles.rating}>
                                            <i className="bi bi-star-fill"></i>
                                            <span>{product.rating.toFixed(1)}</span>
                                        </div>
                                    </div>

                                    <p className={styles.description}>{product.description}</p>

                                    <div className={styles.priceRow}>
                                        <div className={styles.prices}>
                                            <span className={styles.price}>
                                                ₦{product.price.toLocaleString("en-NG")}
                                            </span>
                                            {product.originalPrice && (
                                                <span className={styles.originalPrice}>
                                                    ₦{product.originalPrice.toLocaleString("en-NG")}
                                                </span>
                                            )}
                                        </div>

                                        <button
                                            className={styles.viewBtn}
                                            onClick={e => {
                                                e.stopPropagation();
                                                navigate(`/productDetails/${product.id}`);
                                            }}
                                        >
                                           View Details &nbsp;<i className="bi bi-arrow-right arrowIcon"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default RelatedProducts;
