import { AnimatePresence, motion } from 'framer-motion'
import { useToast } from '../context/ToastContext'

export default function Toast() {
  const { toast } = useToast()

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[999] bg-near-black text-gold px-7 py-3.5 text-[11px] tracking-[2px] uppercase font-semibold font-sans shadow-2xl whitespace-nowrap pointer-events-none"
        >
          {toast.msg}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
