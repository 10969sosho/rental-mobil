import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Quote, Star } from 'lucide-react'
import { FAQS, TESTIMONIALS } from '../data'

export default function Stories() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        {/* TESTIMONIAL */}
        <div className="mb-14">
          <span className="pill pill-gold">Testimonial</span>
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-ink md:text-5xl">
              Cerita <span className="italic text-brand">Penumpang Kami</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-body">
              Ulasan contoh untuk keperluan demo tampilan. Konten final akan diganti dengan
              testimonial asli pelanggan STP Rent A Car.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card flex flex-col p-6"
            >
              <Quote size={22} className="text-amber-400" />
              <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-body">
                {t.quote}
              </blockquote>
              <div className="mt-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={13}
                    className={s < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                  />
                ))}
              </div>
              <figcaption className="mt-3 border-t border-line pt-3">
                <span className="block text-sm font-semibold text-ink">{t.name}</span>
                <span className="block text-[11px] tracking-[0.12em] text-brand uppercase">
                  {t.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="pill pill-gold">FAQ</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink md:text-4xl">
              Pertanyaan yang <span className="italic text-brand">sering ditanya</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-body">
              Belum menemukan jawabannya? Admin kami siap 24/7 di WhatsApp 081249907117.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((f, i) => {
              const isOpen = open === i
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-[15px] font-medium transition ${
                        isOpen ? 'text-brand' : 'text-ink'
                      }`}
                    >
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.35 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
                        isOpen
                          ? 'border-brand/50 bg-brand-soft text-brand'
                          : 'border-line bg-white text-mute'
                      }`}
                    >
                      <ChevronDown size={15} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-12 text-sm leading-relaxed text-body">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
