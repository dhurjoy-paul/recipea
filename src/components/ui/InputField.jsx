const InputField = ({ icon, ref, type = 'text', name, defaultValue, pattern, placeholder, ariaLabel, hint }) => {
  return (
    <>
      <label style={{ backgroundColor: "var(--color-input)" }} className="input validator text-lg w-full h-12 rounded-lg">
        {icon}
        <input ref={ref} type={type} name={name} defaultValue={defaultValue} pattern={pattern} placeholder={placeholder} aria-label={ariaLabel} required />
      </label>
      <p className="validator-hint hidden text-sm -mt-2">❌ {hint}</p>
    </>
  )
}

export default InputField