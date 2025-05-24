import { useState } from "react";
import Swal from "sweetalert2";

const cuisineOptions = ["Italian", "Mexican", "Indian", "Chinese", "Others"];
const categoryOptions = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

export default function AddRecipe() {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    setSelectedCategories((prev) =>
      checked ? [...prev, value] : prev.filter((cat) => cat !== value)
    );
  };

  const handleRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formDatae = new FormData(form);
    const newRecipe = Object.fromEntries(formDatae.entries());

    newRecipe.categories = selectedCategories;
    newRecipe.likeCount = 0;

    fetch("http://localhost:3000/recipes", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          console.log("after adding recipe to db", data);
          Swal.fire({
            title: "You added a recipe",
            icon: "success",
            draggable: true
          });
        }

        form.reset();
        setSelectedCategories([]);
      });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded-2xl shadow-xl mb-24 mt-30 md:mt-40">
      <div className="flex flex-col items-center justify-center gap-1 mb-6">
        <h2 className="text-3xl font-bold text-center">Share your magical dish</h2>
        <p className="font-roboto italic">ALL OVER THE WORLD</p>
      </div>
      <form onSubmit={handleRecipe} className="space-y-4">
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          required
          className="input input-bordered w-full"
        />
        <input
          type="text"
          name="title"
          placeholder="Recipe Title"
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="ingredients"
          placeholder="Ingredients (comma separated)"
          className="textarea textarea-bordered w-full"
          required
        />
        <textarea
          name="instructions"
          placeholder="Instructions"
          className="textarea textarea-bordered w-full"
          required
        />
        <select
          name="cuisine"
          className="select select-bordered w-full"
          required
        >
          <option value="" disabled>
            Select Cuisine Type
          </option>
          {cuisineOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <input
          type="number"
          name="prepTime"
          placeholder="Preparation Time (minutes)"
          className="input input-bordered w-full"
          required
        />
        <fieldset className="border border-base-300 rounded-md p-4">
          <legend className="text-lg font-semibold">Categories</legend>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {categoryOptions.map((category) => (
              <label key={category} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="categories"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={handleCategoryChange}
                  className="checkbox checkbox-sm"
                />
                {category}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="text-sm text-gray-500">Likes: 0</div>
        <button type="submit" className="btn btn-primary w-full">
          Add Recipe
        </button>
      </form>
    </div>
  );
}
