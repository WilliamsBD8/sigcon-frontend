import { useState } from "react"
import LoginPage from "./pages/parameterization/LoginPage" 
import HomePage from "./pages/parameterization/HomePage"

function App() {
  // Estado temporal para cambiar entre login y dashboard
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Para probar el dashboard directamente, cambia a true:
  // const [isLoggedIn, setIsLoggedIn] = useState(true)

  return isLoggedIn ? <HomePage /> : <LoginPage />
}

export default App