import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Fleet from './components/Fleet'
import Destinations from './components/Destinations'
import BookingSection from './components/Booking'
import Stories from './components/Stories'
import SiteFooter from './components/SiteFooter'
import { addDays, scrollToId, ymd, type BookingState } from './data'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState<BookingState>({
    carId: 'innova-reborn',
    start: ymd(addDays(new Date(), 3)),
    end: ymd(addDays(new Date(), 5)),
    city: 'Malang',
    service: 'sopir',
  })

  const patch = useCallback(
    (p: Partial<BookingState>) => setBooking((b) => ({ ...b, ...p })),
    [],
  )
  const finishLoading = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis
    if (!lenis) return
    if (loading) lenis.stop()
    else lenis.start()
  }, [loading])

  const selectCar = (carId: string) => {
    patch({ carId })
    scrollToId('booking')
  }

  return (
    <div className="min-h-screen bg-paper text-body">
      <AnimatePresence>{loading && <Loader onDone={finishLoading} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero booking={booking} patch={patch} onSearch={() => scrollToId('booking')} />
        <Highlights />
        <Fleet booking={booking} onSelect={selectCar} />
        <Destinations />
        <BookingSection booking={booking} patch={patch} />
        <Stories />
      </main>
      <SiteFooter />
    </div>
  )
}
