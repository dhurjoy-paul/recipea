import React from 'react'
import { Link } from 'react-router'

const Button = ({ label, onClick, to, target }) => {
  return (
    <Link to={to} onClick={onClick} target={target} className="shadow-md relative items-center justify-start px-6 py-2 overflow-hidden font-medium transition-all bg-blue-500 border border-brand rounded-full hover:bg-white group">
      <span className="absolute inset-0 border-0 group-hover:border-[25px] ease-linear duration-100 transition-all border-white rounded-full"></span>
      <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-blue-600">{label}</span>
    </Link>
  )
}

export default Button
