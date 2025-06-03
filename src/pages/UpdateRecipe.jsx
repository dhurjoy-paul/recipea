import { useState, useRef } from 'react';
import Swal from 'sweetalert2';
import 'animate.css';
import { LuImage, LuUtensilsCrossed, LuListOrdered, LuText, LuClock3 } from 'react-icons/lu';
import { TbWorld } from 'react-icons/tb';
import { MdCategory } from 'react-icons/md';
import Button2 from '../components/ui/Button2';
import InputField from '../components/ui/InputField';
import TextAreaField from '../components/ui/TextAreaField';
import { useLoaderData, useNavigate } from 'react-router';
import { GrDocumentUpdate } from 'react-icons/gr';

const cuisineOptions = ['Italian', 'Mexican', 'Indian', 'Chinese', 'Others'];
const categoryOptions = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'];

const UpdateRecipe = () => {
  const navigate = useNavigate();
  const InitialRecipe = useLoaderData();
  const [recipe, setRecipe] = useState(InitialRecipe);
  const { _id, image, title, ingredients, instructions, cuisine, prepTime, categories, likeCount } = recipe
  // const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(categories || []);
  const [showCuisineHint, setShowCuisineHint] = useState(false);
  const formRef = useRef(null);

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    setSelectedCategories((prev) =>
      checked ? [...prev, value] : prev.filter((cat) => cat !== value)
    );
  };

  const handleRecipe = (e) => {
    e.preventDefault();
    const form = e.target;

    const cuisine = form.cuisine.value;
    if (!cuisine || cuisine === '') {
      setShowCuisineHint(true);
      return;
    } setShowCuisineHint(false);

    const formData = new FormData(form);
    const updatedRecipe = Object.fromEntries(formData.entries());
    // console.log(updatedRecipe);
    setRecipe(updatedRecipe);
    updatedRecipe.categories = selectedCategories;

    fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes/${_id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        setShowCuisineHint(false);

        if (data.matchedCount && data.modifiedCount) {
          Swal.fire({
            icon: 'success',
            title: `You updated ${title} successfully`,
            showConfirmButton: false,
            timer: 1500
          }).then(() => {
            navigate(`/my-recipes`);
          });
        } else if (data.matchedCount && !data.modifiedCount) {
          Swal.fire({
            icon: 'info',
            title: `No changes were made to ${title}`,
            text: 'All fields were already up-to-date.',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: `Update failed`,
            text: `Recipe not found or invalid ID.`,
          });
        }
      });

  };

  return (
    <div className='min-h-screen flex justify-center items-center'>
      <div className='px-4 py-8 flex justify-center items-start bg-base-100'>
        <div className='w-full max-w-md sm:max-w-xl lg:max-w-4xl bg-base-200 border border-dashed shadow-lg rounded-2xl p-6 sm:p-8'>
          <h4 className='text-2xl sm:text-3xl font-fondamento font-semibold text-center mb-12'>
            Update <span className='italic text-secondary'>"{title}"</span>
          </h4>

          <form onSubmit={handleRecipe} ref={formRef} className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div className='flex flex-col gap-4 lg:gap-3'>
              <div className='min-h-16 border-2 border-secondary rounded-xl'>
                <img src={image} className='w-full h-auto rounded-xl cursor-grab' alt={`${title} (Image not found)`} />
              </div>

              <InputField
                icon={<LuImage color='#848E94' />}
                name='image'
                defaultValue={image}
                placeholder='Enter image URL ...'
                ariaLabel='Image URL'
                hint='Paste a valid image URL'
                required
              />
              <InputField
                icon={<LuUtensilsCrossed color='#848E94' />}
                name='title'
                defaultValue={title}
                placeholder='Enter recipe title ...'
                ariaLabel='Recipe Title'
                hint='Title of your recipe'
                required
              />

              <InputField
                icon={<LuClock3 color='#848E94' />}
                name='prepTime'
                defaultValue={prepTime}
                placeholder='Preparation Time (in minutes)'
                ariaLabel='Preparation Time'
                hint='Example: 30'
                type='number'
                required
              />

              <fieldset className="fieldset w-full">
                <div className="flex items-center gap-2 text-base">
                  <div className="text-lg text-[#858f94]"><TbWorld /></div>
                  <p>Cuisine</p>
                </div>

                <select name="cuisine"
                  defaultValue={cuisine}
                  required
                  onInvalid={(e) => {
                    e.preventDefault();
                    setShowCuisineHint(true);
                  }}
                  onChange={(e) => {
                    if (e.target.value !== '') {
                      setShowCuisineHint(false);
                    }
                  }}
                  className={`select text-lg h-12 rounded-lg w-full ${showCuisineHint ? 'border-red-500 focus:ring-red-500' : ''
                    }`}
                  style={{ backgroundColor: 'var(--color-input)' }}
                >
                  <option disabled value="">Select Cuisine Type</option>
                  {cuisineOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                {showCuisineHint && (
                  <div className="text-sm text-error">❌ Please select a cuisine type</div>
                )}
              </fieldset>

            </div>

            <div className='flex flex-col justify-start gap-4'>
              <TextAreaField
                Style={{ marginTop: "8px" }}
                text='Ingredients'
                icon={<LuListOrdered color='#848E94' />}
                name='ingredients'
                defaultValue={ingredients}
                placeholder='e.g. 2 eggs, 1 cup flour, 1/2 tsp salt'
                ariaLabel='Ingredients'
                hint='List your ingredients'
                required
              />

              <TextAreaField
                text='Instructions'
                icon={<LuText color='#848E94' />}
                name='instructions'
                defaultValue={instructions}
                placeholder='Step-by-step guide...'
                ariaLabel='Instructions'
                hint='Describe how to make it'
                rows={2}
                required
              />

              <fieldset className='border border-base-300 rounded-md p-4'>
                <legend className='text-lg flex items-center gap-2'>
                  <MdCategory fill='#848e94' /> Categories
                </legend>
                <div className='grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2'>
                  {categoryOptions.map((category) => (
                    <label key={category} className='flex items-center gap-2 text-sm'>
                      <input
                        type='checkbox'
                        name='categories'
                        value={category}
                        checked={selectedCategories.includes(category)}
                        onChange={handleCategoryChange}
                        className='checkbox checkbox-sm'
                      />{category}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className='text-lg mt-6 font-bold font-roboto-mono text-gray-500 cursor-not-allowed'>Likes: {likeCount}</p>
              <Button2 label='Update Recipe' type='submit' icon={<GrDocumentUpdate size={22} />} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateRecipe;
