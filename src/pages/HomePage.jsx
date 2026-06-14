import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { products, categories, formatPrice } from '../data/products'

// ---------- Hero ----------
function Hero() {
  const navigate = useNavigate()
  const heroProducts = products.filter(p => p.category !== 'Phone & Tech' && p.category !== 'Organizers').slice(0, 9)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-near-black">

      {/* Background: blurred grid of real product images */}
      <div className="absolute inset-0 grid grid-cols-3 gap-0.5 opacity-15 scale-105 rotate-[-2deg] pointer-events-none blur-[1px]">
        {heroProducts.map(p => (
          <img key={p.id} src={p.img} alt="" className="w-full h-full object-cover filter saturate-50 brightness-50" />
        ))}
      </div>

      {/* Radial overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(201,168,76,0.12)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_100%,rgba(92,61,30,0.3)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-near-black/30 via-near-black/10 to-near-black/80" />

      {/* Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gold text-[11px] tracking-[4px] uppercase font-medium mb-8"
        >
          Benmaq Allure · Lagos · Est. 2020
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="font-serif text-white font-light leading-[0.95] mb-7"
          style={{ fontSize: 'clamp(56px, 10vw, 128px)' }}
        >
          Jewelry{' '}
          <em className="italic text-gold-light">Curated</em>
          <br />With Love
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-white/55 text-[15px] tracking-wide font-light mb-12"
        >
          Luxury you can wear every day. Every piece tells a story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <button
            onClick={() => navigate('/shop')}
            className="btn-luxury bg-gold text-near-black px-10 py-4 hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,168,76,0.4)]"
          >
            Shop Collection
          </button>
          <button
            onClick={() => document.getElementById('arrivals')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-luxury bg-transparent text-white border border-white/35 px-10 py-4 hover:border-gold hover:text-gold hover:-translate-y-0.5"
          >
            New Arrivals
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35 z-10"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-gold animate-scroll-line" />
        <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 h-0.5 bg-gold rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            animation: `float-particle ${6 + Math.random() * 8}s ${Math.random() * 8}s infinite ease-in-out`,
          }}
        />
      ))}
    </div>
  )
}

// ---------- Section Wrapper ----------
function SectionHeader({ label, title, desc, children }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
      <div>
        <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-3">{label}</span>
        <h2 className="font-serif font-light text-dark-brown leading-tight mb-4" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        {desc && <p className="text-text-light text-[15px] font-light leading-relaxed max-w-md">{desc}</p>}
      </div>
      {children}
    </div>
  )
}

// ---------- Collections ----------
function Collections() {
  return (
    <section className="py-24 bg-ivory" id="collections">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionHeader
          label="Browse"
          title="Shop by <em class='italic text-gold'>Collection</em>"
          desc="Curated pieces for every occasion, every mood, every version of you."
        >
          <Link to="/shop" className="text-[11px] tracking-[2px] uppercase text-gold border-b border-gold pb-0.5 hover:text-dark-brown hover:border-dark-brown transition-colors whitespace-nowrap">
            View All
          </Link>
        </SectionHeader>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={i === 3 ? 'md:col-span-2' : ''}
            >
              <Link
                to={`/shop?category=${cat.key}`}
                className="group relative block overflow-hidden bg-cream aspect-[3/4] cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  loading="lazy"
                  className="collection-img-zoom w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/65 via-near-black/10 to-transparent group-hover:from-near-black/75 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-white text-xl font-normal mb-1">{cat.name}</h3>
                  <p className="text-gold-light text-[11px] tracking-[2px] uppercase font-medium">{cat.count}+ Pieces</p>
                  <p className="text-gold-light/70 text-[10px] tracking-[2px] uppercase mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Explore →
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Best Sellers ----------
function BestSellers() {
  const picks = products.filter(p => p.isBestseller || p.badge === 'Premium' || p.badge === 'Luxury').slice(0, 8)

  return (
    <section className="py-24 bg-cream" id="bestsellers">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionHeader
          label="Loved By Many"
          title="Best <em class='italic text-gold'>Sellers</em>"
          desc="Our most coveted pieces. The ones that sell out first."
        >
          <Link to="/shop" className="text-[11px] tracking-[2px] uppercase text-gold border-b border-gold pb-0.5 hover:text-dark-brown hover:border-dark-brown transition-colors whitespace-nowrap">
            View All
          </Link>
        </SectionHeader>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-7">
          {picks.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}

// ---------- New Arrivals Carousel ----------
function NewArrivals() {
  const newItems = products.filter(p => p.isNew || p.badge === 'New')
  const pool = newItems.length >= 12 ? newItems : [...newItems, ...products.slice(0, 20 - newItems.length)]
  const doubled = [...pool, ...pool]

  return (
    <section className="py-24 bg-ivory overflow-hidden" id="arrivals">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mb-12">
        <SectionHeader
          label="Just In"
          title="New <em class='italic text-gold'>Arrivals</em>"
          desc=""
        >
          <Link to="/shop?filter=new" className="text-[11px] tracking-[2px] uppercase text-gold border-b border-gold pb-0.5 hover:text-dark-brown hover:border-dark-brown transition-colors whitespace-nowrap">
            View All
          </Link>
        </SectionHeader>
      </div>

      <div className="flex gap-5 animate-carousel w-max">
        {doubled.map((p, i) => (
          <Link
            key={`${p.id}-${i}`}
            to={`/product/${p.id}`}
            className="group w-[260px] sm:w-[300px] flex-shrink-0 bg-white hover:-translate-y-1.5 hover:shadow-[0_16px_50px_rgba(92,61,30,0.12)] transition-all duration-300"
          >
            <div className="overflow-hidden aspect-square bg-warm-beige">
              <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover product-img-zoom" />
            </div>
            <div className="p-5">
              <h3 className="font-serif text-base text-dark-brown mb-1">{p.name}</h3>
              <p className="text-gold text-sm font-semibold">{formatPrice(p.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// ---------- Why Benmaq ----------
const whyItems = [
  {
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10"><path d="M24 4l5.3 10.7L42 16.6l-9 8.8 2.1 12.4L24 32.4l-11.1 5.4 2.1-12.4L6 16.6l12.7-1.9z"/></svg>,
    title: 'Premium Quality',
    desc: 'Every piece is carefully selected and quality-tested before reaching you.',
  },
  {
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10"><path d="M24 4C13 4 4 13 4 24s9 20 20 20 20-9 20-20S35 4 24 4z"/><path d="M24 12v12l8 4"/></svg>,
    title: 'Tarnish Resistant',
    desc: 'Our pieces are crafted to stay beautiful — even in Lagos heat and humidity.',
  },
  {
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10"><path d="M12 4h24v8l4 8v20H8V20l4-8V4z"/><path d="M18 24h12M18 32h12"/></svg>,
    title: 'Carefully Curated',
    desc: 'Not just any jewelry. Pieces curated to make you feel like the best version of yourself.',
  },
  {
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10"><path d="M8 36V20l16-12 16 12v16H8z"/><path d="M18 36V26h12v10"/></svg>,
    title: 'Fast Delivery',
    desc: 'Lagos same-day & nationwide delivery. Get your pieces fast, packed beautifully.',
  },
  {
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10"><rect x="8" y="16" width="32" height="26" rx="2"/><path d="M16 16v-4a8 8 0 0116 0v4"/><path d="M24 28v4"/><circle cx="24" cy="27" r="2"/></svg>,
    title: 'Gift Ready',
    desc: 'Beautiful packaging included. The perfect gift — for her, or for yourself.',
  },
]

function WhyBenmaq() {
  return (
    <section className="py-24 bg-near-black" id="why">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-3">Why Choose Us</span>
          <h2 className="font-serif text-white font-light" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
            The <em className="italic text-gold">Benmaq</em> Promise
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {whyItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group border border-gold/15 p-8 text-center hover:border-gold hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-gold mb-5 flex justify-center relative">{item.icon}</div>
              <h3 className="font-serif text-white text-lg font-normal mb-3 relative">{item.title}</h3>
              <p className="text-white/40 text-[13px] leading-relaxed font-light relative">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Reviews ----------
const reviews = [
  { text: 'The Pearl Allure Set is absolutely stunning. I wore it to my friend\'s wedding and got so many compliments. Packaging is so luxurious too!', author: 'Adaeze O.', location: 'Lagos, Nigeria', initial: 'A' },
  { text: 'I\'ve ordered from Benmaq three times now. The quality is unreal for the price. The rings haven\'t tarnished at all and it\'s been 6 months.', author: 'Temi A.', location: 'Abuja, Nigeria', initial: 'T' },
  { text: 'Ordered the Eclectic Charm Necklace as a birthday gift. My sister was OBSESSED. The box it came in felt so premium. Will definitely order again.', author: 'Fatima B.', location: 'Port Harcourt, Nigeria', initial: 'F' },
  { text: 'Every piece I\'ve bought has been perfect. The attention to detail and the way they\'re packaged makes it feel like a true luxury experience.', author: 'Ngozi E.', location: 'Lagos, Nigeria', initial: 'N' },
  { text: 'Bought the Starry Gold Necklace and it\'s just perfection. Fast delivery too! Came next day in the most beautiful packaging.', author: 'Amara K.', location: 'Enugu, Nigeria', initial: 'A' },
  { text: 'The rings are chef\'s kiss. I\'ve been wearing my Ring Luna every day for months and it still looks brand new. Zero tarnish.', author: 'Blessing O.', location: 'Ibadan, Nigeria', initial: 'B' },
]

function Reviews() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <SectionHeader
          label="Real Customers"
          title="They <em class='italic text-gold'>Love</em> It"
          desc=""
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white p-9 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(92,61,30,0.08)] transition-all duration-300"
            >
              <div className="text-gold text-base tracking-[3px] mb-5">★★★★★</div>
              <p className="font-serif text-lg text-dark-brown italic leading-relaxed mb-6">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-near-black font-bold text-sm">
                  {r.initial}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-dark-brown tracking-wide">{r.author}</p>
                  <p className="text-[12px] text-text-light">{r.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Gift Section ----------
function GiftSection() {
  const navigate = useNavigate()
  return (
    <section className="py-28 bg-gradient-to-br from-dark-brown via-near-black to-dark-brown relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(201,168,76,0.1)_0%,transparent_70%)]" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">For Every Occasion</span>
          <h2 className="font-serif text-white font-light mb-6" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
            Give the <em className="italic text-gold">Gift</em> of Allure
          </h2>
          <p className="text-white/55 text-[15px] leading-relaxed font-light mb-12">
            Every Benmaq piece arrives gift-wrapped in our signature packaging — ready to make someone feel extraordinary.
          </p>
          <div className="flex justify-center gap-10 sm:gap-16 mb-14 flex-wrap">
            {[
              { emoji: '🎁', label: 'Signature Gift Box' },
              { emoji: '💌', label: 'Personal Message Card' },
              { emoji: '✨', label: 'Luxury Tissue Wrapping' },
              { emoji: '🚚', label: 'Express Delivery' },
            ].map(f => (
              <div key={f.label} className="text-center">
                <span className="block text-3xl mb-3">{f.emoji}</span>
                <span className="text-gold-light/80 text-[11px] tracking-[1.5px] uppercase font-medium">{f.label}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="btn-luxury bg-gold text-near-black px-10 py-4 hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,168,76,0.35)]"
          >
            Shop Gift Ready
          </button>
        </motion.div>
      </div>
    </section>
  )
}

// ---------- Final CTA ----------
function FinalCTA() {
  const navigate = useNavigate()
  return (
    <section className="py-36 px-6 bg-ivory text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">Timeless Allure · Effortless Confidence</span>
        <h2 className="font-serif text-dark-brown font-light mb-6" style={{ fontSize: 'clamp(40px, 7vw, 86px)' }}>
          Find the Piece That<br /><em className="italic text-gold">Speaks To You</em>
        </h2>
        <p className="text-text-light text-[15px] font-light max-w-md mx-auto mb-12">
          213 pieces curated for the modern Nigerian woman. Find yours today.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => navigate('/shop')}
            className="btn-luxury bg-near-black text-gold px-12 py-4 hover:bg-gold hover:text-near-black hover:-translate-y-0.5"
          >
            Shop Now
          </button>
          <button
            onClick={() => navigate('/shop')}
            className="btn-luxury bg-transparent text-dark-brown border border-warm-beige px-12 py-4 hover:border-gold hover:text-gold hover:-translate-y-0.5"
          >
            Browse Collections
          </button>
        </div>
      </motion.div>
    </section>
  )
}

// ---------- HomePage ----------
export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <BestSellers />
      <NewArrivals />
      <WhyBenmaq />
      <Reviews />
      <GiftSection />
      <FinalCTA />
    </>
  )
}
