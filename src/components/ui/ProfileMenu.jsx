import React, { useContext } from 'react';
import { MdOutlineLogout } from 'react-icons/md';
import { Link } from 'react-router';
import blueUserImg from '../../assets/blue-user.png';
import { AuthContext } from '../../contexts/AuthContext';

const ProfileMenu = ({ user, handleSignOut }) => {
  const { money } = useContext(AuthContext);
  const { photoURL } = user || {};

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          {
            user.photoURL === null
              ? <img src={blueUserImg} />
              : <img src={photoURL} />
          }
        </div>
      </div>

      <ul className="menu menu-sm gap-2 dropdown-content bg-slate-100 rounded-box z-1 mt-3 w-58 p-3 shadow-lg"
        tabIndex={0} >
        <>
          <li className='border border-dashed rounded-md'>
            <p className="text-[1.12rem] px-3 py-2 font-medium hover:bg-gray-300 justify-between">
              Balance <span className="badge border text-base border-black">{money} tk</span>
            </p>
          </li>
          <li className='border border-dashed rounded-md'><Link onClick={handleSignOut} className='text-[1.12rem] px-3 py-2 font-medium hover:bg-gray-300'> <MdOutlineLogout size={20} />Log Out</Link></li>
        </>
      </ul>
    </div>
  )
}

export default ProfileMenu