import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../data/products'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const { showToast } = useToast()
  const isWishlisted = wishlist.has(product.id)
  const [imgLoaded, setImgLoaded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    showToast(`${product.name} added to bag`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product.id)
    showToast(isWishlisted ? 'Removed from wishlist' : `${product.name} saved ♥`)
  }

  const badgeColors = {
    'Bestseller': 'bg-brown text-gold-light',
    'New':        'bg-gold text-near-black',
    'Premium':    'bg-near-black text-gold',
    'Luxury':     'bg-gradient-to-r from-gold via-gold-pale to-gold text-near-black',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.id}`} className="group block bg-white">
        {/* Image */}
        <div className="relative overflow-hidden bg-warm-beige aspect-square">
          {!imgLoaded && (
            <div className="absolute inset-0 bg-warm-beige animate-pulse" />
          )}
          <img
            src={product.img}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`product-img-zoom w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />

          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 text-[9px] tracking-[1.5px] uppercase font-bold px-3 py-1 ${badgeColors[product.badge] || 'bg-near-black text-gold'}`}>
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 hover:scale-110`}
          >
            <Heart
              size={15}
              strokeWidth={1.5}
              fill={isWishlisted ? '#E53935' : 'none'}
              className={isWishlisted ? 'text-red-500' : 'text-text-body'}
            />
          </button>

          {/* Quick Add */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-0 left-0 right-0 bg-near-black text-gold text-[10px] tracking-[2px] uppercase font-semibold font-sans py-3.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-gold hover:text-near-black flex items-center justify-center gap-2"
          >
            <ShoppingBag size={13} />
            Add to Bag
          </button>
        </div>

        {/* Info */}
        <div className="p-4 lg:p-5">
          <h3 className="font-serif text-[17px] font-normal text-dark-brown mb-1.5 leading-snug">
            {product.name}
          </h3>
          <p className="text-gold text-sm font-semibold tracking-wide">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
