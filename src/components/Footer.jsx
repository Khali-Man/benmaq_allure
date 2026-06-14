import { Link } from 'react-router-dom'
import { Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  const shopLinks = [
    { label: 'Rings',               to: '/shop?category=Rings' },
    { label: 'Necklaces',           to: '/shop?category=Necklaces' },
    { label: 'Earrings',            to: '/shop?category=Earrings' },
    { label: 'Jewelry Sets',        to: '/shop?category=Jewelry Sets' },
    { label: 'Bangles & Bracelets', to: '/shop?category=Bangles %26 Bracelets' },
    { label: 'Accessories',         to: '/shop?category=Accessories' },
    { label: 'Scarves & Headwear',  to: '/shop?category=Scarves %26 Headwear' },
    { label: 'Organizers',          to: '/shop?category=Organizers' },
  ]

  return (
    <footer className="bg-near-black pt-20 pb-10 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 pb-16 border-b border-gold/15">

          {/* Brand */}
          <div className="lg:col-span-1">
            <img src="/logo.png" alt="Benmaq Allure" className="h-20 mb-6 filter brightness-0 invert opacity-90" />
            <p className="text-white/40 text-[13px] leading-relaxed font-light mb-8">
              Jewelry & accessories curated with love. Luxury made accessible for the modern Nigerian woman. Lagos-based, globally inspired.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/benmaqallure" target="_blank" rel="noreferrer"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-0.5">
                <Instagram size={15} strokeWidth={1.5} />
              </a>
              <a href="https://tiktok.com/@benmaqallure" target="_blank" rel="noreferrer"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-0.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/>
                </svg>
              </a>
              <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-all duration-300 hover:-translate-y-0.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[10px] tracking-[3px] uppercase text-gold font-semibold mb-6">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/40 text-[13px] font-light hover:text-gold-light transition-colors duration-300">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-[10px] tracking-[3px] uppercase text-gold font-semibold mb-6">Help</h4>
            <ul className="space-y-3">
              {['Shipping Info', 'Returns Policy', 'Track My Order', 'Size Guide', 'Contact Us', 'FAQ'].map(l => (
                <li key={l}>
                  <a href="#" className="text-white/40 text-[13px] font-light hover:text-gold-light transition-colors duration-300">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[10px] tracking-[3px] uppercase text-gold font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {['Our Story', 'Blog', 'Press', 'Wholesale'].map(l => (
                <li key={l}>
                  <a href="#" className="text-white/40 text-[13px] font-light hover:text-gold-light transition-colors duration-300">{l}</a>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-gold/10">
              <p className="text-[10px] tracking-[2px] uppercase text-gold/60 mb-2">We Accept</p>
              <div className="flex flex-wrap gap-2">
                {['Paystack', 'Flutterwave', 'Visa', 'Mastercard'].map(p => (
                  <span key={p} className="text-[10px] tracking-wide text-white/30 border border-white/10 px-2 py-1">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-white/25 text-xs">© 2024 Benmaq Allure. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-white/25 text-xs hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/25 text-xs hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
