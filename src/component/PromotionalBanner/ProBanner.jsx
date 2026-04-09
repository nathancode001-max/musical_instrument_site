import img_1 from '../../assets/promotional_banners/img_1.jpg';
import img_2 from '../../assets/promotional_banners/img_2.jpg';
import img_3 from '../../assets/promotional_banners/img_3.jpg';

import styles from './ProBanner.module.css'

import {Link} from 'react-router-dom'



function ProBanner(){

    const proImg = [img_1, img_2, img_3];


    const banners = [
        {
          img: img_1,
          title: "Save Up To 30%",
          subtitle: "On top-quality instruments & gear",
          btn: "Shop Now"
        },
        {
          img: img_2,
          title: "Sale!",
          subtitle: "Limited Time Deals",
          btn: "Explore"
        },
        {
          img: img_3,
          title: "Home Piano Experience",
          subtitle: "Craft a space that brings every note to life",
          btn: "Get Started"
        }
      ];
      


    return(<>

    <section>
     <div className="container">
       
        {/* <div className={styles.bannerWrapper}>
            {proImg.map((img, index) =>(
                <img 
                    key={index}
                    src={img}
                    alt="Promotional banners"
                     />
            ))}
        </div> */}

        <div className={styles.bannerWrapper}>
        {banners.map((item, index) => (
            <div
            key={index}
            className={styles.bannerCard}
            style={{ backgroundImage: `url(${item.img})` }}
            >
            <div className={styles.overlay}>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
               <Link to='/shop'><button>{item.btn}</button></Link>
            </div>
            </div>
        ))}
        </div>

     </div>

    </section>
    
    
    </>)

}


export default ProBanner