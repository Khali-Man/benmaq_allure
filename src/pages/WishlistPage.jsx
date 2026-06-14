import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { products, formatPrice } from '../data/products'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCart()
  const { showToast } = useToast()

  const wishlistItems = products.filter(p => wishlist.has(p.id))

  const handleAddToCart = (product) => {
    addToCart(product)
    showToast(`${product.name} added to bag`)
  }

  const handleRemove = (product) => {
    toggleWishlist(product.id)
    showToast(`${product.name} removed from wishlist`)
  }

  return (
    <>
      <div className="bg-near-black py-20 lg:py-24 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">Your Saved Pieces</span>
          <h1 className="font-serif text-white font-light" style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>
            My <em className="italic text-gold">Wishlist</em>
          </h1>
          <p className="text-white/40 text-[13px] mt-3">{wishlistItems.length} {wishlistItems.length === 1 ? 'piece' : 'pieces'} saved</p>
        </motion.div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center py-28"
          >
            <Heart size={60} strokeWidth={0.8} className="text-warm-beige mx-auto mb-6" />
            <h2 className="font-serif text-3xl text-dark-brown mb-3 font-light">Nothing saved yet</h2>
            <p className="text-text-light text-[15px] mb-10 max-w-sm mx-auto">
              Browse our collection and tap the heart icon on any piece you love.
            </p>
            <Link
              to="/shop"
              className="btn-luxury inline-block bg-near-black text-gold px-10 py-4 hover:bg-gold hover:text-near-black"
            >
              Explore the Collection
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-7">
              <AnimatePresence>
                {wishlistItems.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.04 }}
                    className="group bg-white hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(92,61,30,0.1)] transition-all duration-300"
                  >
                    <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-square bg-warm-beige">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <button
                        onClick={(e) => { e.preventDefault(); handleRemove(product) }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-400 hover:text-red-600 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </Link>
                    <div className="p-5">
                      <h3 className="font-serif text-[16px] text-dark-brown mb-1">{product.name}</h3>
                      <p className="text-gold text-sm font-semibold mb-4">{formatPrice(product.price)}</p>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="btn-luxury w-full flex items-center justify-center gap-2 bg-near-black text-gold py-3 text-[10px] hover:bg-gold hover:text-near-black transition-all duration-300"
                      >
                        <ShoppingBag size={13} />
                        Add to Bag
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {wishlistItems.length > 0 && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => { wishlistItems.forEach(p => addToCart(p)); showToast('All wishlist items added to bag!') }}
                  className="btn-luxury inline-flex items-center gap-2 bg-near-black text-gold px-10 py-4 hover:bg-gold hover:text-near-black"
                >
                  <ShoppingBag size={15} />
                  Add All to Bag
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
