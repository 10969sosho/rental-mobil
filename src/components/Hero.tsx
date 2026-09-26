import { motion } from 'framer-motion'
import { Car, CalendarDays, MapPin, Sparkles, ArrowRight } from 'lucide-react'
import {
  BRAND,
  CITIES,
  FLEET,
  SERVICES,
  addDays,
  parseYmd,
  scrollToId,
  waLink,
  ymd,
  type BookingState,
} from '../data'

const HERO_BG =
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=75'

const fade = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

const label = 'mb-1.5 flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-mute uppercase'

export default function Hero({
  booking,
  patch,
  onSearch,
}: {
  booking: BookingState
  patch: (p: Partial<BookingState>) => void
  onSearch: () => void
}) {
  const stats = [
    { n: '08', l: 'Armada Premium' },
    { n: '05', l: 'Destinasi Nusantara' },
    { n: '24/7', l: 'Dukungan Admin' },
  ]

  return (
    <section id="beranda" className="relative z-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={HERO_BG}
          alt="Armada STP Rent A Car"
          className="h-full w-full object-cover object-center opacity-70"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white" />
        <div className="noise absolute inset-0 opacity-[0.04]" />
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-emerald-200/50 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-amber-200/40 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-20 lg:pt-40 lg:pb-24">
        <motion.p
          custom={0}
          variants={fade}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.42em] text-gold uppercase"
        >
          <span className="h-px w-10 bg-amber-300" />
          {BRAND.legal}
        </motion.p>

        <motion.h1
          custom={1}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl"
        >
          Sewa Mobil Mewah
          <span className="block italic text-brand">&amp; Wisata Nusantara</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-[15px] leading-relaxed text-body"
        >
          Delapan armada pilihan — dari MPV keluarga sampai Alphard HEV dan Hiace Luxury VIP —
          untuk perjalanan bisnis, keluarga, dan rombongan wisata di seluruh Indonesia.
        </motion.p>

        <motion.div
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <button
            onClick={() => scrollToId('armada')}
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(5,150,105,0.95)] transition hover:bg-brand-deep"
          >
            Jelajahi Armada
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </button>
          <a
            href={waLink('Halo STP RENT A CAR, saya ingin booking mobil.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-medium text-ink shadow-sm transition hover:border-brand hover:text-brand"
          >
            Booking via WhatsApp
          </a>
        </motion.div>

        <motion.dl
          custom={4}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-12 flex flex-wrap gap-8 border-t border-line pt-7"
        >
          {stats.map((s) => (
            <div key={s.l}>
              <dt className="text-3xl font-semibold tracking-[-0.03em] text-ink tabular-nums">
                {s.n}
              </dt>
              <dd className="mt-1 text-[10px] tracking-[0.24em] text-mute uppercase">{s.l}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 mt-14 w-full lg:mt-16"
        >
          <div className="glass rounded-3xl p-4 lg:p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-brand uppercase">
                <Sparkles size={12} /> Reservasi Cepat
              </span>
              <span className="text-[10px] text-mute">Estimasi tarif real-time</span>
            </div>

            <div className="grid gap-3 lg:grid-cols-5">
              <label className="relative block">
                <span className={label}>
                  <Car size={11} /> Pilih Mobil
                </span>
                <select
                  value={booking.carId}
                  onChange={(e) => patch({ carId: e.target.value })}
                  className="field"
                >
                  {FLEET.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className={label}>
                  <CalendarDays size={11} /> Tanggal
                </span>
                <input
                  type="date"
                  value={booking.start}
                  min={ymd(new Date())}
                  onChange={(e) => {
                    const v = e.target.value
                    if (!v) return
                    const end = booking.end && booking.end >= v ? booking.end : ymd(addDays(parseYmd(v), 1))
                    patch({ start: v, end })
                  }}
                  className="field"
                />
              </label>

              <label className="block">
                <span className={label}>
                  <MapPin size={11} /> Kota
                </span>
                <select
                  value={booking.city}
                  onChange={(e) => patch({ city: e.target.value })}
                  className="field"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className={label}>
                  <Sparkles size={11} /> Layanan
                </span>
                <select
                  value={booking.service}
                  onChange={(e) => patch({ service: e.target.value as BookingState['service'] })}
                  className="field"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex items-end">
                <button
                  onClick={onSearch}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand"
                >
                  Cek Ketersediaan <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
