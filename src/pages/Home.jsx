import { lazy, Suspense } from 'react'
import { useLoaderData } from 'react-router'
import Loader from '../components/ui/Loader'
const Carousel = lazy(() => import('../Components/Carousel'))
const HeroSection = lazy(() => import('../Components/HeroSection'))
const TopRecipes = lazy(() => import('../Components/TopRecipes'))
const Newsletter = lazy(() => import('../Components/Newsletter'))
const YoutubePromoSection = lazy(() => import('../Components/YoutubePromoSection'))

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