import { GiKnifeFork, GiCookingPot } from 'react-icons/gi';
import { PiChefHat } from 'react-icons/pi';
import { Link } from 'react-router';
const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 py-10 bg-gradient-to-br from-[var(--color-base-100)] via-[var(--color-base-200)] to-[var(--color-neutral)] text-[var(--color-base-content)] text-center">

      <GiKnifeFork size={80} className="text-[var(--color-primary)] animate-bounce" />


      <div className="flex items-center justify-center gap-4">
        <PiChefHat size={40} className="text-[var(--color-secondary)]" />
        <GiCookingPot size={40} className="text-[var(--color-accent)]" />
      </div>

      <h1 className="text-4xl sm:text-5xl font-extrabold font-roboto-mono">404 – Recipe Not Found!</h1>

      <p className="text-lg sm:text-xl font-roboto max-w-xl mx-auto text-gray-600 dark:text-gray-300">
        Oops! Looks like the recipe you're searching for doesn't exist. It might have been cooked out of existence.
      </p>

      <Link
        to="/"
        className="btn btn-primary text-white font-bold px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform"
      >
        Go Back Home
      </Link>


      <p className="mt-8 mb-2 text-sm italic font-roboto text-gray-500">Browse top recipes from our homepage.</p>
      <ul className="grid gap-2 sm:grid-cols-3 text-sm font-roboto">
        <li>
          <Link to="https://ph-assignment-10-33664.web.app/recipe-details/68446e9b6eb1f8415e55f1ed" className="link-hover">🍗 Chicken Alfredo</Link>
        </li>
        <li>
          <Link to="https://ph-assignment-10-33664.web.app/recipe-details/68446fc85e4fdc8f97e3c10c" className="link-hover">🍛 Paneer Butter Masala</Link>
        </li>
        <li>
          <Link to="https://ph-assignment-10-33664.web.app/recipe-details/684472985e4fdc8f97e3c114" className="link-hover">🍦 Rose Pistachio Kulfi</Link>
        </li>
      </ul>
    </div>
  );
};

export default NotFoundPage;
