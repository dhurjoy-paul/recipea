const TextAreaField = ({ Style, icon, text, ref, name, defaultValue, placeholder, rows, ariaLabel, hint }) => {
  return (
    <>
      <div style={Style} className="flex items-center gap-2 -mb-2">
        <div className="text-lg">{icon}</div><p>{text}</p>
      </div>
      <textarea style={{ backgroundColor: "var(--color-input)" }} className="textarea validator text-base w-full rounded-lg" ref={ref} name={name} defaultValue={defaultValue} placeholder={placeholder} rows={rows} aria-label={ariaLabel} required></textarea>
      <div className="validator-hint hidden text-sm -mt-2">❌ {hint}</div>
    </>
  )
}

export default TextAreaField