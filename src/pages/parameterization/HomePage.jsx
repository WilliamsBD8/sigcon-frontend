import DashboardTemplate from "../../components/templates/DashBoardTemplate"
import WelcomeCard from "../../components/molecules/WelcomeCard"

const HomePage = () => {
  const modules = [
    "Seleccionar una opción en el menú lateral para comenzar a trabajar"
  ]

  return (
    <DashboardTemplate>
      <WelcomeCard
        userName="Nombre Apellido"
        title="Página Principal"
        description="Desde este portal puedes acceder a tres módulos de listas contables, bancos, terceros, activos y contabilidad general."
        modules={modules}
      />
    </DashboardTemplate>
  )
}

export default HomePage