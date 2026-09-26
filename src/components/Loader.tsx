import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '../data'

export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let raf = 0
    let timer = 0
    const t0 = performance.now()
    const DUR = 2100
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DUR)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else timer = window.setTimeout(onDone, 420)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}
    >
      <div className="noise pointer-events-none absolute inset-0 opacity-[0.035]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-brand/10 blur-[110px]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center px-6 text-center"
      >
        <span className="text-[13vw] leading-none font-semibold tracking-[-0.05em] text-ink sm:text-[120px]">
          STP
        </span>
        <span className="mt-3 text-[10px] tracking-[0.5em] text-mute uppercase sm:text-xs">
          Rent A Car &amp; Pariwisata
        </span>

        <div className="mt-10 h-1.5 w-64 overflow-hidden rounded-full bg-paper-3 sm:w-96">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand via-teal-500 to-amber-400 transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 flex w-64 items-baseline justify-between sm:w-96">
          <span className="text-[10px] tracking-[0.3em] text-mute uppercase">Loading</span>
          <span className="text-2xl font-semibold text-ink tabular-nums">
            {String(pct).padStart(3, '0')}
            <span className="text-sm text-brand">%</span>
          </span>
        </div>

        <p className="mt-8 text-[11px] tracking-[0.2em] text-slate-400 uppercase">{BRAND.legal}</p>
      </motion.div>
    </motion.div>
  )
}
