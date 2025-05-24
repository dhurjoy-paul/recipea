import React from 'react'

const InputField = ({ icon, ref, type = 'text', name, pattern, placeholder, ariaLabel, hint }) => {
  return (
    <>
      <label style={{ backgroundColor: "var(--color-input)" }} className="input validator text-lg w-full h-12 rounded-lg">
        {icon}
        <input ref={ref} type={type} name={name} pattern={pattern} placeholder={placeholder} aria-label={ariaLabel} required />
      </label>
      <div className="validator-hint hidden text-sm -mt-3">❌ {hint}</div>
    </>
  )
}

export default InputField