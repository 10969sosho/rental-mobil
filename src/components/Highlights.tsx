import { HIGHLIGHTS } from '../data'

export default function Highlights() {
  return (
    <section id="keunggulan" className="relative z-10 bg-paper-2 pt-20 lg:pt-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="pill pill-gold">Kenapa STP</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink md:text-5xl">
              Keunggulan yang <span className="italic text-brand">tidak setengah-setengah</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-body">
            Dari kesiapan unit, kualitas pengemudi, transparansi harga, sampai legalitas perusahaan —
            semua disusun agar perjalanan Anda tanpa drama.
          </p>
        </div>

        <div>
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={h.kicker}
              className="sticky"
              style={{ top: `${92 + i * 20}px`, zIndex: i + 1 }}
            >
              <article className="card mb-14 grid overflow-hidden md:grid-cols-2">
                <div className="relative min-h-[220px] md:min-h-[340px]">
                  <img
                    src={h.image}
                    alt={h.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/15 to-transparent md:bg-gradient-to-r md:from-transparent md:via-white/10 md:to-white" />
                  <span className="pill absolute top-5 left-5">{h.kicker}</span>
                </div>

                <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                  <h3 className="text-2xl leading-snug font-semibold tracking-[-0.03em] text-ink md:text-3xl">
                    {h.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-body">{h.body}</p>
                  <span className="pill pill-brand mt-1 w-fit">{h.stat}</span>
                </div>
              </article>
            </div>
          ))}
          <div className="h-6" />
        </div>
      </div>
    </section>
  )
}
