import { useState, useRef, useContext } from 'react';
import Swal from 'sweetalert2';
import { LuImage, LuUtensilsCrossed, LuListOrdered, LuText, LuClock3 } from 'react-icons/lu';
import { TbWorld } from 'react-icons/tb';
import { MdAssignmentAdd, MdCategory } from 'react-icons/md';
import Button2 from '../components/ui/Button2';
import InputField from '../components/ui/InputField';
import TextAreaField from '../components/ui/TextAreaField';
import { useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

const cuisineOptions = ['Italian', 'Mexican', 'Indian', 'Chinese', 'Others'];
const categoryOptions = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'];

const AddRecipe = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [selectedCategories, setSelectedCategories] = useState([]);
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
    const newRecipe = {
      ...Object.fromEntries(formData.entries()),
      categories: selectedCategories,
      likeCount: 0,
      userId: user?.uid
    };

    fetch('https://ph-assignment-10-server-nu.vercel.app/recipes', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: '<strong>🎉 Recipe Added Successfully!</strong>',
            icon: 'success',
            html: `
              <p>Your recipe was saved.</p>
              <p class="mt-2">What would you like to do next?</p>
            `,
            width: 600,
            padding: '2.5em',
            color: "#716add",
            background: "#fff",
            backdrop: `
              rgba(0,0,123,0.4)
              url("https://i.ibb.co/TBnWtXqj/recipe-book.gif")
              top center
              no-repeat
            `,
            showCloseButton: true,
            showCancelButton: true,
            showDenyButton: true,
            confirmButtonText: '📂 My Recipes',
            denyButtonText: '🏠 Home',
            cancelButtonText: '➕ Add Another',
            confirmButtonColor: '#3085d6',
            denyButtonColor: '#aaa',
            cancelButtonColor: '#28a745',
            customClass: {
              popup: 'animate__animated animate__fadeInUp animate__faster',
            },
            reverseButtons: true,
          }).then((result) => {
            if (result.isConfirmed) {
              navigate('/my-recipes');
            } else if (result.isDenied) {
              navigate('/');
            } else if (result.dismiss === Swal.DismissReason.cancel) {
              navigate('/add-recipe');
            }
          });

        }
        form.reset();
        setSelectedCategories([]);
        setShowCuisineHint(false);
      });
  };

  return (
    <div className='px-4 py-8 flex justify-center items-start bg-base-100 mt-26 mb-6'>
      <div className='w-full max-w-md sm:max-w-xl lg:max-w-4xl bg-base-200 border border-dashed shadow-lg rounded-2xl p-6 sm:p-8'>
        <h4 className='text-2xl sm:text-3xl font-fondamento font-semibold text-center mb-12'>
          Share Your Magical Dish
        </h4>

        <form onSubmit={handleRecipe} ref={formRef} className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <div className='flex flex-col gap-4 lg:gap-3'>
            <InputField
              icon={<LuImage color='#848E94' />}
              name='image'
              placeholder='Enter image URL ...'
              ariaLabel='Image URL'
              hint='Paste a valid image URL'
              required
            />
            <InputField
              icon={<LuUtensilsCrossed color='#848E94' />}
              name='title'
              placeholder='Enter recipe title ...'
              ariaLabel='Recipe Title'
              hint='Title of your recipe'
              required
            />

            <InputField
              icon={<LuClock3 color='#848E94' />}
              name='prepTime'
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
                defaultValue=""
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

            <TextAreaField
              text='Ingredients'
              icon={<LuListOrdered color='#848E94' />}
              name='ingredients'
              placeholder='e.g. 2 eggs, 1 cup flour, 1/2 tsp salt'
              ariaLabel='Ingredients'
              hint='List your ingredients'
              required
            />
          </div>

          <div className='flex flex-col justify-start gap-4'>
            <TextAreaField
              Style={{ marginTop: "5px" }}
              text='Instructions'
              icon={<LuText color='#848E94' />}
              name='instructions'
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
                    />
                    {category}
                  </label>
                ))}
              </div>
            </fieldset>
            <p className='text-lg mt-6 font-bold font-roboto-mono text-gray-500 cursor-not-allowed'>Likes: 0</p>
            <Button2 label='Add Recipe' type='submit' icon={<MdAssignmentAdd size={22} />} />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
