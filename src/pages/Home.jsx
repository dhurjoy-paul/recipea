import { lazy, Suspense } from 'react'
import Loader from '../components/ui/Loader'
import YoutubePromoSection from '../components/YoutubePromoSection'
import Newsletter from '../components/Newsletter'
const HeroSection = lazy(() => import('../Components/HeroSection'))
const Carousel = lazy(() => import('../Components/Carousel'))

const Home = () => {
  return (
    <Suspense fallback={<Loader />}>
      <main>
        <HeroSection />
        <Carousel />
        <YoutubePromoSection />
        <Newsletter />
      </main>
    </Suspense>
  )
}

export default Home