import { lazy, Suspense } from 'react'
import Loader from '../components/ui/Loader'
const HeroSection = lazy(() => import('../Components/HeroSection'))
const Carousel = lazy(() => import('../Components/Carousel'))

const Home = () => {
  return (
    <Suspense fallback={<Loader />}>
      <main>
        <HeroSection />
        <Carousel />
        
      </main>
    </Suspense>
  )
}

export default Home