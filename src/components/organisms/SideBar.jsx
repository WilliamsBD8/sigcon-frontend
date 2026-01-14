import { useState } from "react"
import LogoBrand from "../molecules/LogoBrand"
import SearchBar from "../molecules/SearchBar"
import MenuItem from "../molecules/MenuItem"
import HomeIcon from "../atoms/HomeIcon"
import ListIcon from "../atoms/ListIcon"
import UsersIcon from "../atoms/UserIcon"
import CreditCardIcon from "../atoms/CreditCardIcon"
import HelpIcon from "../atoms/HelpIcon"
import LogoutIcon from "../atoms/LogoutIcon"

const Sidebar = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeMenu, setActiveMenu] = useState("home")

  return (
    <aside className="sidebar">
      {/* Buscador */}
      <div className="sidebar-search">
        <SearchBar
          placeholder="BUSCAR..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Menú de navegación */}
      <nav className="sidebar-nav">
        <MenuItem
          icon={<HomeIcon />}
          label="Página Principal"
          isActive={activeMenu === "home"}
          onClick={() => setActiveMenu("home")}
        />
        <MenuItem
          icon={<ListIcon />}
          label="LISTAS CONTABLES"
          hasSubmenu
          onClick={() => setActiveMenu("lists")}
        />
        <MenuItem
          icon={<UsersIcon />}
          label="TERCEROS"
          hasSubmenu
          onClick={() => setActiveMenu("thirds")}
        />
        <MenuItem
          icon={<CreditCardIcon />}
          label="BANCOS Y CAJAS"
          hasSubmenu
          onClick={() => setActiveMenu("banks")}
        />
      </nav>

      {/* Botones del footer */}
      <div className="sidebar-footer">
        <MenuItem
          icon={<HelpIcon />}
          label="AYUDA"
          variant="primary" // AZUL
          onClick={() => console.log("Ayuda")}
        />
        <MenuItem
          icon={<LogoutIcon />}
          label="CERRAR SESIÓN"
          variant="danger" // ROJO
          onClick={() => console.log("Cerrar sesión")}
        />
      </div>
    </aside>
  )
}

export default Sidebar