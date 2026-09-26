export const BRAND = {
  name: 'STP RENT A CAR & PARIWISATA INDONESIA',
  short: 'STP RENT A CAR',
  legal: 'PT Dolan Kreatif Nusantara',
  phone: '081249907117',
  wa: '6281249907117',
  ig: '@situkangpiknik',
  igUrl: 'https://instagram.com/situkangpiknik',
}

export type CategoryId = 'all' | 'mpv' | 'vip' | 'group'

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'mpv', label: 'MPV Keluarga' },
  { id: 'vip', label: 'Luxury VIP' },
  { id: 'group', label: 'Group / Minibus' },
]

export type ServiceId = 'lepas-kunci' | 'sopir' | 'bandara' | 'trip'

export const SERVICES: {
  id: ServiceId
  label: string
  perDay: number
  flat: number
  note: string
}[] = [
  { id: 'lepas-kunci', label: 'Lepas Kunci', perDay: 0, flat: 0, note: 'Unit diserahkan tanpa sopir' },
  { id: 'sopir', label: 'Dengan Sopir', perDay: 150000, flat: 0, note: 'Sopir + bensin perjalanan dalam kota' },
  { id: 'bandara', label: 'Antar Jemput Bandara', perDay: 0, flat: 100000, note: 'Sekali jalan, gratis tunggu 60 menit' },
  { id: 'trip', label: 'Trip Wisata', perDay: 200000, flat: 0, note: 'Rute wisata + dokumentasi rute' },
]

export const CITIES = [
  'Malang',
  'Surabaya',
  'Jakarta',
  'Bandung',
  'Yogyakarta',
  'Solo',
  'Semarang',
  'Denpasar (Bali)',
]

export type Fleet = {
  id: string
  name: string
  segment: string
  category: Exclude<CategoryId, 'all'>
  seats: string
  bags: string
  transmission: string
  fuel: string
  price: number
  badges: string[]
  blurb: string
  features: string[]
  image: string
}

export const FLEET: Fleet[] = [
  {
    id: 'avanza',
    name: 'Toyota Avanza FWD',
    segment: 'MPV Ekonomis Keluarga',
    category: 'mpv',
    seats: '7 Kursi',
    bags: '3 Koper',
    transmission: 'Automatic',
    fuel: 'Bensin',
    price: 350000,
    badges: ['Termurah', 'Irit BBM', 'City Car'],
    blurb: 'Andalan harian untuk mobilitas kota, antar-jemput, dan perjalanan keluarga hemat.',
    features: ['Kabin 7 penumpang', 'Konsumsi BBM irit', 'Mudah parkir di kota'],
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'innova-reborn',
    name: 'Toyota Innova Reborn',
    segment: 'MPV Premium Keluarga',
    category: 'mpv',
    seats: '7 Kursi',
    bags: '4 Koper',
    transmission: 'Automatic',
    fuel: 'Diesel',
    price: 600000,
    badges: ['Best Seller', 'Diesel', 'Legroom Luas'],
    blurb: 'Standar kenyamanan perjalanan jarak jauh: kabin lapang, sunyi, dan tangguh di tanjakan.',
    features: ['Kabin luas & senyap', 'Cocok luar kota', 'Suspensi nyaman'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'zenix-g',
    name: 'Toyota Innova Zenix G',
    segment: 'Hybrid MPV Modern',
    category: 'mpv',
    seats: '7 Kursi',
    bags: '4 Koper',
    transmission: 'CVT Automatic',
    fuel: 'Hybrid',
    price: 750000,
    badges: ['Hybrid', 'Modern', 'Sunroof'],
    blurb: 'Zenix generasi baru: efisien, halus, dan kaya fitur keselamatan aktif.',
    features: ['Mesin hybrid irit', 'Toyota Safety Sense', 'Kabin modern'],
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'zenix-q',
    name: 'Toyota Innova Zenix Q',
    segment: 'Panoramic & Captain Seat',
    category: 'vip',
    seats: '6–7 Kursi',
    bags: '4 Koper',
    transmission: 'CVT Automatic',
    fuel: 'Hybrid',
    price: 950000,
    badges: ['Panoramic Roof', 'Captain Seat', 'Hybrid'],
    blurb: 'Konfigurasi captain seat dengan atap panoramic untuk kesan executive di setiap perjalanan.',
    features: ['Panoramic roof', 'Captain seat baris 2', 'Panel digital lengkap'],
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'alphard',
    name: 'Toyota Alphard HEV',
    segment: 'Luxury Executive',
    category: 'vip',
    seats: '7 Kursi',
    bags: '5 Koper',
    transmission: 'Automatic',
    fuel: 'Hybrid',
    price: 2000000,
    badges: ['Luxury Executive', 'HEV', 'Pilot Seat'],
    blurb: 'Flagship untuk tamu penting, bridal, protokoler, dan momen yang tidak boleh biasa.',
    features: ['Pilot seat elektrik', 'Kabin ultra-senyap', 'Pilihan sopir formal'],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'hiace-commuter',
    name: 'Toyota Hiace Commuter',
    segment: 'Group / Minibus 15 Seats',
    category: 'group',
    seats: '15 Kursi',
    bags: '10 Koper',
    transmission: 'Manual',
    fuel: 'Diesel',
    price: 1600000,
    badges: ['15 Seats', 'Group Trip', 'Diesel'],
    blurb: 'Satu unit untuk satu rombongan: family gathering, company outing, dan ziarah.',
    features: ['Kapasitas 15 penumpang', 'Bagasi rombongan', 'AC double blower'],
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'hiace-premio-14',
    name: 'Toyota Hiace Premio 14',
    segment: 'Premium Minibus Seat 14',
    category: 'group',
    seats: '14 Kursi',
    bags: '10 Koper',
    transmission: 'Manual',
    fuel: 'Diesel',
    price: 1800000,
    badges: ['Seat 14', 'Premio', 'Long Body'],
    blurb: 'Premio dengan konfigurasi 14 seat: kaki lebih lega untuk perjalanan antar kota.',
    features: ['Konfigurasi 14 seat', 'Kabin panjang', 'Cocok arus balik'],
    image: 'https://images.unsplash.com/photo-1517672651691-24622a91b550?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 'hiace-luxury',
    name: 'Toyota Hiace Premio Luxury',
    segment: 'VIP Captain Seat 7 / 9 / 12',
    category: 'vip',
    seats: '7–9–12 Kursi',
    bags: '8 Koper',
    transmission: 'Manual',
    fuel: 'Diesel',
    price: 2500000,
    badges: ['Captain Seat VIP', 'Custom Seat', 'Lounge'],
    blurb: 'Interior lounge VIP: captain seat eksklusif, konfigurasi 7 / 9 / 12 seat sesuai rombongan.',
    features: ['Captain seat VIP', 'Konfigurasi 7-9-12 seat', 'Lighting & audio lounge'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=70',
  },
]

export const HIGHLIGHTS = [
  {
    kicker: '01 — Armada',
    title: 'Unit Terawat, Siap Jalan Setiap Hari',
    body: 'Delapan armada pilihan dari MPV keluarga sampai Hiace Luxury VIP. Setiap unit dibersihkan, dicek ulang, dan difoto sebelum diserahkan kepada penyewa.',
    stat: '8 Armada',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=70',
  },
  {
    kicker: '02 — Layanan',
    title: 'Sopir Profesional & Rute Wisata Nusantara',
    body: 'Pengemudi berpengalaman dengan jam terbang tinggi di rute Bromo, Ijen, Bali, Jogja, dan Malang. Briefing rute sebelum berangkat, laporan perjalanan selama di jalan.',
    stat: '24/7 Support',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=70',
  },
  {
    kicker: '03 — Transparan',
    title: 'Estimasi Jelas, Tanpa Biaya Tersembunyi',
    body: 'Kalkulator tarif di halaman ini menampilkan rincian sewa, biaya sopir, dan diskon durasi sebelum Anda mengirim pesan. Kesepakatan final dikunci lewat WhatsApp.',
    stat: '0 Biaya Siluman',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=70',
  },
  {
    kicker: '04 — Legalitas',
    title: 'Dikelola PT Dolan Kreatif Nusantara',
    body: 'Beroperasi di bawah naungan PT Dolan Kreatif Nusantara. Invoice resmi, kontrak sewa, dan pendampingan perjalanan korporat, event, hingga wisata rombongan.',
    stat: 'PT Resmi',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=70',
  },
]

export const DESTINATIONS = [
  {
    name: 'Bromo',
    region: 'Jawa Timur',
    duration: '1 Hari / 2 Hari',
    desc: 'Sunrise Penanjakan, lautan pasir, dan savana Teletubbies.',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Bali',
    region: 'Bali',
    duration: '3 Hari 2 Malam',
    desc: 'Uluwatu, Ubud, Tanah Lot, dan penjemputan dari bandara.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Jogja',
    region: 'DI Yogyakarta',
    duration: '2 Hari 1 Malam',
    desc: 'Borobudur, Prambanan, Malioboro, dan kuliner legendaris.',
    image: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Malang',
    region: 'Jawa Timur',
    duration: '2 Hari 1 Malam',
    desc: 'Batu Night, Jawa Timur Park, Coban, dan kopi bendosari.',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Ijen',
    region: 'Banyuwangi',
    duration: 'Midnight Trip',
    desc: 'Blue fire, kawah belerang, dan panorama sunrise Ijen.',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=70',
  },
]

export const ARMADA_SLIDES = [
  {
    name: 'Executive Lounge',
    region: 'Alphard HEV & Zenix Q',
    duration: 'Captain Seat',
    desc: 'Kabin quiet, pilot seat, dan panoramic roof untuk tamu prioritas.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Family MPV',
    region: 'Innova & Avanza',
    duration: '7 Seats',
    desc: 'Kabin lapang untuk keluarga, dengan sopir atau lepas kunci.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'Group Journey',
    region: 'Hiace Commuter & Premio',
    duration: '14–15 Seats',
    desc: 'Satu unit, satu rombongan: company outing sampai ziarah.',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1400&q=70',
  },
  {
    name: 'VIP Captain',
    region: 'Hiace Premio Luxury',
    duration: '7 / 9 / 12 Seats',
    desc: 'Interior lounge dengan konfigurasi seat sesuai rombongan.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=70',
  },
]

export const TRIPS = [
  {
    title: 'Bromo Sunrise & Savannah',
    date: '2026-10-03',
    dateLabel: 'Sabtu, 3 Oktober 2026',
    duration: '1 Hari',
    price: 350000,
    status: 'Tersedia' as const,
    meet: 'Meeting point Malang / Surabaya',
  },
  {
    title: 'Bali 3 Hari 2 Malam',
    date: '2026-10-10',
    dateLabel: '10–12 Oktober 2026',
    duration: '3H2M',
    price: 1850000,
    status: 'Hampir Penuh' as const,
    meet: 'Penjemputan bandara Ngurah Rai',
  },
  {
    title: 'Jogja Borobudur & Prambanan',
    date: '2026-10-17',
    dateLabel: '17–18 Oktober 2026',
    duration: '2H1M',
    price: 950000,
    status: 'Tersedia' as const,
    meet: 'Titik kumpul Tugu Jogja',
  },
  {
    title: 'Malang Batu City Tour',
    date: '2026-10-24',
    dateLabel: 'Sabtu, 24 Oktober 2026',
    duration: '1 Hari',
    price: 425000,
    status: 'Tersedia' as const,
    meet: 'Alun-Alun Kota Malang',
  },
  {
    title: 'Ijen Blue Fire Midnight',
    date: '2026-10-31',
    dateLabel: '31 Oktober – 1 November 2026',
    duration: '2 Hari',
    price: 1150000,
    status: 'Penuh' as const,
    meet: 'Basecamp Paltuding',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Rangga Prasetyo',
    role: 'Company Outing, Surabaya',
    quote:
      'Hiace Premio 14 seat-nya bersih dan dingin sepanjang jalan Surabaya–Bromo. Sopirnya hafal spot sunrise, briefing sebelum berangkat rapi.',
    rating: 5,
  },
  {
    name: 'Dewi Anggraini',
    role: 'Wedding Family, Malang',
    quote:
      'Pakai Alphard HEV untuk akad. Unit datang lebih awal, interior wangi, dan admin cepat balas di WhatsApp tanpa basa-basi.',
    rating: 5,
  },
  {
    name: 'Bagas Wicaksono',
    role: 'Lepas Kunci 7 Hari, Jakarta',
    quote:
      'Innova Reborn lepas kunci selama seminggu. Serah-terima jelas, foto unit sebelum dan sesudah, tidak ada drama deposit.',
    rating: 5,
  },
  {
    name: 'Nadia Kusuma',
    role: 'Family Trip Bali',
    quote:
      'Zenix Q captain seat plus sopir yang paham rute Ubud. Anak-anak betah, harga sesuai estimasi yang tertera di website.',
    rating: 4,
  },
]

export const FAQS = [
  {
    q: 'Apa saja syarat sewa lepas kunci?',
    a: 'KTP pemohon, SIM A aktif, NPWP atau kartu karyawan, dan dokumen domisili. Verifikasi dilakukan maksimal 1x24 jam sebelum serah terima unit.',
  },
  {
    q: 'Apakah ada deposit? Berapa besarnya?',
    a: 'Deposit disesuaikan dengan kelas unit dan durasi sewa. Besaran pasti dikonfirmasi saat reservasi dan dikembalikan penuh setelah unit diperiksa kembali.',
  },
  {
    q: 'Area antar-jemput unit mencakup mana saja?',
    a: 'Area utama Malang, Surabaya, Jakarta, Bandung, Yogyakarta, Solo, Semarang, dan Bali. Pengiriman ke kota lain dapat diatur dengan biaya transport unit.',
  },
  {
    q: 'Berapa minimal dan maksimal durasi sewa?',
    a: 'Minimal sewa 1 hari. Untuk durasi 3 hari, 7 hari, dan 30 hari ke atas tersedia diskon otomatis yang langsung terhitung pada estimasi tarif di halaman ini.',
  },
  {
    q: 'Bagaimana ketentuan pembatalan?',
    a: 'Pembatalan gratis maksimal 3 hari sebelum jadwal. Di luar itu, biaya yang sudah dibayarkan dapat dialihkan ke jadwal lain dalam waktu 60 hari.',
  },
  {
    q: 'Apakah unit sudah termasuk asuransi?',
    a: 'Unit berada di bawah perlindungan asuransi kendaraan. Tanggung jawab penyewa atas kerusakan akibat kelalaian tetap berlaku sesuai kontrak sewa.',
  },
]

export type BookingState = {
  carId: string
  start: string
  end: string
  city: string
  service: ServiceId
}

export const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'armada', label: 'Armada' },
  { id: 'destinasi', label: 'Destinasi' },
  { id: 'booking', label: 'Kalender & Tarif' },
  { id: 'faq', label: 'FAQ' },
]

/* ---------- helpers ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function ymd(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function parseYmd(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function addDays(d: Date, n: number) {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

export function fmtDate(s: string) {
  const d = parseYmd(s)
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export function diffDays(a: string, b: string) {
  const ms = parseYmd(b).getTime() - parseYmd(a).getTime()
  return Math.max(1, Math.round(ms / 86400000) + 1)
}

export function isSunday(s: string) {
  return parseYmd(s).getDay() === 0
}

export function isBooked(s: string) {
  let h = 7
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h % 10 < 3
}

export function formatIDR(n: number) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID')
}

export function estimate(pricePerDay: number, days: number, serviceId: ServiceId) {
  const svc = SERVICES.find((s) => s.id === serviceId)!
  const base = pricePerDay * days
  const serviceFee = svc.perDay * days + svc.flat
  const ratio = days >= 30 ? 0.15 : days >= 7 ? 0.08 : days >= 3 ? 0.03 : 0
  const discount = Math.round(base * ratio)
  return {
    base,
    serviceFee,
    discount,
    ratio,
    total: base + serviceFee - discount,
    service: svc,
  }
}

export function waLink(message: string) {
  return `https://wa.me/${BRAND.wa}?text=${encodeURIComponent(message)}`
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } })
    .lenis
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.1 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function bookingMessage(opts: {
  carName: string
  start: string
  end: string
  days: number
  city: string
  service: string
  total: number
}) {
  const range =
    opts.start === opts.end
      ? fmtDate(opts.start)
      : `${fmtDate(opts.start)} s/d ${fmtDate(opts.end)}`
  return [
    `Halo ${BRAND.name} 👋`,
    '',
    'Saya ingin menanyakan ketersediaan unit:',
    `• Mobil      : ${opts.carName}`,
    `• Tanggal    : ${range} (${opts.days} hari)`,
    `• Kota       : ${opts.city}`,
    `• Layanan    : ${opts.service}`,
    `• Estimasi   : ${formatIDR(opts.total)}`,
    '',
    'Mohon info ketersediaan, detail biaya, dan cara booking. Terima kasih.',
  ].join('\n')
}
