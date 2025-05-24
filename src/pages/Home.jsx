import { lazy, Suspense } from 'react'
import Loader from '../components/ui/Loader'
import YoutubePromoSection from '../components/YoutubePromoSection'
import Newsletter from '../components/Newsletter'
import { useLoaderData } from 'react-router'
import TopRecipes from '../components/TopRecipes'
const HeroSection = lazy(() => import('../Components/HeroSection'))
const Carousel = lazy(() => import('../Components/Carousel'))

const Home = () => {
  const recipes = useLoaderData();

  return (
    <Suspense fallback={<Loader />}>
      <main>
        <HeroSection />
        <Carousel />
        <TopRecipes recipes={recipes} />
        <YoutubePromoSection />
        <Newsletter />
      </main>
    </Suspense>
  )
}

export default Home