import { useState } from "react";
import { useLoaderData } from "react-router";
import { FaRegHeart, FaHeart } from "react-icons/fa";

const RecipeDetails = () => {
  const recipe = useLoaderData();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(recipe.likeCount || 0);

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      setLikes((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
        {/* Image */}
        <div className="h-72 sm:h-96 w-full overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-neutral-800">{recipe.title}</h2>

            <button
              onClick={handleLike}
              disabled={liked}
              className={`flex items-center gap-2 text-white px-4 py-2 rounded-lg transition ${
                liked ? "bg-gray-400" : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {liked ? <FaHeart /> : <FaRegHeart />}
              <span>{likes}</span>
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 text-sm">
            {recipe.category?.map((cat) => (
              <span
                key={cat}
                className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
              >
                {cat}
              </span>
            ))}
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
              {recipe.cuisine}
            </span>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
              Prep: {recipe.prepTime} mins
            </span>
          </div>

          {/* Description */}
          <div className="text-gray-700 space-y-3">
            <div>
              <h4 className="font-semibold">Ingredients:</h4>
              <p>{recipe.ingredients}</p>
            </div>
            <div>
              <h4 className="font-semibold">Instructions:</h4>
              <p>{recipe.instructions}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
