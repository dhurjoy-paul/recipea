import React from 'react'
import { NavLink } from 'react-router'

const Tab = ({ url, label, small, blank }) => {
  return (
    <li className='text-[1.125rem] px-4 py-2 font-medium hover:bg-gray-600'><NavLink to={url} target={blank} className={({ isActive }) => ` ${isActive && !small ? 'border-b-2' : ''} ${isActive && 'text-blue-400'}`}>{label}</NavLink></li>
  )
}

export default Tab