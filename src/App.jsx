import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Toast from './components/Toast'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import OurStoryPage from './pages/OurStoryPage'
import GiftPage from './pages/GiftPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <div className="min-h-screen bg-ivory">
          <Navbar />
          <ScrollToTop />
          <CartDrawer />
          <Toast />
          <Routes>
            <Route path="/"            element={<HomePage />} />
            <Route path="/shop"        element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/checkout"    element={<CheckoutPage />} />
            <Route path="/our-story"   element={<OurStoryPage />} />
            <Route path="/gift"        element={<GiftPage />} />
            <Route path="/wishlist"    element={<WishlistPage />} />
          </Routes>
          <Footer />
        </div>
      </CartProvider>
    </ToastProvider>
  )
}
