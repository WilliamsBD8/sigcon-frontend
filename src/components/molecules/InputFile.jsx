import Label from "../atoms/Label"
import Input from "../atoms/Input"

const InputField = ({ 
  label, 
  placeholder, 
  type = "text",
  hasError = false,
  required = false,
  value,
  onChange,
  name,
  id,
  rightElement 
}) => {
  return (
    <div className="input-field">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <div className="input-field-container">
        <div className="input-field-wrapper">
          <Input 
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            hasError={hasError}
            value={value}
            onChange={onChange}
          />
          {rightElement && (
            <div className="input-field-icon">
              {rightElement}
            </div>
          )}
        </div>
        {/* INDICADOR DE ERROR FUERA DEL INPUT */}
        {hasError && (
          <span className="input-error-indicator-external" aria-label="Error">
            ●
          </span>
        )}
      </div>
    </div>
  )
} 

export default InputField