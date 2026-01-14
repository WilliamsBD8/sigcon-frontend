import Sidebar from "../organisms/SideBar"
import DashboardHeader from "../organisms/DashBoardHeader"

const DashboardTemplate = ({ children, user }) => {
  return (
    <div className="dashboard-layout">
      {/* Header ocupa todo el ancho superior */}
      <DashboardHeader user={user} />
      
      {/* Contenedor horizontal: Sidebar + Contenido */}
      <div className="dashboard-main">
        <Sidebar />
        
        <main className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardTemplate