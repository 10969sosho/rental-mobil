import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, FLEET, NAV_LINKS, scrollToId, waLink } from '../data'

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function SiteFooter() {
  return (
    <>
      <section className="relative overflow-hidden border-t border-line bg-gradient-to-br from-emerald-50 via-white to-amber-50">
        <div className="noise absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="pill pill-brand">Siap Berangkat?</span>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight font-semibold tracking-[-0.035em] text-ink md:text-4xl">
              Amankan unit Anda hari ini —{' '}
              <span className="italic text-brand">kuota harian terbatas</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={waLink('Halo STP RENT A CAR, saya ingin booking unit untuk tanggal terdekat.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(5,150,105,0.95)] transition hover:bg-brand-deep"
            >
              Chat Admin Sekarang <ArrowUpRight size={16} />
            </a>
            <button
              onClick={() => scrollToId('booking')}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-medium text-ink shadow-sm transition hover:border-brand hover:text-brand"
            >
              Buka Kalender
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-paper-2 pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-10 border-b border-line pb-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-sm font-semibold tracking-tight text-white">
                  STP
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold tracking-[0.12em] text-ink">
                    STP RENT A CAR &amp; PARIWISATA INDONESIA
                  </span>
                  <span className="block text-[10px] tracking-[0.24em] text-brand uppercase">
                    {BRAND.legal}
                  </span>
                </span>
              </div>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-body">
                Rental mobil &amp; paket wisata dengan armada MPV keluarga, luxury executive, dan
                minibus VIP untuk perjalanan di seluruh Indonesia.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-body transition hover:border-brand hover:text-brand"
                >
                  <Phone size={13} /> {BRAND.phone}
                </a>
                <a
                  href={BRAND.igUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-body transition hover:border-brand hover:text-brand"
                >
                  <InstagramGlyph /> {BRAND.ig}
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.24em] text-gold uppercase">Navigasi</h4>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((n) => (
                  <li key={n.id}>
                    <button
                      onClick={() => scrollToId(n.id)}
                      className="text-sm text-body transition hover:text-brand"
                    >
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.24em] text-gold uppercase">Armada</h4>
              <ul className="mt-4 space-y-2.5">
                {FLEET.slice(0, 6).map((f) => (
                  <li key={f.id}>
                    <button
                      onClick={() => scrollToId('armada')}
                      className="text-left text-sm text-body transition hover:text-brand"
                    >
                      {f.name}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-xs text-mute">
                <MapPin size={13} className="mt-0.5 shrink-0 text-brand" />
                Melayani sewa &amp; trip dari kota besar Indonesia
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 pt-6 text-[11px] text-slate-400 md:flex-row md:items-center">
            <p>
              © {new Date().getFullYear()} {BRAND.name} — {BRAND.legal}
            </p>
            <p>Demo antarmuka · Harga &amp; ketersediaan bersifat estimasi</p>
          </div>
        </div>
      </footer>

      <a
        href={waLink('Halo STP RENT A CAR, saya ingin bertanya tentang sewa mobil & trip wisata.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="wa-pulse group fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-2xl transition hover:scale-110 hover:bg-brand-deep sm:right-6 sm:bottom-6"
      >
        <MessageCircle size={24} />
        <span className="pointer-events-none absolute right-16 hidden translate-x-2 rounded-lg bg-ink px-3 py-1.5 text-[11px] font-medium whitespace-nowrap text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          Booking via WhatsApp
        </span>
      </a>
    </>
  )
}
