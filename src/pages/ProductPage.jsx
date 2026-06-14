import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, ZoomIn, ChevronLeft, Star, Truck, RefreshCw, Shield, Gift } from 'lucide-react'
import { products, formatPrice } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === parseInt(id))
  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useCart()
  const { showToast } = useToast()
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState(false)

  useEffect(() => { setAdded(false); setQty(1) }, [id])

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="font-serif text-3xl text-dark-brown mb-4">Product not found</p>
        <Link to="/shop" className="text-gold underline">Back to Shop</Link>
      </div>
    </div>
  )

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const isWishlisted = wishlist.has(product.id)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    setAdded(true)
    showToast(`${product.name} added to bag`)
    setTimeout(() => { setAdded(false); setCartOpen(true) }, 800)
  }

  const details = [
    { label: 'Material',     value: 'Gold-plated Alloy · Tarnish Resistant' },
    { label: 'Category',     value: product.category },
    { label: 'Availability', value: 'In Stock' },
    { label: 'Packaging',    value: 'Gift-ready box included ✓' },
  ]

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-cream px-6 lg:px-10 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center gap-2 text-[11px] tracking-[1px] uppercase text-text-light">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-gold transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-gold transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-dark-brown">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="relative overflow-hidden bg-warm-beige aspect-square group cursor-zoom-in"
              onClick={() => setZoom(true)}
            >
              <motion.img
                key={product.img}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {product.badge && (
                <span className={`absolute top-5 left-5 text-[9px] tracking-[1.5px] uppercase font-bold px-3 py-1 ${
                  product.badge === 'Bestseller' ? 'bg-brown text-gold-light' :
                  product.badge === 'New' ? 'bg-gold text-near-black' :
                  product.badge === 'Luxury' ? 'bg-gradient-to-r from-gold via-gold-pale to-gold text-near-black' :
                  'bg-near-black text-gold'
                }`}>
                  {product.badge}
                </span>
              )}
              <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <ZoomIn size={16} className="text-dark-brown" />
                </div>
              </div>
            </div>

            {/* Thumbnail row — use same image for now, brand can add multiple */}
            <div className="flex gap-3 mt-4">
              {[product.img, product.img, product.img].map((img, i) => (
                <div key={i} className={`w-20 h-20 overflow-hidden bg-warm-beige cursor-pointer border-2 ${i === 0 ? 'border-gold' : 'border-transparent hover:border-gold/50'} transition-colors`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <span className="text-[10px] tracking-[3px] uppercase text-gold font-medium mb-4">{product.category}</span>
            <h1 className="font-serif text-dark-brown font-light leading-tight mb-3" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              {product.name}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-5">
              {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="#C9A84C" className="text-gold" />)}
              <span className="text-text-light text-[12px] ml-1">4.9 (128 reviews)</span>
            </div>

            <div className="text-3xl text-gold font-semibold mb-8">{formatPrice(product.price)}</div>

            <p className="text-text-light text-[14px] leading-relaxed mb-8 font-light">
              The {product.name} is a stunning piece that combines elegance with everyday wearability. Crafted with premium, tarnish-resistant materials and finished to perfection — every detail considered, every curve intentional. Part of our {product.category} collection.
            </p>

            {/* Details Table */}
            <div className="mb-8 border-t border-warm-beige">
              {details.map(d => (
                <div key={d.label} className="flex justify-between items-center py-3 border-b border-warm-beige">
                  <span className="text-[11px] tracking-[1.5px] uppercase text-text-light">{d.label}</span>
                  <span className="text-[13px] text-dark-brown font-medium">{d.value}</span>
                </div>
              ))}
            </div>

            {/* Qty + Add */}
            <div className="flex gap-3 mb-5">
              <div className="flex items-center bg-ivory border border-warm-beige">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 text-dark-brown hover:text-gold transition-colors text-lg">−</button>
                <span className="px-4 py-3 text-dark-brown font-semibold min-w-[40px] text-center">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="px-4 py-3 text-dark-brown hover:text-gold transition-colors text-lg">+</button>
              </div>
              <button
                onClick={handleAdd}
                className={`btn-luxury flex-1 flex items-center justify-center gap-2 py-4 transition-all duration-300 ${
                  added ? 'bg-brown text-gold-light' : 'bg-near-black text-gold hover:bg-gold hover:text-near-black'
                }`}
              >
                <ShoppingBag size={16} />
                {added ? '✓ Added to Bag' : 'Add to Bag'}
              </button>
              <button
                onClick={() => { toggleWishlist(product.id); showToast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ♥') }}
                className="w-14 flex items-center justify-center border border-warm-beige hover:border-gold hover:text-gold transition-all duration-300 text-text-body"
              >
                <Heart size={18} fill={isWishlisted ? '#E53935' : 'none'} className={isWishlisted ? 'text-red-500' : ''} strokeWidth={1.5} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              {[
                { icon: <Truck size={15} />, text: 'Lagos: 1-2 day delivery' },
                { icon: <Shield size={15} />, text: 'Tarnish resistant' },
                { icon: <Gift size={15} />, text: 'Gift packaging included' },
                { icon: <RefreshCw size={15} />, text: '7-day easy returns' },
              ].map(b => (
                <div key={b.text} className="flex items-center gap-2 text-[12px] text-text-light">
                  <span className="text-gold">{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="mb-10">
              <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-3">You May Also Love</span>
              <h2 className="font-serif text-dark-brown font-light text-4xl">Related <em className="italic text-gold">Pieces</em></h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      {zoom && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-near-black/90 z-[500] flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setZoom(false)}
        >
          <img src={product.img} alt={product.name} className="max-w-full max-h-full object-contain" />
        </motion.div>
      )}
    </>
  )
}
