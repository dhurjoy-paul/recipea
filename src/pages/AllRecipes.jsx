import { FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import { Fade, Zoom } from "react-awesome-reveal";
import { Link, useLoaderData } from "react-router";
import { useState, useEffect } from "react";

const AllRecipes = () => {
  const recipes = useLoaderData();
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [displayedRecipes, setDisplayedRecipes] = useState(recipes);

  const cuisineList = recipes.map(recipe => recipe.cuisine);
  const uniqueCuisines = ["All", ...Array.from(new Set(cuisineList))];

  useEffect(() => {
    if (selectedCuisine === "All") {
      setDisplayedRecipes(recipes);
    } else {
      const filtered = recipes.filter(recipe => recipe.cuisine === selectedCuisine);
      setDisplayedRecipes(filtered);
    }
  }, [selectedCuisine, recipes]);

  return (
    <div className="max-w-7xl min-h-[60vh] mx-auto mt-28 mb-12 px-4 lg:px-0">
      <Fade direction="down" triggerOnce>
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-4 mb-12">
          <h2 className="text-3xl font-fondamento font-semibold text-center text-primary flex items-center justify-center gap-2">All Delicious Recipes <span className="text-xl text-base-content font-roboto-mono font-bold">({recipes.length})</span></h2>
          <select
            value={selectedCuisine}
            className="select select-bordered w-full max-w-xs"
            onChange={(e) => setSelectedCuisine(e.target.value)}
          >
            {uniqueCuisines.map((cuisine, idx) => (
              <option key={idx} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>
      </Fade>

      <Zoom cascade damping={0.1} triggerOnce>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayedRecipes.map((recipe) => (
            <motion.div
              key={recipe._id}
              whileHover={{ scale: 1.05, rotate: "-2deg" }}
              transition={{ type: "spring", stiffness: 250, damping: 10 }}
              className="group relative rounded-2xl overflow-hidden bg-base-300 shadow-lg border border-base-300 cursor-pointer"
            >
              <div className="h-48 bg-base-300">
                <img
                  src={recipe.image}
                  alt={`${recipe.title} (Image not found)`}
                  className="w-full h-full object-cover"
                />
              </div>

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
