import LogoBrand from "../molecules/LogoBrand"
import DarkModeIcon from "../atoms/DarkModeIcon"
import BellIcon from "../atoms/BellIcon"
import UserProfile from "../molecules/UserPerfile"
import defaultAvatar from "../../assets/img/avatars/1.png" // Importar imagen

const DashboardHeader = ({ user }) => {
  return (
    <header className="dashboard-header">
        {/* Logo a la izquierda */}
      <div className="dashboard-header-logo">
        <LogoBrand />
      </div>
      <div className="dashboard-header-actions">
        <button 
          className="header-icon-btn"
          onClick={() => console.log("Toggle dark mode")}
          aria-label="Alternar modo oscuro"
        >
          <DarkModeIcon />
        </button>
        
        <button 
          className="header-icon-btn"
          onClick={() => console.log("Ver notificaciones")}
          aria-label="Notificaciones"
        >
          <BellIcon />
        </button>
        
        <UserProfile
          name={user?.name || "Usuario"}
          avatar={user?.avatar || defaultAvatar}
          onClick={() => console.log("Profile clicked")}
        />
      </div>
    </header>
  )
}

export default DashboardHeader