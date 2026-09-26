import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react'
import { ARMADA_SLIDES, DESTINATIONS, scrollToId } from '../data'

type Tab = 'wisata' | 'armada'

export default function Destinations() {
  const [tab, setTab] = useState<Tab>('wisata')
  const scroller = useRef<HTMLDivElement>(null)
  const items = tab === 'wisata' ? DESTINATIONS : ARMADA_SLIDES

  const slide = (dir: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 460), behavior: 'smooth' })
  }

  return (
    <section id="destinasi" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[460px] w-[460px] rounded-full bg-emerald-100 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 -bottom-32 h-[380px] w-[380px] rounded-full bg-amber-100 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill pill-gold">Explore Nusantara</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink md:text-5xl">
              Destinasi &amp; <span className="italic text-brand">Gaya Perjalanan</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex rounded-full border border-line bg-white p-1 shadow-sm">
              {(
                [
                  { id: 'wisata', label: 'Destinasi Wisata' },
                  { id: 'armada', label: 'Armada Pilihan' },
                ] as { id: Tab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    tab === t.id ? 'bg-ink text-white' : 'text-mute hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                aria-label="Sebelumnya"
                onClick={() => slide(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-mute transition hover:border-brand hover:text-brand"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                aria-label="Berikutnya"
                onClick={() => slide(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-mute transition hover:border-brand hover:text-brand"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scroller}
          className="hide-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((d, i) => (
              <motion.article
                key={tab + d.name}
                layout
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="card group w-[82vw] shrink-0 snap-start overflow-hidden sm:w-[400px]"
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[900ms] group-hover:scale-110"
                  />
                  <span className="pill absolute top-4 right-4">0{i + 1}</span>
                </div>

                <div className="flex flex-col gap-3 p-6">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.2em] text-gold uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={11} /> {d.region}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-mute">
                      <Clock size={11} /> {d.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{d.name}</h3>
                  <p className="text-[13px] leading-relaxed text-body">{d.desc}</p>
                  <button
                    onClick={() => scrollToId('booking')}
                    className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-ink uppercase transition group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                  >
                    Atur Perjalanan <ChevronRight size={13} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-[11px] tracking-[0.16em] text-slate-400 uppercase">
            Geser atau gunakan panah untuk melihat lainnya
          </p>
          <div className="flex gap-2 sm:hidden">
            <button
              aria-label="Sebelumnya"
              onClick={() => slide(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-mute"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              aria-label="Berikutnya"
              onClick={() => slide(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-mute"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
