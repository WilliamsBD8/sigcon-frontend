import LogoBrand from "./LogoBrand"
import DarkModeIcon from "../atoms/DarkModeIcon"

const AuthHeader = () => {
  const handleDarkModeToggle = () => {
    // Aquí irá la lógica cuando conecten con backend
    console.log("Toggle dark mode")
  }

  return (
    <div className="auth-header-content">
      <LogoBrand />
       <button 
        className="auth-darkmode-btn"
        onClick={handleDarkModeToggle}
        aria-label="Alternar modo oscuro"
      >
        <DarkModeIcon />
      </button>
    </div>
  )
}

export default AuthHeader