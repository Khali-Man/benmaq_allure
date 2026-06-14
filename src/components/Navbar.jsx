import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingBag, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { megaMenuData } from '../data/products'

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [megaOpen, setMegaOpen]       = useState(false)
  const [mobileShop, setMobileShop]   = useState(false)
  const { cartCount, setCartOpen, wishlist } = useCart()
  const navigate                      = useNavigate()
  const megaTimer                     = useRef(null)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const openMega  = () => { clearTimeout(megaTimer.current); setMegaOpen(true) }
  const closeMega = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 120) }

  return (
    <>
      {/* Announcement Bar */}
      <div className="relative overflow-hidden shimmer-bar bg-near-black text-center py-2.5 px-4">
        <p className="text-[11px] tracking-[2px] uppercase font-medium text-gold-light">
          ✦ &nbsp; Free delivery on orders over ₦30,000 &nbsp; ✦ &nbsp; Tarnish Resistant &nbsp; ✦ &nbsp; Gift Ready Packaging &nbsp; ✦
        </p>
      </div>

      {/* Main Nav */}
      <nav className={`sticky top-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-ivory/95 backdrop-blur-xl shadow-[0_4px_40px_rgba(92,61,30,0.08)]' : 'bg-ivory/92 backdrop-blur-xl'} border-b border-gold/20`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[84px] flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={() => setMobileOpen(false)} className="flex-shrink-0 z-10">
            <img src="/logo.png" alt="Benmaq Allure" className="h-16 w-auto transition-transform duration-300 hover:scale-105" />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-9 list-none">
            <li>
              <Link to="/" className="relative text-[11px] tracking-[2px] uppercase font-medium text-dark-brown hover:text-gold transition-colors duration-300 group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>

            {/* Shop with Mega Menu */}
            <li
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
            >
              <button className="flex items-center gap-1 text-[11px] tracking-[2px] uppercase font-medium text-dark-brown hover:text-gold transition-colors duration-300 group">
                Shop
                <ChevronDown size={12} className={`transition-transform duration-300 ${megaOpen ? 'rotate-180 text-gold' : ''}`} />
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </button>

              {/* Mega Menu Panel */}
              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22 }}
                    onMouseEnter={openMega}
                    onMouseLeave={closeMega}
                    className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-[640px] bg-white shadow-[0_20px_60px_rgba(26,17,8,0.14)] border border-warm-beige z-[200]"
                  >
                    {/* Gold top accent */}
                    <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />

                    <div className="grid grid-cols-3 gap-0 p-8">
                      {megaMenuData.map((col, ci) => (
                        <div key={ci} className={ci < megaMenuData.length - 1 ? 'border-r border-warm-beige pr-8 mr-8' : ''}>
                          <p className="text-[9px] tracking-[3px] uppercase text-gold font-semibold mb-5">{col.heading}</p>
                          <ul className="space-y-3">
                            {col.links.map(link => (
                              <li key={link.label}>
                                <Link
                                  to={link.to}
                                  onClick={() => setMegaOpen(false)}
                                  className="text-[13px] text-text-body hover:text-gold hover:translate-x-1 transition-all duration-200 inline-block font-light"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Bottom promo strip */}
                    <div className="border-t border-warm-beige px-8 py-4 bg-ivory flex items-center justify-between">
                      <p className="text-[11px] text-text-light font-light italic font-serif">213 pieces curated with love · Lagos, Nigeria</p>
                      <Link
                        to="/shop"
                        onClick={() => setMegaOpen(false)}
                        className="text-[10px] tracking-[2px] uppercase text-gold border-b border-gold hover:text-dark-brown hover:border-dark-brown transition-colors"
                      >
                        View All →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {[{ label: 'Our Story', to: '/our-story' }, { label: 'Gift', to: '/gift' }].map(item => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="relative text-[11px] tracking-[2px] uppercase font-medium text-dark-brown hover:text-gold transition-colors duration-300 group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/shop')} className="hidden md:flex p-1.5 text-dark-brown hover:text-gold transition-colors duration-300">
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button onClick={() => navigate('/wishlist')} className="hidden md:flex relative p-1.5 text-dark-brown hover:text-gold transition-colors duration-300">
              <Heart size={18} strokeWidth={1.5} fill={wishlist.size > 0 ? '#C9A84C' : 'none'} className={wishlist.size > 0 ? 'text-gold' : ''} />
              {wishlist.size > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-near-black w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold leading-none">
                  {wishlist.size}
                </span>
              )}
            </button>
            <button onClick={() => setCartOpen(true)} className="relative p-1.5 text-dark-brown hover:text-gold transition-colors duration-300">
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gold text-near-black w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold leading-none"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="lg:hidden p-1.5 text-dark-brown flex flex-col gap-[5px] items-end"
              aria-label="Menu"
            >
              <span className={`block h-[1.5px] bg-dark-brown transition-all duration-300 ${mobileOpen ? 'w-6 rotate-45 translate-y-[6.5px]' : 'w-6'}`} />
              <span className={`block h-[1.5px] bg-dark-brown transition-all duration-300 ${mobileOpen ? 'opacity-0 w-6' : 'w-4'}`} />
              <span className={`block h-[1.5px] bg-dark-brown transition-all duration-300 ${mobileOpen ? 'w-6 -rotate-45 -translate-y-[6.5px]' : 'w-6'}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-near-black/60 z-[200]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed inset-y-0 left-0 w-[85vw] max-w-sm bg-ivory z-[201] flex flex-col overflow-y-auto"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between px-8 py-6 border-b border-warm-beige">
                <img src="/logo.png" alt="Benmaq Allure" className="h-14 w-auto" />
                <button onClick={() => setMobileOpen(false)} className="text-dark-brown">
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex flex-col px-8 py-8 flex-1">
                {/* Home */}
                <Link to="/" onClick={() => setMobileOpen(false)}
                  className="font-serif text-3xl font-light text-dark-brown hover:text-gold transition-colors py-3 border-b border-warm-beige/60">
                  Home
                </Link>

                {/* Shop accordion */}
                <button
                  onClick={() => setMobileShop(s => !s)}
                  className="flex items-center justify-between w-full font-serif text-3xl font-light text-dark-brown hover:text-gold transition-colors py-3 border-b border-warm-beige/60"
                >
                  Shop
                  <ChevronDown size={18} className={`transition-transform ${mobileShop ? 'rotate-180 text-gold' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileShop && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 py-4 space-y-0">
                        {megaMenuData.map(col => (
                          <div key={col.heading} className="mb-5">
                            <p className="text-[9px] tracking-[3px] uppercase text-gold font-semibold mb-3">{col.heading}</p>
                            {col.links.map(link => (
                              <Link
                                key={link.label}
                                to={link.to}
                                onClick={() => { setMobileOpen(false); setMobileShop(false) }}
                                className="block text-[14px] text-text-body hover:text-gold py-2 font-light transition-colors"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {[{ label: 'Our Story', to: '/our-story' }, { label: 'Gift', to: '/gift' }].map(item => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => { setMobileOpen(false) }}
                    className="font-serif text-3xl font-light text-dark-brown hover:text-gold transition-colors py-3 border-b border-warm-beige/60"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="px-8 pb-10 pt-4 border-t border-warm-beige">
                <p className="text-[10px] tracking-[2px] uppercase text-text-light mb-1">Lagos · Nigeria</p>
                <p className="font-serif text-lg text-dark-brown italic">Timeless Allure. Effortless Confidence.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
