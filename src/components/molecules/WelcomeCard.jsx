const WelcomeCard = ({ userName, title, description, modules }) => {
  return (
    <div className="welcome-card">
      <h1 className="welcome-title">
        Bienvenido, <span className="welcome-name">{userName}</span>
      </h1>
      <h2 className="welcome-subtitle">{title}</h2>
      <p className="welcome-description">{description}</p>
      {modules && (
        <div className="welcome-modules">
          {modules.map((module, index) => (
            <span key={index} className="module-badge">
              ● {module}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default WelcomeCard