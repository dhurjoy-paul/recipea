import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";

const MyRecipes = () => {
  const InitialRecipes = useLoaderData();
  const [recipes, setRecipes] = useState(InitialRecipes);

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {

        fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes/${_id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your recipe has been deleted.",
                icon: "success"
              });

              const remainingRecipes = recipes.filter(recipe => recipe._id !== _id);
              setRecipes(remainingRecipes);
            }
          })
      }
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mt-24">
      <h2 className="text-3xl font-fondamento font-semibold text-center text-primary mb-10 flex items-center justify-center gap-2">My Recipes <span className="text-xl text-base-content font-roboto-mono font-bold">({recipes.length})</span></h2>

      <div className="space-y-6">
        {recipes.map((recipe) => (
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
                  <Link to={`/update-recipe/${recipe._id}`}>
                    <button className="btn btn-sm px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm">
                      Update
                    </button>
                  </Link>
                  <button onClick={() => handleDelete(recipe._id)} className="btn btn-sm px-4 bg-red-500 hover:bg-red-600 text-white rounded-md shadow-sm">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRecipes;
