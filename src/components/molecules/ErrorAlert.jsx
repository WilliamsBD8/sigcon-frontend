const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null

  return (
    <div className="error-alert" role="alert">
      <div className="error-alert-content">
        <span className="error-alert-icon" aria-hidden="true">
          ⓘ
        </span>
        <p className="error-alert-message">{message}</p>
      </div>
      {onClose && (
        <button 
          className="error-alert-close"
          onClick={onClose}
          aria-label="Cerrar alerta"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default ErrorAlert