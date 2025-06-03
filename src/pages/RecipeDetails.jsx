import { FaHeart } from "react-icons/fa";
import { useLoaderData } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RecipeDetails = () => {
  const recipe = useLoaderData();

  return (
    <div className="max-w-7xl min-h-[60vh] mx-auto px-4 py-8 mt-24">
      <ToastContainer />

      <h2 className="text-3xl font-fondamento text-center text-primary mb-4">Recipes Details</h2>
      <p className="space-x-1.5 text-center mb-6 font-fondamento font-bold">
        <span className="text-xl">"</span>
        <span className="text-primary">{recipe.likeCount}</span>
        <span className="font-roboto font-medium italic"> people interested in</span>
        <span className="font-roboto-mono italic text-secondary"> {recipe.title}</span>
        <span className="text-xl">"</span>
      </p>

      <div className="space-y-6">
        <div
          key={recipe._id}
          className="flex flex-col md:flex-row bg-base-200 rounded-xl shadow-sm border border-base-100 overflow-hidden hover:shadow-md transition duration-200"
        >
          {/* Left: Image */}
          <div className="md:w-1/3 h-52 md:h-auto">
            <img
              src={recipe.image}
              alt={`${recipe.title} (Image not found)`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Content */}
          <div className="md:w-2/3 p-5 flex flex-col gap-4 justify-between">
            {/* Title & Meta */}
            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-base-content">{recipe.title}</h3>

              <div className="flex flex-wrap gap-2 text-sm">

                <span className="bg-green-100 text-green-700 px-3 py-0.5 rounded-full font-medium">
                  {recipe.cuisine}
                </span>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-0.5 rounded-full font-medium">
                  Prep: {recipe.prepTime}
                </span>
                {recipe.categories.map((cate) => (
                  <span
                    key={cate}
                    className="bg-blue-100 text-blue-700 px-3 py-0.5 rounded-full font-medium"
                  >
                    {cate}
                  </span>
                ))}
              </div>
            </div>

            {/* Ingredients & Instructions */}
            <div className="space-y-1 text-base text-base-content">
              <p>
                <span className="font-medium text-secondary">Ingredients:</span>{" "}
                <span className="line-clamp-2">{recipe.ingredients}</span>
              </p>
              <p>
                <span className="font-medium text-secondary">Instructions:</span>{" "}
                <span className="line-clamp-2">{recipe.instructions}</span>
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-[6px] text-red-500">
                <div><FaHeart className="text-lg" /></div>
                <span className="text-base text-base-content font-roboto font-medium">{recipe.likeCount}</span>
              </div>

              <button className="btn btn-sm px-4 bg-red-500 hover:bg-red-600 text-white rounded-md shadow-sm">
                Add Favorite
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
