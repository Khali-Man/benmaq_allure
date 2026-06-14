import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, removeFromCart, updateQty } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-near-black/60 z-[300]"
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.38 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-white z-[301] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-6 border-b border-warm-beige">
              <h2 className="font-serif text-2xl font-normal text-dark-brown">
                Your Bag {cart.length > 0 && <span className="text-gold text-lg">({cart.reduce((s,i) => s+i.qty, 0)})</span>}
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-text-light hover:text-dark-brown transition-colors p-1"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <ShoppingBag size={52} strokeWidth={0.8} className="text-warm-beige mb-5" />
                  <h3 className="font-serif text-2xl text-dark-brown mb-2">Your bag is empty</h3>
                  <p className="text-text-light text-sm mb-8">Add some beautiful pieces to get started</p>
                  <button
                    onClick={() => { setCartOpen(false); navigate('/shop') }}
                    className="btn-luxury bg-near-black text-gold px-8 py-3.5"
                  >
                    Shop Collection
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-warm-beige">
                  {cart.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 py-5"
                    >
                      <Link to={`/product/${item.id}`} onClick={() => setCartOpen(false)}>
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-20 h-20 object-cover bg-warm-beige flex-shrink-0"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-base text-dark-brown leading-snug mb-1">{item.name}</h4>
                        <p className="text-gold text-sm font-semibold mb-3">{formatPrice(item.price * item.qty)}</p>
                        <div className="flex items-center gap-3 bg-ivory inline-flex px-3 py-1">
                          <button onClick={() => updateQty(item.id, -1)} className="text-text-body hover:text-gold transition-colors">
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-semibold text-dark-brown w-5 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="text-text-body hover:text-gold transition-colors">
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-text-light hover:text-red-500 transition-colors self-start pt-1"
                      >
                        <X size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-7 py-6 border-t border-warm-beige bg-ivory">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-[11px] tracking-[1.5px] uppercase text-text-light">Subtotal</span>
                  <span className="font-serif text-2xl text-dark-brown">{formatPrice(cartTotal)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="btn-luxury w-full bg-near-black text-gold py-4 mb-3 hover:bg-gold hover:text-near-black"
                >
                  Proceed to Checkout →
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="btn-luxury w-full bg-transparent text-text-light border border-warm-beige py-3.5 hover:border-gold hover:text-gold"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
