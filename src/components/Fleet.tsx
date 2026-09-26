import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Fuel, Luggage, Settings2, Users, ArrowUpRight, ArrowRight } from 'lucide-react'
import {
  CATEGORIES,
  FLEET,
  SERVICES,
  bookingMessage,
  diffDays,
  estimate,
  formatIDR,
  waLink,
  type BookingState,
  type CategoryId,
} from '../data'

const chip =
  'inline-flex items-center gap-1.5 rounded-lg border border-line bg-paper-2 px-2.5 py-1.5 text-[11px] font-medium text-body'

export default function Fleet({
  booking,
  onSelect,
}: {
  booking: BookingState
  onSelect: (carId: string) => void
}) {
  const [cat, setCat] = useState<CategoryId>('all')
  const list = useMemo(
    () => (cat === 'all' ? FLEET : FLEET.filter((f) => f.category === cat)),
    [cat],
  )

  const days = diffDays(booking.start, booking.end)

  const msg = (name: string, price: number) =>
    bookingMessage({
      carName: name,
      start: booking.start,
      end: booking.end,
      days,
      city: booking.city,
      service: SERVICES.find((s) => s.id === booking.service)!.label,
      total: estimate(price, days, booking.service).total,
    })

  return (
    <section id="armada" className="relative bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill pill-gold">Our Fleet</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink md:text-5xl">
              Armada <span className="italic text-brand">STP Rent A Car</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-body">
              Delapan unit, tiga kategori. Semua harga di bawah adalah estimasi sewa per hari dan
              dikonfirmasi ulang saat reservasi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition ${
                  cat === c.id
                    ? 'border-ink bg-ink text-white shadow-[0_12px_24px_-14px_rgba(15,23,42,0.9)]'
                    : 'border-line bg-white text-mute hover:border-brand hover:text-brand'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((f) => (
              <motion.article
                key={f.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {f.badges.map((b) => (
                      <span key={b} className="pill pill-brand">
                        {b}
                      </span>
                    ))}
                  </div>
                  <span className="pill absolute right-3 bottom-3">{f.segment}</span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{f.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body">{f.blurb}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className={chip}>
                      <Users size={12} /> {f.seats}
                    </span>
                    <span className={chip}>
                      <Settings2 size={12} /> {f.transmission}
                    </span>
                    <span className={chip}>
                      <Luggage size={12} /> {f.bags}
                    </span>
                    <span className={chip}>
                      <Fuel size={12} /> {f.fuel}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {f.features.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-[12.5px] text-body">
                        <BadgeCheck size={13} className="mt-0.5 shrink-0 text-brand" />
                        {x}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <div className="flex items-end justify-between border-t border-line pt-4">
                      <span>
                        <span className="block text-[10px] tracking-[0.2em] text-mute uppercase">
                          Mulai dari
                        </span>
                        <span className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                          {formatIDR(f.price)}
                          <span className="ml-1 text-xs font-normal text-mute">/hari</span>
                        </span>
                      </span>
                      <button
                        onClick={() => onSelect(f.id)}
                        className="text-[11px] tracking-[0.16em] text-mute uppercase transition hover:text-brand"
                      >
                        Hitung tarif
                      </button>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <a
                        href={waLink(msg(f.name, f.price))}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-deep"
                      >
                        Booking via WA <ArrowUpRight size={14} />
                      </a>
                      <button
                        onClick={() => onSelect(f.id)}
                        aria-label={`Pilih ${f.name}`}
                        className="grid h-[38px] w-[38px] place-items-center rounded-xl border border-line bg-white text-mute transition hover:border-brand hover:text-brand"
                      >
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
