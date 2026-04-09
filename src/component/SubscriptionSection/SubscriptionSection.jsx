// NewsletterTestimonial.jsx
import React from 'react';
import styles from  './SubscriptionSection.module.css';
import avatar from '../../assets/avatar.png';
import guitar_action from '../../assets/guitar-action-featured-image.jpg';

function SubscriptionSection() {
  return (
    <section className={`container ${styles.newsletterTestimonial}`}>
          <div className={`${styles.newsletterLeft}`}>
              <h2>Subscribe to our Newsletter</h2>
              <p>Subscribe to our newsletter to get latest news about our products, events and sales.</p>
              <form>
                  <input type="email" placeholder="Your email address" required />
                  <button type="submit">Subscribe</button>
              </form>
          </div>
          <div className={styles.testimonialRight}
              style={{ backgroundImage: `url(${guitar_action})` }}>
              <div className={styles.overlay}></div>  {/* dark overlay */}
              <div className={styles.content}>
                  <p>
                      "It's been a while since I used this last and a lot has changed. I only had to enter some very
                      basic information and was immediately contacted to have my query resolved. Excellent high touch
                      customer experience."
                  </p>
                  <div className={styles.testimonialAuthor}>
                      <img src={avatar} alt="Sarah Jefferson" />
                      <span>
                          <div>Sarah Jefferson</div>
                          <div className={styles.role}>Singer</div>
                      </span>
                  </div>
              </div>
          </div>
    </section>
  );
}

export default SubscriptionSection;