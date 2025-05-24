import { lazy, Suspense } from 'react'
import Loader from '../components/ui/Loader'
import YoutubePromoSection from '../components/YoutubePromoSection'
const HeroSection = lazy(() => import('../Components/HeroSection'))
const Carousel = lazy(() => import('../Components/Carousel'))

const Home = () => {
  return (
    <Suspense fallback={<Loader />}>
      <main>
        <HeroSection />
        <Carousel />
        <YoutubePromoSection />
      </main>
    </Suspense>
  )
}

export default Home