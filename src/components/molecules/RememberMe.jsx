import Checkbox from "../atoms/CheckBox"

const RememberMe = ({ checked, onChange }) => {
  return (
    <div className="remember-me">
      <Checkbox 
        id="remember"
        name="remember"
        label="Recordarme"
        checked={checked}
        onChange={onChange}
      />
      <a href="#" className="forgot-password">
        ¿Olvidaste tu contraseña?
      </a>
    </div>
  )
}

export default RememberMe