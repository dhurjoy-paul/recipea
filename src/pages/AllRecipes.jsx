import { FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import { Fade, Zoom } from "react-awesome-reveal";
import { Link, useLoaderData } from "react-router";

const AllRecipes = () => {
  const recipes = useLoaderData();

  return (
    <div className="max-w-7xl mx-auto mt-28 mb-12">

      <Fade direction="down" triggerOnce>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-fondamento font-semibold text-primary">All Delicious Recipes</h2>
        </div>
      </Fade>


      <Zoom cascade damping={0.1} triggerOnce>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <motion.div
              key={recipe._id}
              whileHover={{ scale: 1.05, rotate: "-2deg" }}
              transition={{ type: "spring", stiffness: 250, damping: 10 }}
              className="group relative rounded-2xl overflow-hidden bg-base-300 shadow-lg border border-base-300 cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 bg-base-300">
                <img
                  src={recipe.image}
                  alt={`${recipe.title} (Image not found)`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl text-base-content font-semibold">{recipe.title}</h3>
                  <div className="flex items-center gap-[6px] text-red-500">
                    <div><FaHeart className="text-lg" /></div>
                    <span className="text-base text-base-content font-roboto font-medium">{recipe.likeCount}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-black rounded-full border-2 border-base-content font-semibold bg-secondary text-xs px-3 py-1">
                    {recipe.cuisine}
                  </span>
                  <Link to={`/recipe-details/${recipe._id}`} className="btn btn-sm bg-red-500 text-white hover:bg-red-600 border-none rounded-2xl">
                    See Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Zoom>
    </div>
  );
};

export default AllRecipes;
