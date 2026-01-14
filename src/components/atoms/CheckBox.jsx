const Checkbox = ({ 
  label, 
  id,
  name,
  checked,
  onChange 
}) => {
  return (
    <label className="checkbox-container">
      <input 
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        className="checkbox-input"
      />
      <span className="checkbox-label">{label}</span>
    </label>
  )
}

export default Checkbox