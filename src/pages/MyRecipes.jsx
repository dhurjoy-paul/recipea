import { useContext, useEffect, useRef, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { LuImage, LuUtensilsCrossed, LuListOrdered, LuText, LuClock3 } from 'react-icons/lu';
import { TbWorld } from 'react-icons/tb';
import { MdCategory } from 'react-icons/md';
import { GrDocumentUpdate } from 'react-icons/gr';
import Swal from "sweetalert2";
import Loader from "../components/ui/Loader";
import InputField from '../components/ui/InputField';
import TextAreaField from '../components/ui/TextAreaField';
import Button2 from '../components/ui/Button2';
import { AuthContext } from "../contexts/AuthContext";

const cuisineOptions = ['Italian', 'Mexican', 'Indian', 'Chinese', 'Others'];
const categoryOptions = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'];

const MyRecipes = () => {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editRecipe, setEditRecipe] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showCuisineHint, setShowCuisineHint] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!user?.uid) return;
    fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes?userId=${user.uid}`)
      .then(res => res.json())
      .then(data => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch recipes:", err);
        setLoading(false);
      });
  }, [user?.uid]);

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
              Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
              const remaining = recipes.filter(recipe => recipe._id !== _id);
              setRecipes(remaining);
            }
          });
      }
    });
  };

  const openEditModal = (recipe) => {
    setEditRecipe(recipe);
    setSelectedCategories(recipe.categories || []);
    setModalOpen(true);
    setTimeout(() => {
      modalRef.current?.showModal();
    }, 0);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const cuisine = form.cuisine.value;
    if (!cuisine || cuisine === '') {
      setShowCuisineHint(true);
      return;
    }
    setShowCuisineHint(false);

    const formData = new FormData(form);
    const updatedRecipe = Object.fromEntries(formData.entries());
    updatedRecipe.categories = selectedCategories;

    fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes/${editRecipe._id}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.matchedCount) {
          Swal.fire({
            icon: data.modifiedCount ? 'success' : 'info',
            title: data.modifiedCount ? `You updated ${editRecipe.title} successfully` : `No changes were made to ${editRecipe.title}`,
            showConfirmButton: false,
            timer: 1500
          });

          const updatedRecipes = recipes.map((r) => r._id === editRecipe._id ? { ...r, ...updatedRecipe } : r);
          setRecipes(updatedRecipes);
          modalRef.current?.close();
        } else {
          Swal.fire({ icon: 'error', title: `Update failed`, text: `Recipe not found or invalid ID.` });
        }
      });

    setModalOpen(false);
  };

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    setSelectedCategories((prev) =>
      checked ? [...prev, value] : prev.filter((cat) => cat !== value)
    );
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl min-h-[60vh] mx-auto px-4 py-8 mt-24">
      <h2 className="text-3xl font-fondamento font-semibold text-center text-primary mb-10 flex items-center justify-center gap-2">
        My Recipes <span className="text-xl text-base-content font-roboto-mono font-bold">({recipes.length})</span>
      </h2>

      {recipes.length === 0 ? (
        <p className="text-center text-lg text-gray-500">You haven’t added any recipes yet.</p>
      ) : (
        <div className="space-y-6">
          {recipes.map((recipe) => (
            <div key={recipe._id} className="flex flex-col md:flex-row bg-base-200 rounded-xl shadow-sm border border-base-100 overflow-hidden hover:shadow-md transition duration-200">
              <div className="md:w-1/3 h-52 md:h-auto">
                <img src={recipe.image} alt={`${recipe.title}`} className="w-full h-full object-cover" />
              </div>
              <div className="md:w-2/3 p-5 flex flex-col gap-4 justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-base-content">{recipe.title}</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="bg-green-100 text-green-700 px-3 py-0.5 rounded-full font-medium">{recipe.cuisine}</span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-0.5 rounded-full font-medium">Prep: {recipe.prepTime}</span>
                    {Array.isArray(recipe.categories) && recipe.categories.map((cate) => (
                      <span key={cate} className="bg-blue-100 text-blue-700 px-3 py-0.5 rounded-full font-medium">{cate}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 text-base text-base-content">
                  <p><span className="font-medium">Ingredients:</span> <span className="line-clamp-2">{recipe.ingredients}</span></p>
                  <p><span className="font-medium">Instructions:</span> <span className="line-clamp-2">{recipe.instructions}</span></p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-[6px] text-red-500">
                    <FaHeart className="text-lg" />
                    <span className="text-base text-base-content font-roboto font-medium">{recipe.likeCount}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openEditModal(recipe)} className="btn btn-sm px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm">Update</button>
                    <button onClick={() => handleDelete(recipe._id)} className="btn btn-sm px-4 bg-red-500 hover:bg-red-600 text-white rounded-md shadow-sm">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <dialog ref={modalRef} id="update_modal" className="modal">
        <div className="modal-box max-w-5xl">
          {editRecipe && (
            <form key={editRecipe?._id} onSubmit={handleUpdate} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className='flex flex-col gap-4'>
                <div className='min-h-16 border-2 border-secondary rounded-xl'>
                  <img src={editRecipe.image} className='w-full h-auto rounded-xl' alt={`${editRecipe.title}`} />
                </div>
                <InputField icon={<LuImage />} name='image' defaultValue={editRecipe.image} placeholder='Enter image URL ...' required />
                <InputField icon={<LuUtensilsCrossed />} name='title' defaultValue={editRecipe.title} placeholder='Recipe Title' required />
                <InputField icon={<LuClock3 />} name='prepTime' defaultValue={editRecipe.prepTime} placeholder='Prep Time' type='number' required />

                <fieldset className="fieldset w-full">
                  <div className="flex items-center gap-2 text-base"><TbWorld /> <p>Cuisine</p></div>
                  <select name="cuisine" defaultValue={editRecipe.cuisine} required className={`select w-full ${showCuisineHint ? 'border-red-500' : ''}`}
                    onInvalid={(e) => { e.preventDefault(); setShowCuisineHint(true); }}
                    onChange={(e) => { if (e.target.value !== '') setShowCuisineHint(false); }}>
                    <option disabled value="">Select Cuisine Type</option>
                    {cuisineOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {showCuisineHint && <div className="text-sm text-error">❌ Please select a cuisine type</div>}
                </fieldset>
              </div>

              <div className='flex flex-col gap-4'>
                <TextAreaField text='Ingredients' icon={<LuListOrdered />} name='ingredients' defaultValue={editRecipe.ingredients} required />
                <TextAreaField text='Instructions' icon={<LuText />} name='instructions' defaultValue={editRecipe.instructions} required />
                <fieldset className='border p-3 rounded'>
                  <legend className='text-lg flex items-center gap-2'><MdCategory /> Categories</legend>
                  <div className='grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2'>
                    {categoryOptions.map((category) => (
                      <label key={category} className='flex items-center gap-2 text-sm'>
                        <input type='checkbox' name='categories' value={category} checked={selectedCategories.includes(category)} onChange={handleCategoryChange} className='checkbox checkbox-sm' />{category}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p className='text-lg font-bold text-gray-500'>Likes: {editRecipe.likeCount}</p>
                <Button2 label='Update Recipe' type='submit' icon={<GrDocumentUpdate size={22} />} />
              </div>
            </form>
          )}
          <form method="dialog" className="modal-backdrop" onClick={() => { setModalOpen(false); setEditRecipe(null); setSelectedCategories([]) }}>
            <button className="btn text-base-content rounded-lg mt-3">Close</button>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default MyRecipes;
