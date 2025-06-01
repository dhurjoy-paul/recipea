const TextAreaField = ({ icon, text, ref, name, placeholder, rows, ariaLabel, hint }) => {
  return (
    <>
      <div className="flex items-center gap-2 -mb-2">
        <div className="text-lg">{icon}</div><p>{text}</p>
      </div>
      <textarea style={{ backgroundColor: "var(--color-input)" }} className="textarea validator text-lg w-full rounded-lg" ref={ref} name={name} placeholder={placeholder} rows={rows} aria-label={ariaLabel} required></textarea>
      <div className="validator-hint hidden text-sm -mt-3">❌ {hint}</div>
    </>
  )
}

export default TextAreaField