import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../contexts/AuthContext';
import ProfileMenu from './ui/ProfileMenu';
import ThemeToggle from './ui/ThemeToggle';
import ChipTabs from './ui/ChipsTab';
import Btn01 from './ui/Btn01';
import Heading from './Heading';
import { FaHome, FaUserCircle } from 'react-icons/fa';
import { PiBowlFoodFill } from 'react-icons/pi';
import { MdOutlinePlaylistAddCircle } from 'react-icons/md';

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const notifySuccess = () => toast.success(<ToastSuccess />);
  const notifyFailed = () => toast.error(<ToastFailed />);
  const ToastSuccess = () => (
    <span className='text-lg text-green-600 font-semibold font-poppins'>Logout Successful</span>
  );
  const ToastFailed = () => (
    <span className='text-lg text-red-600 font-semibold font-poppins'>Logout failed</span>
  );
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        notifySuccess();
        navigate('/');
        // window.location.reload();
      }).catch(error => { console.log(error); notifyFailed() })
  }
  return (
    <div className='bg-glass w-full top-0 z-50 transparent absolute py-2'>
      <div className="flex items-center p-2 max-w-7xl mx-auto">
        <div className="navbar-start">
          <Link to='/' className="flex items-center gap-2 cursor-pointer group">
            <Heading />
          </Link>
        </div>

        <div className='navbar-center hidden md:flex'>
          <ChipTabs />
        </div>


        <div className="navbar-end gap-4">
          <div className='flex justify-center items-center gap-2 md:gap-4'>
            <ThemeToggle />
            {
              user ? <ProfileMenu user={user} handleSignOut={handleSignOut} /> :
                <div className='flex space-x-2 md:space-x-4'>
                  <Btn01 text="Login" to='/auth/login' />
                  <Btn01 text="Register" to='/auth/register' />
                </div>
            }
          </div>


          <div className="dropdown dropdown-end md:hidden">
            <div tabIndex={0} role="button" className="cursor-pointer ">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-7 hover:text-brand hover:duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
            </div>
            <ul className="menu menu-sm gap-2 dropdown-content bg-base-200 rounded-box z-1 mt-3 w-43 p-3 shadow-lg" tabIndex={0} >
              <>
                <li className='border border-dashed rounded-md'><NavLink to='/' className='text-[1.12rem] px-3 py-2 font-medium hover:bg-base-300'>
                  <FaHome />Home</NavLink></li>
                <li className='border border-dashed rounded-md'><NavLink to='/all-recipes' className='text-[1.12rem] px-3 py-2 font-medium hover:bg-base-300'>
                  <PiBowlFoodFill /> All Recipes</NavLink></li>
                <li className='border border-dashed rounded-md'><NavLink to='/add-recipe' className='text-[1.12rem] px-3 py-2 font-medium hover:bg-base-300'>
                  <MdOutlinePlaylistAddCircle /> Add Recipe</NavLink></li>
                <li className='border border-dashed rounded-md'><NavLink to='/my-recipes' className='text-[1.12rem] px-3 py-2 font-medium hover:bg-base-300'>
                  <FaUserCircle /> My Recipes</NavLink></li>
              </>
            </ul>
          </div>

        </div>
      </div>
    </div >
  )
}

export default Navbar