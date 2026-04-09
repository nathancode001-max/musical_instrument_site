import React, { useEffect, useState } from "react";
import styles from "./ProductListing.module.css";

import { useLocation, useNavigate } from "react-router-dom";

import products from '../../data/product.json';

import {Link} from 'react-router-dom'


function ProductListing() {

  const location = useLocation();
  const navigate = useNavigate();

  const handleCategorySelect = (category, subCategory = null) => {
    if (subCategory) {
      // If a sub-category is picked, include both in the URL
      navigate(`/shop?category=${category}&subCategory=${subCategory}`);
    } else if (category) {
      // If only a main category is picked, filter by that only
      navigate(`/shop?category=${category}`);
    } else {
      // Clear all filters
      navigate('/shop');
    }
  };

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Extract URL
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category");
  const subCategory = queryParams.get("subCategory"); 
  
  useEffect(() => {
    //temporary variable to hold the list as we filter it
    let result = products;
  
    // 2. Filter by Category if it exists in URL
    if (category) {
      result = result.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }
  
    // 3. Filter by SubCategory if it exists in URL
    if (subCategory) {
      result = result.filter(
        (item) => item.subCategory.toLowerCase() === subCategory.toLowerCase()
      );
    }
  
    setFilteredProducts(result);
    setCurrentPage(1);
    
  }, [category, subCategory, products]); 

  const [sortOrder, setSortOrder] = useState("");
  const itemsPerPage = 6;
  
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.price - b.price;
    if (sortOrder === "highToLow") return b.price - a.price;
    return 0;
  });

  const isActive = (cat) => {
    if (!category && !cat) return styles.activeCategory;
    return category?.toLowerCase() === cat.toLowerCase() ? styles.activeCategory : "";
  };



    const isParentActive = (parent) => {
      if (!category) return false;
    
      const cat = category.toLowerCase();
    
      if (parent === "guitar") {
        return cat.includes("guitar");
      }
    
      if (parent === "keyboard") {
        return cat.includes("keyboard") || cat.includes("piano");
      }
      
      if (parent === "Drum") {
        return cat.includes("drum kit");
      }

      if (parent === "String Instruments") {
        return cat.includes("string instruments");
      }

      
      if (parent === "Wind Instruments") {
        return cat.includes("wind instruments");
      }

      
      if (parent === "Studio Equipment") {
        return cat.includes("studio equipment");
      }
      
      if (parent === "DJ Equipment") {
        return cat.includes("dj equipment");
      }

      if (parent === "Amplifiers") {
        return cat.includes("amplifiers");
      }


      return false;
    };  


    // Check if a specific Sub-category is active
    const isSubCategoryActive = (subCat) => {
      return subCategory?.toLowerCase() === subCat?.toLowerCase() ? styles.activeCategory : "";
    };

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);


  const [openMenu, setOpenMenu] = useState(null);

  return (
    <section  className={styles.shopContainer}>
      
      {/* Sidebar */}
      <aside className={styles.shopSidebar}>
        <h3>Category</h3>

        <hr />

        <h5>Instruments</h5>
        <ul >
          <li className={isActive("")} onClick={() => handleCategorySelect("")}>All Instruments</li>



          {/* Guitar li */}
          <li className={`${styles.dropdown} ${isParentActive("guitar") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "guitar" ? null : "guitar")} >
            <div style={{display:"flex", justifyContent: "space-between",}} >Guitars <i class="bi bi-arrow-down-short"></i></div>

                <ul className={`${styles.dropdownMenu} ${ openMenu === "guitar" ? styles.show : "" }`}>

                  <li onClick={(e) => {e.stopPropagation();
                    handleCategorySelect("Guitars","Acoustic Guitars");}}
                    className={isSubCategoryActive("Acoustic Guitars")}>Acoustic</li>

                  <li onClick={(e) =>{e.stopPropagation();
                    handleCategorySelect("Guitars","Electric Guitars")}}
                    className={isSubCategoryActive("Electric Guitars")}>Electric</li>

                    <li onClick={(e) =>{e.stopPropagation();
                    handleCategorySelect("Guitars","Bass Guitars")}}
                    className={isSubCategoryActive("Bass Guitars")}>Bass</li>

                    <li onClick={(e) =>{e.stopPropagation();
                    handleCategorySelect("Guitars","Folk Strings")}}
                    className={isSubCategoryActive("Folk Strings")}>Folk Strings</li>
                </ul>
          </li>


          {/*keyboard li  */}

          <li  className={`${styles.dropdown} ${isParentActive("keyboard") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "keyboard" ? null : "keyboard")} >
            <div style={{display:"flex", justifyContent: "space-between",}} >Keyboards <i class="bi bi-arrow-down-short"></i></div>

            <ul className={`${styles.dropdownMenu} ${ openMenu === "keyboard" ? styles.show : "" }`}>

                <li onClick={(e) => {e.stopPropagation();
                  handleCategorySelect("Keyboards","Digital Pianos");}}
                  className={isSubCategoryActive("Digital Pianos")}>Digital</li>

                <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Keyboards","Synthesizers")}}
                  className={isSubCategoryActive("Synthesizers")}>Synthesizers</li>

                  <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Keyboards","MIDI Controllers")}}
                  className={isSubCategoryActive("MIDI Controllers")}>MIDI Controllers</li>

                  <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Keyboards","Workstations")}}
                  className={isSubCategoryActive("Workstations")}>Workstations</li>
            </ul>
          </li>


          {/*Drum Kit li */}
          <li  className={`${styles.dropdown} ${isParentActive("Drum") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "Drum" ? null : "Drum")}>
            <div style={{display:"flex", justifyContent: "space-between",}} >Drum Kit <i class="bi bi-arrow-down-short"></i></div>

                <ul className={`${styles.dropdownMenu} ${ openMenu === "Drum" ? styles.show : "" }`}>

                    <li onClick={(e) => {e.stopPropagation();
                      handleCategorySelect("Drum Kit","Acoustic Drums");}}
                      className={isSubCategoryActive("Acoustic Drums")}>Acoustic</li>

                    <li onClick={(e) =>{e.stopPropagation();
                      handleCategorySelect("Drum Kit","Electronic Drums")}}
                      className={isSubCategoryActive("Electronic Drums")}>Electronic</li>

                      <li onClick={(e) =>{e.stopPropagation();
                      handleCategorySelect("Drum Kit","Percussion")}}
                      className={isSubCategoryActive("Percussion")}>Percussion</li>
                </ul>            
            </li>


          {/*String Instruments li */}
          <li className={`${styles.dropdown} ${isParentActive("String Instruments") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "String Instruments" ? null : "String Instruments")} >
            
            <div style={{display:"flex", justifyContent: "space-between",}} >String Instruments <i class="bi bi-arrow-down-short"></i></div>

              <ul className={`${styles.dropdownMenu} ${ openMenu === "String Instruments" ? styles.show : "" }`}>

                <li onClick={(e) => {e.stopPropagation();
                  handleCategorySelect("String Instruments","Orchestral Strings");}}
                  className={isSubCategoryActive("Orchestral Strings")}>Orchestral</li>

                <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("String Instruments","Folk Strings")}}
                  className={isSubCategoryActive("Folk Strings")}>Folk</li>
              </ul>  
          </li>



          {/*Wind Instruments li */}
          <li className={`${styles.dropdown} ${isParentActive("Wind Instruments") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "Wind Instruments" ? null : "Wind Instruments")}>
              <div style={{display:"flex", justifyContent: "space-between",}} >Wind Instruments <i class="bi bi-arrow-down-short"></i></div>

              <ul className={`${styles.dropdownMenu} ${ openMenu === "Wind Instruments" ? styles.show : "" }`}>

                <li onClick={(e) => {e.stopPropagation();
                  handleCategorySelect("Wind Instruments","Woodwinds");}}
                  className={isSubCategoryActive("Woodwinds")}>Woodwinds</li>

                <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Wind Instruments","Brass")}}
                  className={isSubCategoryActive("Brass")}>Brass</li>
                  

                  <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Wind Instruments","Harmonicas")}}
                  className={isSubCategoryActive("Harmonicas")}>Harmonicas</li>
              </ul> 
            </li>




        </ul>

        <hr />

        <h5>Equipment</h5>
        <ul>
          
          {/*Studio Equipment li */}
          <li className={`${styles.dropdown} ${isParentActive("Studio Equipment") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "Studio Equipment" ? null : "Studio Equipment")}>
              <div style={{display:"flex", justifyContent: "space-between",}} >Studio Equipment <i class="bi bi-arrow-down-short"></i></div>

              <ul className={`${styles.dropdownMenu} ${ openMenu === "Studio Equipment" ? styles.show : "" }`}>

                <li onClick={(e) => {e.stopPropagation();
                  handleCategorySelect("Studio Equipment","Microphones");}}
                  className={isSubCategoryActive("Microphones")}>Microphones</li>

                <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Studio Equipment","Audio Interfaces")}}
                  className={isSubCategoryActive("Audio Interfaces")}>Audio Interfaces</li>
                  

                  <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Studio Equipment","Controllers")}}
                  className={isSubCategoryActive("Controllers")}>Controllers</li>


                  <li onClick={(e) =>{e.stopPropagation();
                  handleCategorySelect("Studio Equipment","Studio Monitors")}}
                  className={isSubCategoryActive("Studio Monitors")}>Studio Monitors</li>
                </ul>            
            </li>

          {/*DJ Equipment li */}
          <li  className={`${styles.dropdown} ${isParentActive("DJ Equipment") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "DJ Equipment" ? null : "DJ Equipment")}>
             <div style={{display:"flex", justifyContent: "space-between",}} >DJ Equipment <i class="bi bi-arrow-down-short"></i></div>
             
              <ul className={`${styles.dropdownMenu} ${ openMenu === "DJ Equipment" ? styles.show : "" }`}>

                    <li onClick={(e) => {e.stopPropagation();
                      handleCategorySelect("DJ Equipment","Mixers");}}
                      className={isSubCategoryActive("Mixers")}>Mixers</li>

                    <li onClick={(e) =>{e.stopPropagation();
                      handleCategorySelect("DJ Equipment","Turntables")}}
                      className={isSubCategoryActive("Turntables")}>Turntables</li>
                      

                      <li onClick={(e) =>{e.stopPropagation();
                      handleCategorySelect("DJ Equipment","Controllers")}}
                      className={isSubCategoryActive("Controllers")}>Controllers</li>
              </ul>             
            </li>



          {/*Amplifiers li */}
          <li className={`${styles.dropdown} ${isParentActive("Amplifiers") ? styles.activeParent : "" }`} onClick={() => setOpenMenu(openMenu === "Amplifiers" ? null : "Amplifiers")}>
             <div style={{display:"flex", justifyContent: "space-between",}} >Amplifiers <i class="bi bi-arrow-down-short"></i></div>


              <ul className={`${styles.dropdownMenu} ${ openMenu === "Amplifiers" ? styles.show : "" }`}>

                  <li onClick={(e) => {e.stopPropagation();
                    handleCategorySelect("Amplifiers","Guitar Amps");}}
                    className={isSubCategoryActive("Guitar Amps")}>Guitar Amps</li>
              </ul>                
            </li>
        </ul>

        
        {/* <hr />


        <h5>Brands</h5>
        <ul>
          <li className={isActive("amplifiers")} onClick={() => handleCategorySelect("amplifiers")}>Amplifiers</li>
        </ul> */}

      </aside>

      {/* Main Content */}
      <div className={styles.shopContent}>
        
        {/* Header */}
        <div  className={styles.shopHeader}>
          <h2>Find Your Sound</h2>
          <div className={styles.searchBox}>
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              className={styles.sortSelect}
              style={{ padding: '0.6rem 1rem', borderRadius: '4px', border: 'none', backgroundColor: '#f0f0f0', outline: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}
            >
              <option value="">Sort By</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div  className={styles.productGrid}>
          {currentProducts.map((item) => (
            <div className={styles.productCard} key={item.id}>
              {/* Wishlist Button - Top Left */}
              <button className={styles.wishlistBtn} title="Add to Wishlist">
                {/* <i className="bi bi-heart"></i> */}
              </button>

              {/* Conditionally display the 'Sale' badge if an original price is present */}
              {item.originalPrice && (
                  <div className={styles.saleBadge}>Sale</div>
              )}

              {/* Vertical Stack: Image on top, Product Details below */}
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.name} className={styles.productImage} />
              </div>

              <div className={styles.productInfo}>
                {/* Category Tag */}
                <span className={styles.categoryTag}>{item.category}</span>
                
                <div className="d-flex justify-content-between align-items-start mt-2">
                  <h3 className={styles.productName}>{item.name}</h3>
                  <div className={styles.ratingBox}>
                    <i className={`bi bi-star-fill ${styles.starIcon}`}></i> <span>{item.rating?.toFixed(1) || '5.0'}</span>
                  </div>
                </div>

                <p className={styles.description}>{item.description}</p>
                
                {/* Price Section with bold current price */}
                <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>₦{(item.price / 100).toFixed(2)}</span>
                    {item.originalPrice && (
                      <span className={styles.originalPrice}>₦{(item.originalPrice / 100).toFixed(2)}</span>
                    )}
                  </div>
                  {/* <Link to="/productDetails" className={styles.addToCartBtn}>

                    <i className={`bi bi-cart-check ${styles.arrowIcon}`}></i>
                  </Link> */}
                    <button onClick={() => navigate(`/productDetails/${item.id}`)} className={styles.addToCartBtn}>
                      <i className={`bi bi-cart-check ${styles.arrowIcon}`}></i>
                    </button>                  
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div  className={styles.pagination}>
          <button 
            className={styles.pageBtn} 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Prev
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <span 
              key={page} 
              className={`${styles.pageNumber} ${currentPage === page ? styles.activePage : ""}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </span>
          ))}

          <button 
            className={styles.pageBtn} 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>

      </div>

    </section>
  );
}

export default ProductListing;