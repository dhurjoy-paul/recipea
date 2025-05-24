import Lottie from 'lottie-react'
import cookingAnimation from '../assets/cooking.json' // adjust path
import { FaYoutube } from 'react-icons/fa'

const YoutubePromoSection = () => {
  return (
    <section
      className="px-6 bg-neutral transition-colors duration-300"
    >
      <div className="max-w-7xl  mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12">

        {/* Text Content */}
        <div className="w-full lg:w-1/2 bg-white dark:bg-neutral-800 p-8 rounded-3xl shadow-lg border border-orange-100 dark:border-neutral-700 text-center lg:text-left transition-colors duration-300">
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
            <span className="bg-red-100 text-red-500 dark:bg-red-900 dark:text-red-200 px-3 py-1 text-xs font-semibold rounded-full uppercase">
              new
            </span>
            <FaYoutube className="text-red-600 dark:text-red-400 text-xl" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 dark:text-white mb-4 leading-tight font-serif">
            Learn to cook delicious meals <br className="hidden sm:block" /> with our YouTube videos
          </h2>

          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg mb-6 font-roboto">
            By popular demand, we're now sharing step-by-step cooking videos on YouTube. Whether you're a beginner or a kitchen wizard, these videos will spice up your cooking journey.
          </p>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-red-500 text-white rounded-lg font-semibold shadow-md hover:bg-red-600 dark:hover:bg-red-400 transition-transform hover:scale-105"
          >
            Watch Now
          </a>
        </div>

        {/* Lottie Animation */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Lottie
            animationData={cookingAnimation}
            loop={true}
            className="w-72 sm:w-96 h-auto"
          />
        </div>
      </div>
    </section>
  )
}

export default YoutubePromoSection
