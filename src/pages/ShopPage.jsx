import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { products, shopCategories } from '../data/products'

const SORT_OPTIONS = [
  { value: 'popular',    label: 'Popular' },
  { value: 'newest',     label: 'Newest' },
  { value: 'price-asc',  label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sort, setSort]                 = useState('popular')

  const activeCategory = searchParams.get('category') || 'All'
  const activeFilter   = searchParams.get('filter')   || ''
  const maxPrice       = searchParams.get('maxprice') ? parseInt(searchParams.get('maxprice')) : null

  const setCategory = (cat) => {
    if (cat === 'All') setSearchParams({})
    else setSearchParams({ category: cat })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const filtered = useMemo(() => {
    let list = [...products]
    if      (activeFilter === 'new')        list = list.filter(p => p.isNew)
    else if (activeFilter === 'bestseller') list = list.filter(p => p.isBestseller)
    else if (activeCategory !== 'All')      list = list.filter(p => p.category === activeCategory)
    if (maxPrice)                           list = list.filter(p => p.price <= maxPrice)
    switch (sort) {
      case 'price-asc':  return list.sort((a,b) => a.price - b.price)
      case 'price-desc': return list.sort((a,b) => b.price - a.price)
      case 'newest':     return list.sort((a,b) => (b.isNew?1:0)-(a.isNew?1:0))
      default:           return list.sort((a,b) => (b.isBestseller?1:0)-(a.isBestseller?1:0))
    }
  }, [activeCategory, activeFilter, maxPrice, sort])

  useEffect(() => { }, [])

  const pageLabel = activeFilter === 'new'        ? 'New Arrivals'
                  : activeFilter === 'bestseller' ? 'Best Sellers'
                  : maxPrice                      ? `Under ₦${maxPrice.toLocaleString()}`
                  : activeCategory !== 'All'      ? activeCategory
                  : 'All Pieces'

  return (
    <>
      {/* Header */}
      <div className="bg-near-black py-20 lg:py-28 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-4">{pageLabel}</span>
          <h1 className="font-serif text-white font-light" style={{ fontSize: 'clamp(40px, 7vw, 80px)' }}>
            The <em className="italic text-gold">Collection</em>
          </h1>
          <p className="text-white/40 text-[13px] mt-4">{filtered.length} pieces</p>
        </motion.div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12">

        {/* Filter + Sort row */}
        <div className="flex items-start lg:items-center gap-3 flex-wrap mb-10">
          {shopCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`btn-luxury px-4 py-2 border transition-all duration-200 text-[10px] ${
                (cat === 'All' && activeCategory === 'All' && !activeFilter && !maxPrice) || cat === activeCategory
                  ? 'bg-near-black text-gold border-near-black'
                  : 'bg-transparent text-text-body border-warm-beige hover:bg-near-black hover:text-gold hover:border-near-black'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-[11px] tracking-[1.5px] uppercase text-text-light hidden sm:block">Sort</span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="bg-transparent border border-warm-beige text-text-body text-[12px] font-sans px-4 py-2.5 cursor-pointer outline-none focus:border-gold transition-colors"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + activeFilter + sort + (maxPrice||'')}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7"
          >
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-28">
            <p className="font-serif text-3xl text-dark-brown mb-3">No pieces found</p>
            <p className="text-text-light text-sm">Try a different filter</p>
          </div>
        )}
      </div>
    </>
  )
}
