import AuthHeader from "../molecules/AuthHeader"

const AuthTemplate = ({ children }) => {
  return (
    <div className="auth-layout">
      <header className="auth-header">
        <AuthHeader />
      </header>
      <main className="auth-main">
        {children}
      </main>
    </div>
  )
}

export default AuthTemplate