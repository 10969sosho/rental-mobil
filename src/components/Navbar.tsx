import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { BRAND, NAV_LINKS, scrollToId, waLink } from '../data'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gradient-to-r from-brand via-teal-500 to-amber-400"
      />
      <div
        className={`transition-all duration-500 ${
          solid
            ? 'border-b border-line bg-white/85 backdrop-blur-xl shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)]'
            : 'border-b border-transparent bg-white/40 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5">
          <button onClick={() => go('beranda')} className="group flex items-center gap-3 text-left">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-sm font-semibold tracking-tight text-white transition group-hover:bg-brand">
              STP
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[13px] font-semibold tracking-[0.14em] text-ink">
                STP RENT A CAR
              </span>
              <span className="block text-[9px] tracking-[0.28em] text-brand uppercase">
                Pariwisata Indonesia
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="relative text-[13px] font-medium text-mute transition hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:after:w-full"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${BRAND.phone}`}
              className="hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-mute transition hover:border-brand hover:text-brand md:flex"
            >
              <Phone size={13} /> {BRAND.phone}
            </a>
            <a
              href={waLink('Halo STP RENT A CAR, saya ingin bertanya tentang sewa mobil.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_-12px_rgba(5,150,105,0.9)] transition hover:bg-brand-deep"
            >
              Booking WA
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink lg:hidden"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          className="overflow-hidden border-t border-line lg:hidden"
        >
          <div className="flex flex-col px-5 py-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="border-b border-line py-3 text-left text-sm font-medium text-body last:border-0"
              >
                {l.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  )
}
