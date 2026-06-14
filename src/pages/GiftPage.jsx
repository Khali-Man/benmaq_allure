import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../data/products'
import { ShoppingBag, Gift, Package, MessageSquare, Truck } from 'lucide-react'

const giftProducts = [
  {
    id: 101, name: 'Tiana Gift Set',  price: 65000,
    img: 'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/eff54bc21caeaa475c7bf7104cccfdf06f989f4e.jpeg',
    desc: 'A curated set of our most-loved pieces — necklace, earrings & ring — packaged in our signature luxury box. The perfect gift for the woman who deserves everything.',
    includes: ['Premium Necklace', 'Matching Earrings', 'Statement Ring', 'Signature Gift Box'],
    badge: 'Most Gifted',
  },
  {
    id: 102, name: 'Onyx Gift Set',   price: 65000,
    img: 'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/0b9a4ed2d18c6b2c57642b6f136aac6fb3252483.jpeg',
    desc: 'Bold, sophisticated and impossibly elegant. The Onyx Gift Set is for the woman who commands attention without saying a word.',
    includes: ['Onyx Statement Necklace', 'Drop Earrings', 'Cuff Bangle', 'Luxury Gift Packaging'],
    badge: 'Bestseller',
  },
  {
    id: 103, name: 'Luna Gift Set',   price: 65000,
    img: 'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/dc4ac60c907045179c37e6f12aafaf1c8c3dfd30.jpeg',
    desc: 'Soft, romantic and dreamy. The Luna Gift Set captures everything beautiful about wearing jewelry — made for birthdays, anniversaries and every day in between.',
    includes: ['Delicate Necklace', 'Pearl Stud Earrings', 'Stackable Ring', 'Gift Box & Message Card'],
    badge: 'Fan Favourite',
  },
  {
    id: 104, name: 'Romeo Gift Set',  price: 45000,
    img: 'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/1ecd56cd45c1bbc9b924e595b4789702f4593322.jpeg',
    desc: 'Timeless, refined and utterly romantic. The Romeo Gift Set is the one you give when you want them to know they are truly loved.',
    includes: ['Chain Necklace', 'Stud Earrings', 'Signature Gift Box'],
    badge: 'Great Value',
  },
]

const giftFeatures = [
  { icon: <Package size={28} />,      title: 'Signature Gift Box',     desc: 'Every set arrives in our premium branded box — no extra wrapping needed.' },
  { icon: <MessageSquare size={28} />, title: 'Personal Message Card',  desc: 'Add a handwritten-style message card with your personal note.' },
  { icon: <Gift size={28} />,         title: 'Luxury Tissue Wrapping',  desc: 'Layers of tissue, ribbon and care — the unboxing IS the experience.' },
  { icon: <Truck size={28} />,        title: 'Express Delivery',        desc: 'Need it fast? We offer same-day delivery within Lagos.' },
]

function GiftProductCard({ product }) {
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const handleAdd = () => {
    addToCart(product)
    showToast(`${product.name} added to bag ✨`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white overflow-hidden hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(92,61,30,0.13)] transition-all duration-400"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-warm-beige">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 bg-gold text-near-black text-[9px] tracking-[1.5px] uppercase font-bold px-3 py-1.5">
            {product.badge}
          </span>
        )}
        {/* Gift ribbon overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-near-black/60 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white/80 text-[11px] tracking-[1px] font-light">Arrives beautifully gift-wrapped ✨</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <h3 className="font-serif text-2xl text-dark-brown font-normal mb-2">{product.name}</h3>
        <p className="text-gold text-xl font-semibold mb-4">{formatPrice(product.price)}</p>
        <p className="text-text-light text-[13px] leading-relaxed font-light mb-6">{product.desc}</p>

        {/* What's included */}
        <div className="mb-6">
          <p className="text-[10px] tracking-[2px] uppercase text-gold font-semibold mb-3">What's Inside</p>
          <ul className="space-y-1.5">
            {product.includes.map(item => (
              <li key={item} className="flex items-center gap-2 text-[13px] text-text-body">
                <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleAdd}
          className="btn-luxury w-full flex items-center justify-center gap-2 bg-near-black text-gold py-4 hover:bg-gold hover:text-near-black transition-all duration-300"
        >
          <ShoppingBag size={15} />
          Add to Bag
        </button>
      </div>
    </motion.div>
  )
}

export default function GiftPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-near-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(201,168,76,0.12)_0%,transparent_70%)]" />
        {/* Decorative product images in background */}
        <div className="absolute inset-0 grid grid-cols-4 opacity-10 pointer-events-none">
          {giftProducts.map(p => (
            <img key={p.id} src={p.img} alt="" className="w-full h-full object-cover filter saturate-0" />
          ))}
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-28 lg:py-40 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">For Every Occasion</span>
            <h1 className="font-serif text-white font-light leading-tight mb-6" style={{ fontSize: 'clamp(44px, 7vw, 88px)' }}>
              Give the Gift of <em className="italic text-gold">Allure</em>
            </h1>
            <p className="text-white/55 text-[16px] leading-relaxed font-light max-w-xl mx-auto mb-10">
              Four exquisitely curated gift sets. Every one arrives wrapped, ribbon-tied and ready to make someone feel extraordinary.
            </p>
            <a
              href="#sets"
              className="btn-luxury inline-block bg-gold text-near-black px-10 py-4 hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,168,76,0.4)]"
            >
              Shop Gift Sets
            </a>
          </motion.div>
        </div>
      </div>

      {/* Gift Experience Features */}
      <section className="py-20 bg-cream">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {giftFeatures.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white p-8 text-center hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(92,61,30,0.08)] transition-all duration-300"
              >
                <div className="text-gold flex justify-center mb-4">{f.icon}</div>
                <h3 className="font-serif text-base text-dark-brown mb-2 font-normal">{f.title}</h3>
                <p className="text-text-light text-[12px] leading-relaxed font-light">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The 4 Gift Sets */}
      <section className="py-24 bg-ivory" id="sets">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">Curated Collections</span>
            <h2 className="font-serif text-dark-brown font-light mb-4" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
              Our Gift <em className="italic text-gold">Sets</em>
            </h2>
            <p className="text-text-light text-[15px] font-light max-w-md mx-auto">
              Four sets. Infinite ways to make someone feel loved.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {giftProducts.map(p => <GiftProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Gifting Guide */}
      <section className="py-24 bg-near-black">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">Not Sure Which to Choose?</span>
            <h2 className="font-serif text-white font-light mb-6" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
              Every Set Tells a <em className="italic text-gold">Story</em>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12 text-left">
              {[
                { set: 'Tiana',  for: 'Best friend',     mood: 'Bold & Beautiful' },
                { set: 'Onyx',   for: 'The boss woman',  mood: 'Powerful & Sleek' },
                { set: 'Luna',   for: 'Romantic partner',mood: 'Soft & Dreamy' },
                { set: 'Romeo',  for: 'Mum or sister',   mood: 'Classic & Timeless' },
              ].map(g => (
                <div key={g.set} className="border border-gold/20 p-5 hover:border-gold transition-colors">
                  <p className="text-gold text-[10px] tracking-[2px] uppercase font-semibold mb-2">{g.set} Set</p>
                  <p className="text-white text-[13px] mb-1 font-light">For your {g.for}</p>
                  <p className="text-white/40 text-[11px] italic font-serif">{g.mood}</p>
                </div>
              ))}
            </div>
            <Link
              to="/shop"
              className="btn-luxury inline-block bg-transparent text-gold border border-gold/40 px-10 py-4 hover:bg-gold hover:text-near-black hover:border-gold"
            >
              Browse All Collections
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
