import React from 'react';
import styles from './Brands.module.css';

import gibson from '../../assets/Brands/Gibson_logo.jpg';
import pearl from '../../assets/Brands/Pearl_logo.jpg';
import dw from '../../assets/Brands/dw_drums_logo.jpg';
import fender from '../../assets/Brands/fender_logo.jpg';
import korg from '../../assets/Brands/korg_logo.png';
import roland from '../../assets/Brands/roland_logo.jpg';
import tama from '../../assets/Brands/tama_logo.png';
import yamaha from '../../assets/Brands/yamaha_logo.png';

import ibanez from '../../assets/Brands/Ibanez_logo.png';


const Brands = () => {

    const brands = [tama, gibson, pearl, dw, fender, korg, roland, yamaha, ibanez];
  
    return (
      <section>
        <div className="container">
          <div className={styles.BrandContainer}>
            
            <div className={styles.BrandTrack}>
              {[...brands, ...brands].map((brand, index) => (
                <img
                  key={index}
                  src={brand}
                  alt=""
                  className={styles.BrandWrapper_img}
                />
              ))}
            </div>
  
          </div>
        </div>
      </section>
    );
  };


export default Brands;
