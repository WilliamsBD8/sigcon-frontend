import { useState } from "react"
import InputField from "./InputFile"
import EyeClosed from "../atoms/IconEyeClosed"
import EyeOpen from "../atoms/IconEyeOpen"

const PasswordField = ({ hasError, value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <InputField
      id="password"
      name="password"
      label="Contraseña"
      type={showPassword ? "text" : "password"}
      placeholder="Introduce tu contraseña"
      hasError={hasError}
      value={value}
      onChange={onChange}
      rightElement={
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        >
          {showPassword ? <EyeOpen /> : <EyeClosed />}
        </button>
      }
    />
  )
}

export default PasswordField