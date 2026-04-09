import React from 'react';
import styles from './About.module.css';

import about_hero_img from '../../assets/about_imgs/about_hero_img.png'
import musicians_collaborating from '../../assets/about_imgs/musicians_collaborating.png'
import studio_recording from '../../assets/about_imgs/studio_recording.png'
import teamMember_1 from '../../assets/about_imgs/teamMember_1.png'
import teamMember_2 from '../../assets/about_imgs/teamMember_2.png'
import teamMember_3 from '../../assets/about_imgs/teamMember_3.png'
import teamMember_4 from '../../assets/about_imgs/teamMember_4.png'

function About() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <div 
        className={styles.hero} 
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.21), rgba(0, 0, 0, 0.3)), url(${about_hero_img})` }}
      >
        <h1>About us</h1>
      </div>

      <div className={styles.container}>
        {/* Intro Section */}
        <div className={styles.introSection}>
          <div className={styles.introLeft}>
            <div className={styles.sectionTag}>
              <span className={styles.dot}></span> ABOUT US <span className={styles.dot}></span>
            </div>
            <h2><span style={{color:"#f09b11" }}>Introduction</span> To<br />SoundStock</h2>
          </div>
          <div className={styles.introRight}>
            <p>
              Welcome to SoundStock, your premier destination for high-quality musical instruments and studio gear. We believe that music has the power to inspire, unite, and transform lives, which is why we curate only the finest equipment for musicians of all skill levels.
              <br /><br />
              Whether you are looking for your very first acoustic guitar or building a professional recording studio, our expert team is dedicated to providing you with the right tools to bring your sonic vision to life.
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className={styles.featuresRow}>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <i className="bi bi-tags"></i>
            </div>
            <div className={styles.featureText}>
              <h4>Best Price Guaranteed</h4>
              <p>We promise competitive pricing on top brands to ensure you get the best value.</p>
            </div>
          </div>

          <div className={styles.featureCard}>
            <div className={`${styles.iconWrapper} ${styles.dark}`}>
              <i className="bi bi-tools"></i>
            </div>
            <div className={styles.featureText}>
              <h4>Quality Equipment</h4>
              <p>Every instrument is thoroughly inspected to meet professional standards.</p>
            </div>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <i className="bi bi-people"></i>
            </div>
            <div className={styles.featureText}>
              <h4>Professional Team</h4>
              <p>Our staff are experienced musicians ready to offer expert advice and support.</p>
            </div>
          </div>
        </div>

        {/* Image Layout */}
        <div className={styles.imageLayout}>
          <img src={musicians_collaborating} alt="Musicians collaborating" className={styles.mainImage} />
          <div className={styles.floatingImageWrapper}>
            <img src={studio_recording} alt="Studio recording" className={styles.floatingImage} />
            <button className={styles.playButton}>
              <i className="bi bi-play-fill"></i>
            </button>
          </div>
        </div>

      </div>

      {/* Team Section */}
      <div className={styles.teamSection}>
        <div className={styles.container}>
          <div className={styles.teamHeader}>
            <div className={styles.sectionTag}>
              <span className={styles.dot}></span> OUR TEAM <span className={styles.dot}></span>
            </div>
            <h2>Team Members</h2>
            <p>Meet the passionate musicians and audio experts dedicated to helping you find your perfect sound.</p>
          </div>

          <div className={styles.teamGrid}>
            
            {/* Member 1 */}
            <div className={styles.teamCard}>
              <img src={teamMember_1} alt="Team Member 1" className={styles.teamImage} />
              <div className={styles.teamInfo}>
                <h4 className={styles.teamName}>Sarah Madison</h4>
                <p className={styles.teamTitle}>CEO, Director</p>
              </div>
              <div className={styles.socialLinks}>
                <a href="https://facebook.com" target="_blank" className={styles.socialIcon}><i className="bi bi-facebook"></i></a>
                <a href="https://twitter.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-twitter"></i></a>
                <a href="https://youtube.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-youtube"></i></a>
                <a href="https://instagram.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-instagram"></i></a>
              </div>
            </div>

            {/* Member 2 */}
            <div className={styles.teamCard}>
              <img src={teamMember_2} alt="Team Member 2" className={styles.teamImage} />
              <div className={styles.teamInfo}>
                <h4 className={styles.teamName}>Harry Warth</h4>
                <p className={styles.teamTitle}>Head Manager</p>
              </div>
              <div className={styles.socialLinks}>
                <a href="https://facebook.com" target="_blank" className={styles.socialIcon}><i className="bi bi-facebook"></i></a>
                <a href="https://twitter.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-twitter"></i></a>
                <a href="https://youtube.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-youtube"></i></a>
                <a href="https://instagram.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-instagram"></i></a>
              </div>
            </div>

            {/* Member 3 */}
            <div className={styles.teamCard}>
              <img src={teamMember_3} alt="Team Member 3" className={styles.teamImage} />
              <div className={styles.teamInfo}>
                <h4 className={styles.teamName}>Jenny Hobb</h4>
                <p className={styles.teamTitle}>Branch Manager</p>
              </div>
              <div className={styles.socialLinks}>
                <a href="https://facebook.com" target="_blank" className={styles.socialIcon}><i className="bi bi-facebook"></i></a>
                <a href="https://twitter.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-twitter"></i></a>
                <a href="https://youtube.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-youtube"></i></a>
                <a href="https://instagram.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-instagram"></i></a>
              </div>
            </div>

            {/* Member 4 */}
            <div className={styles.teamCard}>
              <img src={teamMember_4} alt="Team Member 4" className={styles.teamImage} />
              <div className={styles.teamInfo}>
                <h4 className={styles.teamName}>Johny Smith</h4>
                <p className={styles.teamTitle}>Guitar Specialist</p>
              </div>
              <div className={styles.socialLinks}>
                <a href="https://facebook.com" target="_blank" className={styles.socialIcon}><i className="bi bi-facebook"></i></a>
                <a href="https://twitter.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-twitter"></i></a>
                <a href="https://youtube.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-youtube"></i></a>
                <a href="https://instagram.com"   target="_blank" className={styles.socialIcon}><i className="bi bi-instagram"></i></a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default About;