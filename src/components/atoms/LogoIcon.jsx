const LogoIcon = () => {
  return (
    <div className="logo-icon">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle 
          cx="14" 
          cy="14" 
          r="13" 
          stroke="currentColor" 
          strokeWidth="2"
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="currentColor"
          fontSize="14"
          fontWeight="600"
        >
          S
        </text>
      </svg>
    </div>
  )
}

export default LogoIcon