import ChevronDownIcon from "../atoms/ChevronDownIcon"

const MenuItem = ({ 
  icon, 
  label, 
  isActive = false, 
  hasSubmenu = false, 
  variant = "default", // Nuevo: default, primary, danger
  onClick 
}) => {
  return (
    <button
      className={`menu-item ${isActive ? 'menu-item-active' : ''} menu-item-${variant}`}
      onClick={onClick}
    >
      <div className="menu-item-content">
        <span className="menu-item-icon">{icon}</span>
        <span className="menu-item-label">{label}</span>
      </div>
      {hasSubmenu && (
        <span className="menu-item-arrow">
          <ChevronDownIcon />
        </span>
      )}
    </button>
  )
}

export default MenuItem