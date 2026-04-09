import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./component/Navbar"
import Home from "./pages/Home/Home.jsx"
import Shop from "./pages/Shop/Shop.jsx"
import ProductDetails from "./pages/ProductDetails/ProductDetails.jsx"
import About from "./pages/About/About.jsx"
import Cart from "./pages/Cart/Cart.jsx"
import Footer from './component/Footer/Footer.jsx'
import { CartProvider } from "./context/CartContext.jsx"
import { WishlistProvider } from "./context/WishlistContext.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"
import Wishlist from "./pages/Wishlist/Wishlist.jsx"

function App() {

  return (
    <>
    <AuthProvider>
    <CartProvider>
    <WishlistProvider>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="/productDetails/:id" element={<ProductDetails/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </WishlistProvider>
    </CartProvider>
    </AuthProvider>
    </>
  )
}

export default App
