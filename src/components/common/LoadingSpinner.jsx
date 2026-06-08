import { useAuth } from "../../hooks/useAuth";

export function LoadingSpinner() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{
        fontSize: '1.5rem',
        color: '#1976d2'
      }}>
        Učitavanje...
      </div>
    </div>
  )
}

export default LoadingSpinner
