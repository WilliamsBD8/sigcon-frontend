import { useState } from "react"
import InputField from "../molecules/InputFile"
import PasswordField from "../molecules/PasswordFile"
import RememberMe from "../molecules/RememberMe"
import FormActions from "../molecules/FromActions"
import ErrorAlert from "../molecules/ErrorAlert"

const LoginForm = () => {
  // Estados para los inputs
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false
  })

  // Estado para el error activo (null, 'invalid', 'blocked', 'server')
  const [error, setError] = useState(null)
  
  // Estado de carga
  const [isLoading, setIsLoading] = useState(false)

  // Mensajes de error
  const errorMessages = {
    invalid: "Error al validar las credenciales",
    blocked: "Usuario bloqueado por superar los 5 intentos",
    server: "No se pudo completar la petición. Intente nuevamente o contacte con el administrador"
  }

  // Manejador de cambios en inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Limpiar error al escribir
    if (error) setError(null)
  }

  // Manejador de envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulación de llamada a API (quemando vista)
    setTimeout(() => {
      setIsLoading(false)
      // Aquí iría la lógica real de autenticación
      // Por ahora solo imprime en consola
      console.log("Form submitted:", formData)
    }, 1500)
  }

  return (
    <>
      {/* FORMULARIO DE LOGIN (TARJETA) */}
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-form-title">Iniciar sesión</h2>

        <InputField
          id="username"
          name="username"
          label="Usuario (username o email)"
          placeholder="usuario@email.com"
          value={formData.username}
          onChange={handleInputChange}
          hasError={error === 'invalid' || error === 'blocked'}
          required
        />

        <PasswordField
          value={formData.password}
          onChange={handleInputChange}
          hasError={error === 'invalid' || error === 'blocked'}
        />

        <RememberMe
          checked={formData.remember}
          onChange={handleInputChange}
        />

        <FormActions isLoading={isLoading} />
      </form>

      {/* ALERTA DE ERROR FUERA DE LA TARJETA */}
      {error && (
        <div className="login-error-container">
          <ErrorAlert 
            message={errorMessages[error]}
            onClose={() => setError(null)}
          />
        </div>
      )}
    </>
  )
}

export default LoginForm