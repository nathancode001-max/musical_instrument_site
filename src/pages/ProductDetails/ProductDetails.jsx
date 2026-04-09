import { useParams, useNavigate} from "react-router-dom";
import {useState} from "react"

import products from "../../data/product.json";
import styles from "./ProductDetails.module.css";
import RelatedProducts from "../../component/RelatedProducts/RelatedProducts";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

import speedaf from "../../assets/delivery_company_img/Speedaf.png";
import tgg from "../../assets/delivery_company_img/TGG.png";
import dellyman from "../../assets/delivery_company_img/dellyman.jpg";
import gig from "../../assets/delivery_company_img/gig.jpeg";

/* ── Helper: render star icons from a numeric rating ── */
function StarRating({ rating }) {
    const stars = [];
    const full  = Math.floor(rating);
    const half  = rating % 1 >= 0.25 && rating % 1 < 0.75;
    const empty = 5 - full - (half ? 1 : 0);

    for (let i = 0; i < full;  i++) stars.push(<i key={`f${i}`} className="bi bi-star-fill"></i>);
    if (half)                        stars.push(<i key="h"       className="bi bi-star-half"></i>);
    for (let i = 0; i < empty; i++) stars.push(<i key={`e${i}`} className="bi bi-star"     ></i>);

    return <>{stars}</>;
}

/* ── Helper: pick a generic icon for each accessory label ── */
function accessoryIcon(label) {
    const l = label.toLowerCase();
    if (l.includes("headphone"))                     return "fa-solid fa-headphones";
    if (l.includes("pedal"))                         return "fa-solid fa-keyboard";
    if (l.includes("case") || l.includes("bag"))     return "fa-solid fa-suitcase-rolling";
    if (l.includes("cable"))                         return "fa-solid fa-plug";
    if (l.includes("strap"))                         return "fa-solid fa-guitar";
    if (l.includes("pick"))                          return "fa-solid fa-music";
    if (l.includes("bow"))                           return "fa-solid fa-wand-magic";
    if (l.includes("rosin"))                         return "fa-solid fa-circle";
    if (l.includes("mallet") || l.includes("stick")) return "fa-solid fa-drum";
    if (l.includes("tuner"))                         return "fa-solid fa-sliders";
    if (l.includes("adapter") || l.includes("power")) return "fa-solid fa-bolt";
    if (l.includes("software") || l.includes("license")) return "fa-solid fa-compact-disc";
    if (l.includes("mouthpiece") || l.includes("reed")) return "fa-solid fa-wind";
    return "fa-solid fa-box-open";
}

function ProductDetails() {
    const { id } = useParams();
    const product = products.find(p => p.id === Number(id));

    /* Track selected option per variant group */
    const [selectedVariants, setSelectedVariants] = useState({});
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [isAdded, setIsAdded] = useState(false);
    const [error, setError] = useState(null);

    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { user, openAuthModal } = useAuth();
    const navigate = useNavigate();

    if (!product) {
        return (
            <section className={styles.productSec}>
                <div className="container">
                    <p style={{ padding: "3rem", textAlign: "center", fontSize: "1.2rem" }}>
                        Product not found.
                    </p>
                </div>
            </section>
        );
    }

    /* Derived values */
    const discount = product.originalPrice
        ? product.originalPrice - product.price
        : null;

    const formattedPrice    = product.price.toLocaleString("en-NG");
    const formattedOriginal = product.originalPrice
        ? product.originalPrice.toLocaleString("en-NG")
        : null;
    const formattedDiscount = discount
        ? discount.toLocaleString("en-NG")
        : null;

    const variantEntries = product.variants
        ? Object.entries(product.variants)
        : [];

    const handleVariantSelect = (groupName, option) => {
        setSelectedVariants(prev => ({ ...prev, [groupName]: option }));
        if (error) setError(null); // Clear error when user makes a selection
    };

    const handleQuantityChange = (type) => {
        if (type === "inc") {
            if (quantity < product.stock) {
                setQuantity(prev => prev + 1);
            }
        } else {
            if (quantity > 1) {
                setQuantity(prev => prev - 1);
            }
        }
    };

    const handleAddToCart = () => {
        // Validation: Check if all variants are selected
        const missingVariants = variantEntries
            .filter(([groupName]) => !selectedVariants[groupName])
            .map(([groupName]) => groupName);

        if (missingVariants.length > 0) {
            setError(`Please select ${missingVariants.join(" & ")} before adding to cart.`);
            return;
        }

        setError(null);
        setAdding(true);
        addToCart(product, quantity, selectedVariants);
        
        setTimeout(() => {
            setAdding(false);
            setIsAdded(true);
        }, 1500);
    };

    const handleBuyNow = () => {
        navigate("/cart");
    };

    const handleWishlistToggle = () => {
        if (!user) {
            openAuthModal("Please sign in or create an account to add items to your wishlist.");
            return;
        }
        toggleWishlist(product);
    };

    return (
        <>
        <section className={styles.productSec}>
            <div className="container">
                <div className={styles.wrapper}>

                    {/* ── LEFT SIDE ── */}
                    <div className={styles.leftSection}>

                        {/* Product Image */}
                        <div className={styles.imageBox}>
                            <img
                                src={product.image}
                                alt={product.name}
                                onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                            />
                            <span style={{ display: "none" }}>Image not available</span>
                        </div>

                        {/* Delivery & Trust Info */}
                        <div className={styles.deliveryBox}>

                            <div className={styles.topSection}>
                                <div className={styles.freeShipping}>
                                    <i className="bi bi-truck"></i>
                                    <span>Free shipping on all orders</span>
                                </div>

                                <p className={styles.deliveryDate}>
                                    Delivery: <span style={{ color: "black" }}>Quick Arrival</span>
                                </p>

                                <p className={styles.courier}>
                                    Courier company:
                                    <img src={speedaf} alt="Speedaf" /> <span style={{ color: "black" }}>Speedaf</span>
                                    <img src={gig}     alt="GIG"     /> <span style={{ color: "black" }}>GIG</span>
                                    <img src={tgg}     alt="TGG"     /> <span style={{ color: "black" }}>TGG</span>
                                    <img src={dellyman} alt="Dellyman" /> <span style={{ color: "black" }}>Dellyman</span>
                                </p>
                            </div>

                            {/* Why Choose SoundStock */}
                            <div className={styles.whySection}>
                                <div className={styles.whyHeader}>
                                    <i className="bi bi-shield-check"></i>
                                    <span>Why choose SoundStock?</span>
                                </div>

                                <div className={styles.cards}>
                                    <div className={styles.card}>
                                        <h4>Security &amp; Privacy</h4>
                                        <p><i className="bi bi-check"></i> Safe payments</p>
                                        <p><i className="bi bi-check"></i> Secure privacy</p>
                                    </div>
                                    <div className={styles.card}>
                                        <h4>Delivery Guarantee</h4>
                                        <p><i className="bi bi-check"></i> ₦11,000 credit for delay</p>
                                        <p><i className="bi bi-check"></i> 15-day no update refund</p>
                                    </div>
                                    <div className={styles.card}>
                                        <h4>Returns</h4>
                                        <p><i className="bi bi-check"></i> Return if item damaged</p>
                                        <p><i className="bi bi-check"></i> 60-day no delivery refund</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT SIDE ── */}
                    <div className={styles.rightSection}>

                        {/* Category + Name */}
                        <div className={styles.titleContainer}>
                            <h4 className={styles.titleTag}>{product.category}</h4>
                            <h2 className={styles.title}>{product.name}</h2>
                            <button 
                                className={`${styles.wishlistBtn} ${isInWishlist(product.id) ? styles.inWishlist : ""}`}
                                onClick={handleWishlistToggle}
                                title={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                            >
                                <i className={`bi ${isInWishlist(product.id) ? "bi-heart-fill" : "bi-heart"}`}></i>
                            </button>
                        </div>

                        {/* Star Rating + Review Count */}
                        <div className={styles.ratingBox}>
                            <StarRating rating={product.rating} />
                            <span>{product.rating} ({product.reviews} reviews)</span>
                        </div>

                        {/* Price */}
                        <div className={styles.priceBox}>
                            <span className={styles.currentPrice}>₦{formattedPrice}</span>
                            {formattedOriginal && (
                                <span className={styles.oldPrice}>₦{formattedOriginal}</span>
                            )}
                            {formattedDiscount && (
                                <span className={styles.discount}>Save ₦{formattedDiscount}</span>
                            )}
                        </div>

                        <hr />

                        {/* Description + Skill Level */}
                        <p className={styles.description}>
                            {product.description}
                            {product.skillLevel && (
                                <>
                                    <span className={styles.footerWidgetTitle}> Skill level:</span>
                                    <span style={{ color: "#f09b11" }}> {product.skillLevel}.</span>
                                </>
                            )}
                        </p>

                        {/* Included Accessories */}
                        {product.accessories && product.accessories.length > 0 && (
                            <div className={styles.features}>
                                <h5>Included Accessories</h5>
                                <ul>
                                    {product.accessories.map((item, idx) => (
                                        <li key={idx}>
                                            <i className={accessoryIcon(item)}></i> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Variants */}
                        {variantEntries.length > 0 && (
                            <div className={styles.variants}>
                                {variantEntries.map(([groupName, options]) => (
                                    <div key={groupName}>
                                        <h5>{groupName}:</h5>
                                        <div className={styles.variantsBoxBtn}>
                                            {options.map(option => (
                                                <button
                                                    key={option}
                                                    onClick={() => handleVariantSelect(groupName, option)}
                                                    className={
                                                        selectedVariants[groupName] === option
                                                            ? styles.variantActive
                                                            : ""
                                                    }
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Quantity Selector */}
                        <div className={styles.quantityBox}>
                            <div className={styles.quantityLabel}>Quantity:</div>
                            <div className={styles.quantityControls}>
                                <button 
                                    className={styles.qtyBtn} 
                                    onClick={() => handleQuantityChange("dec")}
                                    disabled={quantity <= 1}
                                >
                                    <i className="bi bi-dash"></i>
                                </button>
                                <span className={styles.qtyAmount}>{quantity}</span>
                                <button 
                                    className={styles.qtyBtn} 
                                    onClick={() => handleQuantityChange("inc")}
                                    disabled={quantity >= product.stock}
                                >
                                    <i className="bi bi-plus"></i>
                                </button>
                            </div>
                            <div className={styles.stockStatus}>
                                {product.stock > 0 ? (
                                    <span style={{ color: "#28a745" }}><i className="bi bi-check-circle-fill"></i> {product.stock} in stock</span>
                                ) : (
                                    <span style={{ color: "#dc3545" }}><i className="bi bi-x-circle-fill"></i> Out of stock</span>
                                )}
                            </div>
                        </div>

                        {/* Error Alert */}
                        {error  && (
                            <div className={styles.errorAlert}>
                                <i className="bi bi-exclamation-triangle-fill"></i>
                                {error}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className={styles.actionsBtn}>
                            {isAdded ? (
                                <button className={styles.buyNow} onClick={handleBuyNow}>
                                    Go to Cart <i className="bi bi-arrow-right"></i>
                                </button>
                            ) : null}
                            <button 
                                className={`${styles.addToCart} ${adding ? styles.added : ""}`}
                                onClick={handleAddToCart}
                                disabled={adding}
                            >
                                {adding ? "✓ Added!" : "Add to Cart"}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <RelatedProducts currentProduct={product} />
        </>
    );
}

export default ProductDetails;