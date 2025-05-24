import { FaHeart } from "react-icons/fa";
import { useLoaderData } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RecipeDetails = () => {
  // const recipes = useLoaderData();
  const recipe = {
    "_id": "6831c121a69e70e039618c28",
    "image": "https://i.ibb.co/Mxmywy4N/spaghetti.jpg",
    "title": "Classic Spaghetti",
    "ingredients": "Spaghetti, Tomato Sauce, Garlic, Olive Oil, Basil",
    "instructions": "Boil pasta. Sauté garlic in olive oil, add tomato sauce, simmer. Mix with pasta and top with basil.",
    "cuisine": "Italian",
    "prepTime": "25",
    "categories": [
      "Lunch",
      "Dinner"
    ],
    "likeCount": 99
  }

  return (
    <div className="max-w-7xl min-h-[60vh] mx-auto px-4 py-8 mt-24">
      <ToastContainer />
      <h2 className="text-3xl font-fondamento text-center text-primary mb-10">Recipes Details</h2>

      <div className="space-y-6">

        <div
          key={recipe._id}
          className="flex flex-col md:flex-row bg-base-200 rounded-xl shadow-sm border border-base-100 overflow-hidden hover:shadow-md transition duration-200"
        >
          {/* Left: Image */}
          <div className="md:w-1/3 h-52 md:h-auto">
            <img
              src={recipe.image}
              alt={recipe.title}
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
                <span className="font-medium">Ingredients:</span>{" "}
                <span className="line-clamp-2">{recipe.ingredients}</span>
              </p>
              <p>
                <span className="font-medium">Instructions:</span>{" "}
                <span className="line-clamp-2">{recipe.instructions}</span>
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-[6px] text-red-500">
                <div><FaHeart className="text-lg" /></div>
                <span className="text-base text-base-content font-roboto font-medium">{recipe.likeCount}</span>
              </div>

              <div className="flex gap-2">
                <button className="btn btn-sm px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm">
                  Update
                </button>
                <button className="btn btn-sm px-4 bg-red-500 hover:bg-red-600 text-white rounded-md shadow-sm">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RecipeDetails;
