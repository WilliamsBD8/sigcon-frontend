const Input = ({ 
  type = "text", 
  placeholder, 
  hasError = false,
  value,
  onChange,
  name,
  id
}) => {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`input ${hasError ? 'input-error' : ''}`}
      autoComplete={type === "password" ? "current-password" : "off"}
    />
  )
}

export default Input