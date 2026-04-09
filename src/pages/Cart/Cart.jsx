import React from "react";
import { Link } from "react-router-dom";
import styles from "./Cart.module.css";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { user, openAuthModal } = useAuth();

  const handleCheckout = () => {
    if (!user) {
      openAuthModal("Please sign in or create an account to proceed to checkout.");
      return;
    }
    // Proceed to checkout logic here (e.g., navigate to a checkout page)
    console.log("Proceeding to checkout...");
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 2500 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  return (
    <section className={`${styles.cartContainer}`}>
      <div className={`container`}>
        <h1 className={styles.title}>Shopping Cart</h1>

        <div className={styles.cartWrapper}>
          {/* LEFT: Items List */}
          <div className={styles.itemList}>
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.variantKey}`} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  <p>{Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(", ")}</p>
                  <p style={{ color: "#28a745", fontSize: "0.8rem", marginTop: "5px" }}>
                    <i className="bi bi-check2-circle"></i> {item.stock || 12} In Stock
                  </p>
                </div>

                <div className={styles.price}>
                  ₦{item.price.toLocaleString()}
                </div>

                <div className={styles.quantityControls}>
                  <button 
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.id, item.variantKey, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <i className="bi bi-dash"></i>
                  </button>
                  <div className={styles.qtyValue}>{item.quantity}</div>
                  <button 
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.id, item.variantKey, item.quantity + 1)}
                    disabled={item.quantity >= (item.stock || 99)}
                  >
                    <i className="bi bi-plus"></i>
                  </button>
                </div>

                <button 
                  className={styles.removeBtn} 
                  title="Remove item"
                  onClick={() => removeFromCart(item.id, item.variantKey)}
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </div>
            ))}

            {cartItems.length === 0 && (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <i className="bi bi-cart-x" style={{ fontSize: "5rem", color: "#eee" }}></i>
                <h2 style={{ marginTop: "20px", color: "#555" }}>Your cart is empty</h2>
                <p style={{ color: "#888", marginBottom: "30px" }}>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className={styles.checkoutBtn} style={{ maxWidth: "250px", margin: "0 auto", textDecoration: "none", display: "block" }}>
                  Explore Instruments
                </Link>
              </div>
            )}
          </div>

          {/* RIGHT: Order Summary */}
          {cartItems.length > 0 && (
            <div className={styles.summarySection}>
              <h2>Order Summary</h2>
              
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              
              <div className={styles.summaryRow}>
                <span>Estimated Shipping</span>
                <span>₦{shipping.toLocaleString()}</span>
              </div>
              
              <div className={styles.summaryRow}>
                <span>Tax (5%)</span>
                <span>₦{tax.toLocaleString()}</span>
              </div>

              <div className={styles.totalRow}>
                <span>Total</span>
                <span style={{ color: "#f09b11" }}>₦{total.toLocaleString()}</span>
              </div>

              <p style={{ fontSize: "0.8rem", color: "#888", textAlign: "center", margin: "15px 0" }}>
                Tax and shipping are calculated at checkout.
              </p>

              <button className={styles.checkoutBtn} onClick={handleCheckout}>
                Proceed to Checkout <i className="bi bi-arrow-right"></i>
              </button>

              <Link to="/shop" className={styles.continueShopping}>
                <i className="bi bi-arrow-left"></i> Continue Shopping
              </Link>

              <div className={styles.paymentIcons}>
                <i className="bi bi-credit-card" title="Credit Card"></i>
                <i className="bi bi-paypal" title="PayPal"></i>
                <i className="bi bi-google-play" title="Google Pay"></i>
                <i className="bi bi-apple-pay" title="Apple Pay"></i>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;
