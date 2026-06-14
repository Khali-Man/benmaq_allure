import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Lock, CreditCard, CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../data/products'

// ─── Smart card number formatter ───────────────────────────
function formatCardNumber(value) {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}
function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) return digits.slice(0, 2) + ' / ' + digits.slice(2)
  return digits
}
function formatCVV(value) {
  return value.replace(/\D/g, '').slice(0, 4)
}
function getCardType(number) {
  const n = number.replace(/\s/g, '')
  if (/^4/.test(n)) return 'visa'
  if (/^5[1-5]/.test(n)) return 'mastercard'
  if (/^3[47]/.test(n)) return 'amex'
  return null
}

// ─── Field ──────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-[11px] tracking-[1.5px] uppercase text-text-light mb-2">{label}</label>
      {children}
      {error && <p className="text-red-400 text-[11px] mt-1">{error}</p>}
    </div>
  )
}

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', state: 'Lagos', city: '',
    cardNumber: '', expiry: '', cvv: '', nameOnCard: '',
    coupon: '',
  })
  const [errors, setErrors] = useState({})
  const [couponApplied, setCouponApplied] = useState(false)
  const [placing, setPlacing]             = useState(false)
  const [orderPlaced, setOrderPlaced]     = useState(false)
  const [orderRef]                        = useState(() => 'BNQ-' + Math.random().toString(36).slice(2, 8).toUpperCase())
  const [orderSnapshot, setOrderSnapshot] = useState(null) // saved before cart is cleared

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleCardNumber = (e) => {
    setForm(p => ({ ...p, cardNumber: formatCardNumber(e.target.value) }))
  }
  const handleExpiry = (e) => {
    setForm(p => ({ ...p, expiry: formatExpiry(e.target.value) }))
  }
  const handleCVV = (e) => {
    setForm(p => ({ ...p, cvv: formatCVV(e.target.value) }))
  }

  const cardType = getCardType(form.cardNumber)

  const deliveryFee = 2500
  const discount    = couponApplied ? Math.round(cartTotal * 0.1) : 0
  const total       = cartTotal + deliveryFee - discount

  const handleCoupon = () => {
    if (form.coupon.toUpperCase() === 'BENMAQ10') {
      setCouponApplied(true)
      showToast('10% discount applied! 🎉')
    } else {
      showToast('Invalid coupon code')
    }
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim())  e.firstName  = 'Required'
    if (!form.lastName.trim())   e.lastName   = 'Required'
    if (!form.email.trim())      e.email      = 'Required'
    if (!form.phone.trim())      e.phone      = 'Required'
    if (!form.address.trim())    e.address    = 'Required'
    const rawCard = form.cardNumber.replace(/\s/g, '')
    if (rawCard.length < 16)     e.cardNumber = 'Enter a valid 16-digit card number'
    const expiryDigits = form.expiry.replace(/\D/g,'')
    if (expiryDigits.length < 4) e.expiry     = 'Enter valid expiry (MM/YY)'
    if (form.cvv.length < 3)     e.cvv        = 'Enter valid CVV'
    if (!form.nameOnCard.trim()) e.nameOnCard = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setPlacing(true)
    await new Promise(r => setTimeout(r, 2000))
    setPlacing(false)
    // Snapshot all values BEFORE clearing the cart
    setOrderSnapshot({ cartTotal, discount, deliveryFee, total, items: [...cart] })
    setOrderPlaced(true)
    clearCart()
  }

  // ─── Order Confirmation ──────────────────────────────────
  if (orderPlaced && orderSnapshot) {
    const s = orderSnapshot
    return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-lg w-full"
      >
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 14, delay: 0.1 }}
          className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle size={36} className="text-near-black" />
        </motion.div>

        <h1 className="font-serif text-4xl text-dark-brown font-light mb-3">Order Confirmed!</h1>
        <p className="text-text-light text-[15px] leading-relaxed mb-8">
          Thank you for shopping with Benmaq Allure. Your pieces are being carefully packaged with love.
        </p>

          <div className="bg-cream p-7 mb-8 text-left space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-warm-beige">
            <span className="text-[11px] tracking-[2px] uppercase text-text-light">Order Reference</span>
            <span className="font-mono text-dark-brown font-semibold tracking-wider">{orderRef}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-[11px] tracking-[2px] uppercase text-text-light">Items ({s.items.reduce((n,i) => n+i.qty, 0)})</span>
            <span className="text-dark-brown">{formatPrice(s.cartTotal)}</span>
          </div>
          {s.discount > 0 && (
            <div className="flex justify-between items-center py-2">
              <span className="text-[11px] tracking-[2px] uppercase text-green-600">Discount (10%)</span>
              <span className="text-green-600">− {formatPrice(s.discount)}</span>
            </div>
          )}
          <div className="flex justify-between items-center py-2">
            <span className="text-[11px] tracking-[2px] uppercase text-text-light">Delivery</span>
            <span className="text-dark-brown">{formatPrice(s.deliveryFee)}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-warm-beige">
            <span className="font-serif text-xl text-dark-brown">Total Paid</span>
            <span className="font-serif text-2xl text-gold font-semibold">{formatPrice(s.total)}</span>
          </div>
          <p className="text-text-light text-[12px] pt-2">
            Confirmation sent to <span className="text-dark-brown">{form.email || 'your email'}</span>
          </p>
        </div>

        <p className="text-text-light text-[13px] mb-8">
          Lagos orders: <strong className="text-dark-brown">1-2 business days</strong> · Nationwide: <strong className="text-dark-brown">3-5 business days</strong>
        </p>

        <button
          onClick={() => navigate('/')}
          className="btn-luxury bg-near-black text-gold px-12 py-4 hover:bg-gold hover:text-near-black"
        >
          Continue Shopping
        </button>
      </motion.div>
    </div>
  )
  }

  // ─── Checkout Form ───────────────────────────────────────
  return (
    <>
      <div className="bg-near-black py-16 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="block text-[10px] tracking-[4px] uppercase text-gold font-medium mb-3">Secure Checkout</span>
          <h1 className="font-serif text-white font-light text-5xl">
            Complete Your <em className="italic text-gold">Order</em>
          </h1>
        </motion.div>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-14">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-dark-brown mb-4">Your bag is empty</p>
            <Link to="/shop" className="btn-luxury inline-block bg-near-black text-gold px-8 py-4">Shop Now</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">

              {/* ── LEFT: Form ── */}
              <div className="space-y-8">

                {/* Shipping */}
                <div>
                  <h2 className="font-serif text-2xl text-dark-brown mb-6 pb-3 border-b border-warm-beige">Shipping Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <Field label="First Name" error={errors.firstName}>
                      <input value={form.firstName} onChange={set('firstName')}
                        placeholder="Adaeze"
                        className={`w-full border ${errors.firstName ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors`} />
                    </Field>
                    <Field label="Last Name" error={errors.lastName}>
                      <input value={form.lastName} onChange={set('lastName')}
                        placeholder="Okonkwo"
                        className={`w-full border ${errors.lastName ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors`} />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <Field label="Email Address" error={errors.email}>
                      <input type="email" value={form.email} onChange={set('email')}
                        placeholder="adaeze@example.com"
                        className={`w-full border ${errors.email ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors`} />
                    </Field>
                    <Field label="Phone Number" error={errors.phone}>
                      <input type="tel" value={form.phone} onChange={set('phone')}
                        placeholder="+234 801 234 5678"
                        className={`w-full border ${errors.phone ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors`} />
                    </Field>
                  </div>
                  <div className="mb-4">
                    <Field label="Delivery Address" error={errors.address}>
                      <input value={form.address} onChange={set('address')}
                        placeholder="5 Victoria Island, Lagos"
                        className={`w-full border ${errors.address ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors`} />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="State">
                      <input value={form.state} onChange={set('state')} placeholder="Lagos"
                        className="w-full border border-warm-beige bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors" />
                    </Field>
                    <Field label="City">
                      <input value={form.city} onChange={set('city')} placeholder="Lekki"
                        className="w-full border border-warm-beige bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors" />
                    </Field>
                  </div>
                </div>

                {/* Payment */}
                <div>
                  <h2 className="font-serif text-2xl text-dark-brown mb-6 pb-3 border-b border-warm-beige">
                    Payment Details
                  </h2>

                  {/* Card number with type indicator */}
                  <div className="mb-4">
                    <Field label="Card Number" error={errors.cardNumber}>
                      <div className="relative">
                        <input
                          value={form.cardNumber}
                          onChange={handleCardNumber}
                          placeholder="0000 0000 0000 0000"
                          inputMode="numeric"
                          maxLength={19}
                          className={`w-full border ${errors.cardNumber ? 'border-red-300' : 'border-warm-beige'} bg-white pl-4 pr-14 py-3.5 text-[15px] text-dark-brown font-mono outline-none focus:border-gold transition-colors tracking-widest`}
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {cardType === 'visa' && (
                            <span className="text-[11px] font-bold tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded">VISA</span>
                          )}
                          {cardType === 'mastercard' && (
                            <div className="flex">
                              <div className="w-5 h-5 rounded-full bg-red-500 opacity-90" />
                              <div className="w-5 h-5 rounded-full bg-yellow-400 opacity-90 -ml-2.5" />
                            </div>
                          )}
                          {cardType === 'amex' && (
                            <span className="text-[11px] font-bold tracking-widest text-green-700 bg-green-50 px-2 py-0.5 rounded">AMEX</span>
                          )}
                          {!cardType && <CreditCard size={18} className="text-text-light" />}
                        </div>
                      </div>
                    </Field>
                  </div>

                  {/* Name on card */}
                  <div className="mb-4">
                    <Field label="Name on Card" error={errors.nameOnCard}>
                      <input
                        value={form.nameOnCard}
                        onChange={set('nameOnCard')}
                        placeholder="ADAEZE OKONKWO"
                        className={`w-full border ${errors.nameOnCard ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[14px] text-dark-brown font-sans outline-none focus:border-gold transition-colors uppercase tracking-wider`}
                      />
                    </Field>
                  </div>

                  {/* Expiry + CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry Date" error={errors.expiry}>
                      <input
                        value={form.expiry}
                        onChange={handleExpiry}
                        placeholder="MM / YY"
                        inputMode="numeric"
                        maxLength={7}
                        className={`w-full border ${errors.expiry ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[15px] text-dark-brown font-mono outline-none focus:border-gold transition-colors tracking-widest`}
                      />
                    </Field>
                    <Field label="CVV" error={errors.cvv}>
                      <div className="relative">
                        <input
                          value={form.cvv}
                          onChange={handleCVV}
                          placeholder="• • •"
                          inputMode="numeric"
                          maxLength={4}
                          type="password"
                          className={`w-full border ${errors.cvv ? 'border-red-300' : 'border-warm-beige'} bg-white px-4 py-3.5 text-[15px] text-dark-brown font-mono outline-none focus:border-gold transition-colors tracking-widest`}
                        />
                      </div>
                    </Field>
                  </div>

                  <div className="flex items-center gap-2 mt-5 text-[12px] text-text-light bg-ivory px-4 py-3">
                    <Lock size={13} className="text-gold flex-shrink-0" />
                    <span>Your payment details are encrypted with 256-bit SSL. We never store your card information.</span>
                  </div>
                </div>
              </div>

              {/* ── RIGHT: Order Summary ── */}
              <div>
                <div className="bg-cream p-7 sticky top-24">
                  <h3 className="font-serif text-2xl text-dark-brown mb-6">Order Summary</h3>

                  {/* Items */}
                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-1">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-3 items-center">
                        <img src={item.img} alt={item.name} className="w-14 h-14 object-cover bg-warm-beige flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] text-dark-brown font-medium leading-snug truncate">{item.name}</p>
                          <p className="text-[11px] text-text-light">Qty: {item.qty}</p>
                        </div>
                        <p className="text-[13px] text-gold font-semibold whitespace-nowrap">{formatPrice(item.price * item.qty)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-warm-beige pt-5 mb-5">
                    {/* Coupon */}
                    <div className="flex gap-2 mb-5">
                      <input
                        type="text" placeholder="Coupon code"
                        value={form.coupon} onChange={set('coupon')}
                        disabled={couponApplied}
                        className="flex-1 border border-warm-beige bg-white px-3 py-2.5 text-[13px] font-sans outline-none focus:border-gold transition-colors disabled:opacity-50"
                      />
                      <button type="button" onClick={handleCoupon} disabled={couponApplied}
                        className="btn-luxury bg-dark-brown text-white px-4 py-2.5 text-[10px] hover:bg-near-black disabled:opacity-50">
                        {couponApplied ? '✓' : 'Apply'}
                      </button>
                    </div>

                    {/* Totals */}
                    <div className="space-y-2.5 text-[13px]">
                      <div className="flex justify-between text-text-light">
                        <span>Subtotal ({cart.reduce((s,i) => s+i.qty, 0)} items)</span>
                        <span>{formatPrice(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between text-text-light">
                        <span>Delivery Fee</span>
                        <span>{formatPrice(deliveryFee)}</span>
                      </div>
                      {couponApplied && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount (BENMAQ10)</span>
                          <span>− {formatPrice(discount)}</span>
                        </div>
                      )}
                      <div className="border-t border-warm-beige pt-3 flex justify-between items-center">
                        <span className="font-serif text-xl text-dark-brown">Total</span>
                        <span className="font-serif text-2xl text-dark-brown">{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={placing}
                    className="btn-luxury w-full bg-near-black text-gold py-4 hover:bg-gold hover:text-near-black disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {placing ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Processing…
                      </>
                    ) : (
                      <>Place Order · {formatPrice(total)}</>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 mt-4 text-[11px] text-text-light">
                    <Shield size={12} className="text-gold" />
                    <span>Secured by Paystack & Flutterwave</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </>
  )
}
