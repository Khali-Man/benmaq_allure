import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const values = [
  { title: 'Curated With Love',     desc: 'Every single piece in our collection is hand-picked by our founder. If it doesn\'t meet our standard of beauty and quality, it doesn\'t make the cut.', icon: '🤍' },
  { title: 'Made to Last',          desc: 'We only carry tarnish-resistant pieces. Because luxury shouldn\'t fade — just like the confidence it gives you.', icon: '✨' },
  { title: 'Accessible Luxury',     desc: 'Fine jewelry energy, without the fine jewelry price tag. We believe every woman deserves to feel expensive.', icon: '👑' },
  { title: 'Gift-Ready Always',     desc: 'Every order ships in our signature box, tissue-wrapped and ready to give. Because the unboxing is part of the gift.', icon: '🎁' },
]

const timeline = [
  { year: '2020', title: 'The Beginning', desc: 'Benmaq Allure was born in Lagos from a simple desire — to make luxury jewelry accessible to the modern Nigerian woman. Our founder started with a small curated collection and a big dream.' },
  { year: '2021', title: 'Growing the Collection', desc: 'We expanded to rings, necklaces, earrings and bangles — each piece tested personally before listing. Our community started growing on Instagram and TikTok.' },
  { year: '2022', title: 'Gift Sets Launch', desc: 'We introduced our signature Gift Sets — beautifully packaged jewelry bundles that quickly became our most-loved products. The Tiana and Luna sets sold out within days.' },
  { year: '2023', title: 'Nationwide Reach', desc: 'What started in Lagos now ships to every state in Nigeria. Over 5,000 happy customers and counting — each one wearing a piece of our love.' },
  { year: '2024', title: '213 Pieces & Counting', desc: 'Today, Benmaq Allure carries 213 curated pieces across jewelry, accessories, scarves and more. We\'re just getting started.' },
]

export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-near-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.1)_0%,transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-28 lg:py-40 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">Est. Lagos, 2020</span>
            <h1 className="font-serif text-white font-light leading-tight mb-6" style={{ fontSize: 'clamp(44px, 7vw, 88px)' }}>
              Our <em className="italic text-gold">Story</em>
            </h1>
            <p className="text-white/55 text-[16px] leading-relaxed font-light max-w-xl mx-auto">
              We didn't set out to sell jewelry. We set out to make women feel something — 
              confidence, elegance, that quiet power you get when you're wearing the right piece.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Brand Statement */}
      <section className="py-24 bg-ivory">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">Who We Are</span>
              <h2 className="font-serif text-dark-brown font-light mb-6" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
                Jewelry is not just<br /><em className="italic text-gold">decoration.</em>
              </h2>
              <p className="text-text-light text-[15px] leading-relaxed font-light mb-5">
                At Benmaq Allure, we believe a piece of jewelry is a statement. It's how you walk into a room. 
                It's what you wear on your biggest day and your most ordinary Tuesday. It's the gift you give 
                someone when words aren't enough.
              </p>
              <p className="text-text-light text-[15px] leading-relaxed font-light mb-5">
                We are a Lagos-based jewelry and accessories brand, founded on the belief that luxury should 
                not be out of reach. Every piece in our collection is personally curated — held, tested, 
                worn — before it ever reaches your hands.
              </p>
              <p className="text-text-light text-[15px] leading-relaxed font-light">
                <span className="text-dark-brown font-medium">Timeless Allure. Effortless Confidence.</span> That's not just a tagline. It's a promise we make with every order.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative"
            >
              {/* Decorative collage using real product images */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/051bc18bb77f78729c2a14c2fed941ea598d0022.jpeg',
                  'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/34296a92f3aeb5e5ffc2b9c69bcc915e8496c107.jpeg',
                  'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/7ed3c9d599b7d584d83a107a1d5895da020dc7b8.jpeg',
                  'https://dodptt9f4zk9h.cloudfront.net/stores/237650/products/6257c87e7721cc267cdb370cde4f17eb3eda78f5.jpeg',
                ].map((src, i) => (
                  <div key={i} className={`overflow-hidden bg-warm-beige ${i === 0 ? 'row-span-2' : ''} aspect-square`}>
                    <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                ))}
              </div>
              {/* Gold accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/30 -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-cream">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">What We Stand For</span>
            <h2 className="font-serif text-dark-brown font-light" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
              The <em className="italic text-gold">Benmaq</em> Way
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white p-8 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(92,61,30,0.08)] transition-all duration-300"
              >
                <span className="text-4xl block mb-5">{v.icon}</span>
                <h3 className="font-serif text-xl text-dark-brown mb-3 font-normal">{v.title}</h3>
                <p className="text-text-light text-[13px] leading-relaxed font-light">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-near-black">
        <div className="max-w-[900px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">Our Journey</span>
            <h2 className="font-serif text-white font-light" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>
              How We <em className="italic text-gold">Got Here</em>
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[28px] sm:left-1/2 top-0 bottom-0 w-px bg-gold/20" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className={`relative flex gap-8 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-start sm:items-center`}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-16 sm:pl-0 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:text-left'}`}>
                    <span className="text-[10px] tracking-[3px] uppercase text-gold font-semibold block mb-2">{item.year}</span>
                    <h3 className="font-serif text-white text-xl font-normal mb-2">{item.title}</h3>
                    <p className="text-white/45 text-[13px] leading-relaxed font-light">{item.desc}</p>
                  </div>
                  {/* Dot */}
                  <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 w-5 h-5 bg-gold rounded-full border-4 border-near-black flex-shrink-0 mt-1 sm:mt-0" />
                  {/* Empty side */}
                  <div className="hidden sm:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-ivory text-center px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-5">Ready to Find Yours?</span>
          <h2 className="font-serif text-dark-brown font-light mb-6" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
            Wear the <em className="italic text-gold">Story</em>
          </h2>
          <p className="text-text-light text-[15px] font-light max-w-md mx-auto mb-10">
            213 pieces, each curated with intention. One of them is yours.
          </p>
          <Link to="/shop" className="btn-luxury inline-block bg-near-black text-gold px-12 py-4 hover:bg-gold hover:text-near-black">
            Shop the Collection
          </Link>
        </motion.div>
      </section>
    </>
  )
}
