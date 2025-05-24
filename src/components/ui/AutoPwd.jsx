import React, { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

function AutoPwd({ onChange, value, errors, pwd }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <label style={{ backgroundColor: "var(--color-input)" }} className="input validator text-lg w-full h-12 rounded-lg">
        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" >
            <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" ></path> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
          </g>
        </svg>
        <input onChange={onChange} value={value} type={showPassword ? 'text' : 'password'} name='password' placeholder="Enter your password ..." aria-label="Password" required />
        <button type='button' className="cursor-pointer text-[#848f95]" onClick={() => setShowPassword(vis => !vis)}
          aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} >
          {showPassword ? (<AiOutlineEyeInvisible size={24} />) : (<AiOutlineEye size={24} />)}
        </button>
      </label>
      <div className="space-y-[2px] -mt-2 mb-6">

        {
          pwd.length === 0 ? null :
            errors.length === 0 && pwd.length >= 8 ?
              (<p className="text-success text-sm">✅ Password is very strong!</p>) :
              errors.length === 0 && pwd.length >= 6 ?
                (<p className="text-success text-sm">✅ Password is strong!</p>) :
                (errors.map((error, i) => (<p key={i} className="text-error text-sm"> ❌ {error} </p>)))
        }


        {/*
          errors.length === 0 && pwd.length >= 8 ?
            (<p className="text-success text-sm">✅ Password is very strong!</p>) :
            errors.length === 0 && pwd.length > 0 ?
              (<p className="text-success text-sm">✅ Password is strong!</p>) :
              (errors.map((error, i) => (<p key={i} className="text-error text-sm"> ❌ {error} </p>)))
        */}
      </div>
    </>
  );
}
export default AutoPwd