import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  CalendarDays,
  Car,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  CITIES,
  FLEET,
  SERVICES,
  TRIPS,
  addDays,
  bookingMessage,
  diffDays,
  estimate,
  formatIDR,
  fmtDate,
  isBooked,
  parseYmd,
  waLink,
  ymd,
  type BookingState,
} from '../data'

const WD = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const label = 'mb-1.5 flex items-center gap-1.5 text-[10px] tracking-[0.16em] text-mute uppercase'
const selectCls = 'field appearance-none'

export default function Booking({
  booking,
  patch,
}: {
  booking: BookingState
  patch: (p: Partial<BookingState>) => void
}) {
  const today = ymd(new Date())
  const [view, setView] = useState(() => {
    const d = new Date()
    return { y: d.getFullYear(), m: d.getMonth() }
  })

  const car = FLEET.find((f) => f.id === booking.carId) ?? FLEET[0]
  const days = diffDays(booking.start, booking.end)
  const est = estimate(car.price, days, booking.service)
  const service = SERVICES.find((s) => s.id === booking.service)!

  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1)
    const offset = (first.getDay() + 6) % 7
    const total = new Date(view.y, view.m + 1, 0).getDate()
    const list: (string | null)[] = Array(offset).fill(null)
    for (let d = 1; d <= total; d++) list.push(ymd(new Date(view.y, view.m, d)))
    return list
  }, [view])

  const conflict = useMemo(() => {
    const out: string[] = []
    let cur = parseYmd(booking.start)
    const end = parseYmd(booking.end)
    while (cur <= end) {
      const s = ymd(cur)
      if (isBooked(s)) out.push(s)
      cur = addDays(cur, 1)
    }
    return out
  }, [booking.start, booking.end])

  const pick = (d: string) => {
    if (d < today) return
    if (!booking.start || (booking.start && booking.end && booking.start !== booking.end)) {
      patch({ start: d, end: d })
    } else if (d < booking.start) {
      patch({ start: d, end: booking.start })
    } else {
      patch({ end: d })
    }
  }

  const moveMonth = (dir: 1 | -1) => {
    setView((v) => {
      const d = new Date(v.y, v.m + dir, 1)
      return { y: d.getFullYear(), m: d.getMonth() }
    })
  }

  const rangeLabel =
    booking.start === booking.end
      ? fmtDate(booking.start)
      : `${fmtDate(booking.start)} — ${fmtDate(booking.end)}`

  const waHref = waLink(
    bookingMessage({
      carName: car.name,
      start: booking.start,
      end: booking.end,
      days,
      city: booking.city,
      service: service.label,
      total: est.total,
    }),
  )

  const cellCls = (d: string) => {
    const past = d < today
    const booked = isBooked(d)
    const inRange = d >= booking.start && d <= booking.end
    const edge = d === booking.start || d === booking.end
    if (past) return 'text-slate-300 line-through cursor-not-allowed'
    if (edge) return 'bg-brand text-white font-semibold shadow-[0_10px_20px_-12px_rgba(5,150,105,0.95)]'
    if (inRange) return 'bg-brand/10 text-brand-deep border border-brand/25'
    if (booked) return 'bg-rose-50 text-rose-400 border border-rose-200'
    return 'text-body border border-transparent hover:border-brand/50 hover:text-brand'
  }

  return (
    <section id="booking" className="relative bg-paper-2 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill pill-gold">Kalender &amp; Estimator</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink md:text-5xl">
              Cek Tanggal, <span className="italic text-brand">Hitung Tarif</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-mute">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-line bg-white" /> Tersedia
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-rose-200 bg-rose-50" /> Terpakai
              (simulasi)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-brand" /> Terpilih
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* KALENDER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="card p-5 lg:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="flex items-center gap-2 text-[10px] tracking-[0.28em] text-brand uppercase">
                  <CalendarDays size={12} /> Ketersediaan Unit
                </span>
                <p className="mt-1 text-xs text-mute">
                  Klik tanggal untuk menentukan awal &amp; akhir sewa
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Bulan sebelumnya"
                  onClick={() => moveMonth(-1)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-mute transition hover:border-brand hover:text-brand"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="min-w-[120px] text-center text-sm font-medium text-ink">
                  {new Intl.DateTimeFormat('id-ID', {
                    month: 'long',
                    year: 'numeric',
                  }).format(new Date(view.y, view.m, 1))}
                </span>
                <button
                  aria-label="Bulan berikutnya"
                  onClick={() => moveMonth(1)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-mute transition hover:border-brand hover:text-brand"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WD.map((w) => (
                <span key={w} className="pb-1 text-[10px] tracking-[0.14em] text-mute uppercase">
                  {w}
                </span>
              ))}
              {cells.map((d, i) =>
                d ? (
                  <button
                    key={d}
                    onClick={() => pick(d)}
                    className={`grid aspect-square place-items-center rounded-lg text-[13px] transition ${cellCls(d)}`}
                  >
                    {parseYmd(d).getDate()}
                  </button>
                ) : (
                  <span key={`e${i}`} />
                ),
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
              <span className="text-body">
                Terpilih: <span className="font-semibold text-brand">{rangeLabel}</span>
              </span>
              <span className="text-mute">
                {days} hari · {car.name}
              </span>
            </div>

            {conflict.length > 0 && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
                <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                <span>
                  {conflict.length} tanggal pada rentang ini sudah terpakai (
                  {conflict.slice(0, 3).map(fmtDate).join(', ')}
                  {conflict.length > 3 ? ', …' : ''}). Pilih tanggal lain atau konfirmasi via
                  WhatsApp untuk unit cadangan.
                </span>
              </div>
            )}
          </motion.div>

          {/* ESTIMATOR */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="card flex flex-col p-5 lg:p-7"
          >
            <span className="flex items-center gap-2 text-[10px] tracking-[0.28em] text-gold uppercase">
              <Sparkles size={12} /> Estimator Tarif
            </span>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink">{car.name}</h3>
                <p className="mt-1 text-xs text-mute">{car.segment}</p>
              </div>
              <span className="pill pill-gold">{formatIDR(car.price)}/hari</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <label className="block">
                <span className={label}>
                  <Car size={11} /> Mobil
                </span>
                <select
                  value={booking.carId}
                  onChange={(e) => patch({ carId: e.target.value })}
                  className={selectCls}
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
                  <MapPin size={11} /> Kota
                </span>
                <select
                  value={booking.city}
                  onChange={(e) => patch({ city: e.target.value })}
                  className={selectCls}
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="col-span-2 block">
                <span className={label}>
                  <Sparkles size={11} /> Layanan
                </span>
                <select
                  value={booking.service}
                  onChange={(e) => patch({ service: e.target.value as BookingState['service'] })}
                  className={selectCls}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <span className="mt-1.5 block text-[11px] text-mute">{service.note}</span>
              </label>
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
              <Row label={`Sewa ${days} hari × ${formatIDR(car.price)}`} value={formatIDR(est.base)} />
              <Row
                label={
                  est.service.flat > 0
                    ? `${service.label} (sekali jalan)`
                    : `${service.label} ${est.service.perDay ? `${days} × ${formatIDR(est.service.perDay)}` : ''}`
                }
                value={formatIDR(est.serviceFee)}
              />
              {est.discount > 0 && (
                <Row
                  label={`Diskon durasi ${Math.round(est.ratio * 100)}%`}
                  value={`− ${formatIDR(est.discount)}`}
                  accent
                />
              )}
            </dl>

            <div className="mt-4 flex items-end justify-between rounded-2xl border border-amber-200 bg-gold-soft px-4 py-4">
              <span className="text-[11px] tracking-[0.2em] text-gold uppercase">
                Estimasi Total
              </span>
              <motion.span
                key={est.total}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-semibold tracking-[-0.03em] text-ink"
              >
                {formatIDR(est.total)}
              </motion.span>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_32px_-18px_rgba(5,150,105,0.95)] transition hover:bg-brand-deep"
            >
              <MessageCircle size={16} /> Kirim Pesan Booking ke WhatsApp
            </a>

            <p className="mt-3 text-[11px] leading-relaxed text-mute">
              Estimasi bersifat indikatif dan belum termasuk BBM, tol, parkir, tiket masuk, serta
              akomodasi. Harga final dikonfirmasi admin melalui WhatsApp {''}
              <span className="font-semibold text-brand">081249907117</span>.
            </p>
          </motion.div>
        </div>

        {/* JADWAL TRIP */}
        <div className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <span className="pill pill-gold">Jadwal Trip Wisata</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">
                Rombongan berangkat berikutnya
              </h3>
            </div>
            <span className="hidden text-[11px] text-mute md:block">
              Harga per orang · kuota terbatas
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRIPS.map((t, i) => {
              const tone =
                t.status === 'Penuh'
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : t.status === 'Hampir Penuh'
                    ? 'border-amber-200 bg-amber-50 text-gold'
                    : 'border-emerald-200 bg-brand-soft text-brand-deep'
              return (
                <motion.article
                  key={t.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="card flex flex-col p-5"
                >
                  <span
                    className={`w-fit rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase ${tone}`}
                  >
                    {t.status}
                  </span>
                  <h4 className="mt-3 text-lg leading-snug font-semibold tracking-[-0.02em] text-ink">
                    {t.title}
                  </h4>
                  <p className="mt-2 text-[12px] text-body">{t.dateLabel}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-mute">
                    <Users size={12} /> {t.duration} · {t.meet}
                  </p>
                  <div className="mt-auto pt-4">
                    <p className="text-xl font-semibold tracking-[-0.02em] text-ink">
                      {formatIDR(t.price)}
                    </p>
                    <a
                      href={waLink(
                        `Halo STP RENT A CAR, saya mau daftar trip "${t.title}" (${t.dateLabel}). Mohon info kuota & pembayarannya.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-line px-3 py-2 text-[11px] font-medium tracking-[0.14em] text-ink uppercase transition hover:border-ink hover:bg-ink hover:text-white"
                    >
                      Daftar Trip
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-body">{label}</dt>
      <dd className={`shrink-0 font-medium ${accent ? 'text-brand' : 'text-ink'}`}>{value}</dd>
    </div>
  )
}
