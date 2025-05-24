import { Link } from 'react-router';
import { Typewriter } from 'react-simple-typewriter';

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 xl:px-0 pb-24 pt-30 md:pt-40 lg:pt-50">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* Text Content */}
        <div className="w-full text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-fondamento font-extrabold text-base-content leading-tight mb-6">A recipe museum for all
            <span className='text-primary'>
              <Typewriter
                words={[
                  ' people',
                  ' eaters',
                  ' foodies',
                  ' chefs',
                  ' cooks',
                  ' bakers',
                  ' recipe hunters',
                  ' taste explorers',
                  ' flavor seekers',
                ]}

                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg mb-8">
            Discover, collect, and share the world’s best recipes — all in one beautifully organized space. Whether you're a home cook or a seasoned chef, Recipea helps you keep your kitchen creativity alive.
          </p>
          <button className="px-6 py-3 bg-primary text-white rounded-lg shadow-md hover:bg-red-500 transition duration-300">
            <Link to="/all-recipes">Get Started</Link>
          </button>
        </div>

        <div className="w-full flex justify-center md:justify-end">
          <img
            src={`https://i.ibb.co/xqLwxzSg/hero.png`}
            alt="Recipe Hero Illustration"
            className="w-3/4 md:w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
